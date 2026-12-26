import 'dotenv/config';
import express from 'express';
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import nodemailer from 'nodemailer';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const OWNER_EMAIL = (process.env.BOOKING_TO_EMAIL || 'shanmugamtravels16@gmail.com').trim();
const IS_PROD = process.env.NODE_ENV === 'production';

const DATA_DIR = path.resolve(__dirname, 'data');
const BOOKINGS_FILE = path.resolve(DATA_DIR, 'owner-bookings.json');
const OWNER_AUTH_FILE = path.resolve(DATA_DIR, 'owner-auth.json');
const MAX_STORED_BOOKINGS = 500;
const SESSION_TTL_MS = 12 * 60 * 60 * 1000;
const ALLOWED_STATUSES = ['Pending Review', 'Confirmed', 'Completed', 'Cancelled'] as const;
type OwnerBookingStatus = (typeof ALLOWED_STATUSES)[number];

interface StoredBooking extends BookingPayload {
  createdAt: string;
  status: OwnerBookingStatus;
}

interface OwnerAuthRecord {
  salt: string;
  hash: string;
  createdAt: string;
}

const ownerSessions = new Map<string, number>();

function ensureDataDir(): void {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true, mode: 0o700 });
  }
}

function isConfinedPath(targetPath: string): boolean {
  const resolved = path.resolve(targetPath);
  return resolved.startsWith(DATA_DIR + path.sep);
}

function atomicWriteJson(targetPath: string, value: unknown): void {
  ensureDataDir();
  if (!isConfinedPath(targetPath)) {
    throw new Error('Invalid storage path.');
  }
  const tmpPath = path.resolve(DATA_DIR, `.tmp-${crypto.randomBytes(8).toString('hex')}.json`);
  if (!isConfinedPath(tmpPath)) {
    throw new Error('Invalid temp storage path.');
  }
  fs.writeFileSync(tmpPath, JSON.stringify(value, null, 2), { encoding: 'utf8', mode: 0o600 });
  fs.renameSync(tmpPath, targetPath);
}

function loadStoredBookings(): StoredBooking[] {
  try {
    if (!isConfinedPath(BOOKINGS_FILE) || !fs.existsSync(BOOKINGS_FILE)) return [];
    const raw = fs.readFileSync(BOOKINGS_FILE, 'utf8');
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as StoredBooking[]) : [];
  } catch {
    return [];
  }
}

function saveStoredBookings(bookings: StoredBooking[]): void {
  atomicWriteJson(BOOKINGS_FILE, bookings.slice(0, MAX_STORED_BOOKINGS));
}

function loadOwnerAuth(): OwnerAuthRecord | null {
  try {
    if (!isConfinedPath(OWNER_AUTH_FILE) || !fs.existsSync(OWNER_AUTH_FILE)) return null;
    const raw = fs.readFileSync(OWNER_AUTH_FILE, 'utf8');
    const parsed = JSON.parse(raw) as Partial<OwnerAuthRecord>;
    if (typeof parsed.salt === 'string' && typeof parsed.hash === 'string') {
      return {
        salt: parsed.salt,
        hash: parsed.hash,
        createdAt: typeof parsed.createdAt === 'string' ? parsed.createdAt : '',
      };
    }
    return null;
  } catch {
    return null;
  }
}

function getEnvOwnerPassword(): string {
  return (process.env.OWNER_ADMIN_PASSWORD || '').trim();
}

function hashPassword(password: string): { salt: string; hash: string } {
  const salt = crypto.randomBytes(16).toString('hex');
  const hash = crypto.scryptSync(password, salt, 64).toString('hex');
  return { salt, hash };
}

function verifyPasswordAgainstScrypt(password: string, record: OwnerAuthRecord): boolean {
  try {
    const derived = crypto.scryptSync(password, record.salt, 64);
    const stored = Buffer.from(record.hash, 'hex');
    if (derived.length !== stored.length) return false;
    return crypto.timingSafeEqual(derived, stored);
  } catch {
    return false;
  }
}

function verifyPlainPasswordConstantTime(input: string, expected: string): boolean {
  const a = crypto.createHash('sha256').update(input).digest();
  const b = crypto.createHash('sha256').update(expected).digest();
  return crypto.timingSafeEqual(a, b);
}

function createOwnerSession(): string {
  const now = Date.now();
  for (const [tok, exp] of ownerSessions.entries()) {
    if (now > exp) ownerSessions.delete(tok);
  }
  const token = crypto.randomBytes(32).toString('base64url');
  ownerSessions.set(token, now + SESSION_TTL_MS);
  return token;
}

function extractBearerToken(req: express.Request): string | null {
  const header = req.headers.authorization;
  if (typeof header !== 'string' || !header.startsWith('Bearer ')) return null;
  const token = header.slice('Bearer '.length).trim();
  return token || null;
}

function isOwnerTokenValid(token: string | null): boolean {
  if (!token) return false;
  const exp = ownerSessions.get(token);
  if (!exp) return false;
  if (Date.now() > exp) {
    ownerSessions.delete(token);
    return false;
  }
  return true;
}

function requireOwnerAuth(
  req: express.Request,
  res: express.Response,
  next: express.NextFunction
): void {
  const token = extractBearerToken(req);
  if (!isOwnerTokenValid(token)) {
    res.status(401).json({ ok: false, error: 'Owner sign-in required.' });
    return;
  }
  next();
}

interface BookingPayload {
  referenceId: string;
  tripType: string;
  packageTitle: string;
  tierName: string;
  vehicleName: string;
  pickupCity: string;
  destination: string;
  travelDate: string;
  passengers: number;
  fullName: string;
  phone: string;
  email: string;
  specialNotes: string;
}

const rateBuckets = new Map<string, { count: number; resetAt: number }>();

function checkRateLimit(key: string, maxRequests: number, windowMs: number): boolean {
  const now = Date.now();
  const entry = rateBuckets.get(key);
  if (!entry || now > entry.resetAt) {
    rateBuckets.set(key, { count: 1, resetAt: now + windowMs });
    return true;
  }
  if (entry.count >= maxRequests) {
    return false;
  }
  entry.count += 1;
  return true;
}

function getClientIp(req: express.Request): string {
  const forwarded = req.headers['x-forwarded-for'];
  if (typeof forwarded === 'string' && forwarded.trim()) {
    return forwarded.split(',')[0].trim();
  }
  return req.socket.remoteAddress || 'unknown';
}

function cleanText(value: unknown, maxLen: number): string {
  if (typeof value !== 'string') return '';
  return value.replace(/\u0000/g, '').trim().slice(0, maxLen);
}

function stripHeaderBreaks(value: string): string {
  return value.replace(/[\r\n]+/g, ' ').trim();
}

function escapeHtml(value: string): string {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

function isValidEmail(value: string): boolean {
  return /^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+$/.test(value) && value.length <= 160;
}

function getMailProvider(): 'smtp' | 'resend' | null {
  if (process.env.SMTP_USER && process.env.SMTP_PASS) {
    return 'smtp';
  }
  if (process.env.RESEND_API_KEY) {
    return 'resend';
  }
  return null;
}

async function deliverEmail(options: {
  subject: string;
  text: string;
  html: string;
  replyTo?: string;
}): Promise<void> {
  const provider = getMailProvider();
  const safeSubject = stripHeaderBreaks(options.subject).slice(0, 180);
  const safeReplyTo =
    options.replyTo && isValidEmail(options.replyTo) ? stripHeaderBreaks(options.replyTo) : undefined;

  if (provider === 'smtp') {
    const host = process.env.SMTP_HOST || 'smtp.gmail.com';
    const port = Number(process.env.SMTP_PORT) || 465;
    const secure = process.env.SMTP_SECURE ? process.env.SMTP_SECURE === 'true' : port === 465;
    const user = process.env.SMTP_USER || '';
    const pass = process.env.SMTP_PASS || '';
    const fromEmail = process.env.SMTP_FROM || user;

    const transporter = nodemailer.createTransport({
      host,
      port,
      secure,
      auth: { user, pass },
    });

    await transporter.sendMail({
      from: `"Shanmugam Travels Website" <${stripHeaderBreaks(fromEmail)}>`,
      to: OWNER_EMAIL,
      replyTo: safeReplyTo,
      subject: safeSubject,
      text: options.text,
      html: options.html,
    });
    return;
  }

  if (provider === 'resend') {
    const apiKey = process.env.RESEND_API_KEY || '';
    const fromEmail = process.env.RESEND_FROM || 'Shanmugam Travels <onboarding@resend.dev>';

    const res = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: fromEmail,
        to: [OWNER_EMAIL],
        reply_to: safeReplyTo ? [safeReplyTo] : undefined,
        subject: safeSubject,
        text: options.text,
        html: options.html,
      }),
    });

    if (!res.ok) {
      throw new Error(`Email provider responded with status ${res.status}`);
    }
    return;
  }

  throw new Error('Mail provider is not configured.');
}

function buildBookingEmail(data: BookingPayload): { subject: string; text: string; html: string } {
  const titleLabel = data.packageTitle || data.destination;
  const subject = `New Trip Request ${data.referenceId} — ${titleLabel}`;

  const rows: Array<[string, string]> = [
    ['Booking ID', data.referenceId],
    ['Trip Type', data.tripType || 'Custom Inquiry'],
    ['Package / Destination', titleLabel],
    ['Option', data.tierName || 'Standard Request'],
    ['Customer Name', data.fullName],
    ['Mobile Number', data.phone],
    ['Customer Email', data.email || 'Not provided'],
    ['Pickup City', data.pickupCity],
    ['Travel Date', data.travelDate],
    ['Passengers', String(data.passengers)],
    ['Suggested / Chosen Vehicle', data.vehicleName || 'To be confirmed'],
    ['Special Request', data.specialNotes || 'None'],
  ];

  const text = [
    'New Trip Request — Shanmugam Travels and Tourism',
    '=================================================',
    '',
    ...rows.map(([label, val]) => `${label}: ${val}`),
    '',
    'Reply directly to this email or call the customer to confirm availability and quote.',
  ].join('\n');

  const tableRowsHtml = rows
    .map(
      ([label, val]) => `
        <tr>
          <td style="padding:10px 14px;border-bottom:1px solid #e2e8f0;font-weight:600;color:#334155;width:38%;vertical-align:top;">${escapeHtml(label)}</td>
          <td style="padding:10px 14px;border-bottom:1px solid #e2e8f0;color:#0f172a;vertical-align:top;">${escapeHtml(val)}</td>
        </tr>`
    )
    .join('');

  const html = `<!doctype html>
<html>
  <body style="margin:0;padding:24px;background:#f8fafc;font-family:Arial,Helvetica,sans-serif;color:#0f172a;">
    <div style="max-width:600px;margin:0 auto;background:#ffffff;border:1px solid #e2e8f0;border-radius:12px;overflow:hidden;">
      <div style="background:#0B344D;padding:20px 24px;color:#ffffff;">
        <h2 style="margin:0;font-size:20px;">New Trip Request</h2>
        <p style="margin:6px 0 0;font-size:13px;color:#e6b44c;">Shanmugam Travels and Tourism · ${escapeHtml(data.referenceId)}</p>
      </div>
      <div style="padding:20px 24px;">
        <p style="margin:0 0 16px;font-size:14px;color:#475569;">
          A customer submitted a booking request on your website. Please contact them to confirm vehicle availability and share a custom quote.
        </p>
        <table style="width:100%;border-collapse:collapse;font-size:14px;border:1px solid #e2e8f0;">
          ${tableRowsHtml}
        </table>
      </div>
      <div style="padding:14px 24px;background:#f1f5f9;font-size:12px;color:#64748b;">
        Sent from your Shanmugam Travels booking portal.
      </div>
    </div>
  </body>
</html>`;

  return { subject, text, html };
}

function buildTestEmail(): { subject: string; text: string; html: string } {
  const timestamp = new Date().toLocaleString('en-IN', {
    timeZone: 'Asia/Kolkata',
    dateStyle: 'medium',
    timeStyle: 'short',
  });
  return {
    subject: 'Test Mail — Shanmugam Travels Website Booking Alerts',
    text: `Hello Shanmugam Travels,\n\nThis is a test email confirming your website booking form is connected and ready to deliver customer details to ${OWNER_EMAIL}.\n\nSent at: ${timestamp} IST`,
    html: `<div style="font-family:Arial,sans-serif;max-width:540px;margin:0 auto;border:1px solid #e2e8f0;border-radius:10px;overflow:hidden;">
      <div style="background:#0B344D;color:#ffffff;padding:18px 22px;">
        <h2 style="margin:0;font-size:18px;">Test Email Successful</h2>
        <p style="margin:4px 0 0;font-size:13px;color:#e6b44c;">Shanmugam Travels and Tourism</p>
      </div>
      <div style="padding:20px 22px;font-size:14px;color:#1e293b;">
        <p style="margin:0 0 12px;">Your website booking forms are now connected to deliver customer trip requests directly to <strong>${escapeHtml(OWNER_EMAIL)}</strong>.</p>
        <p style="margin:0;font-size:12px;color:#64748b;">Sent at: ${escapeHtml(timestamp)} IST</p>
      </div>
    </div>`,
  };
}

async function startServer() {
  const app = express();
  app.disable('x-powered-by');
  app.set('trust proxy', 1);
  app.use(express.json({ limit: '32kb' }));

  app.get('/api/mail-status', (_req, res) => {
    const provider = getMailProvider();
    res.json({
      configured: Boolean(provider),
      provider,
      recipient: OWNER_EMAIL,
    });
  });

  // Owner authentication & private bookings routes (never accessible to customers)
  app.get('/api/owner/status', (req, res) => {
    const envConfigured = Boolean(getEnvOwnerPassword());
    const passwordClaimed = Boolean(loadOwnerAuth());
    const token = extractBearerToken(req);
    res.json({
      envConfigured,
      passwordClaimed,
      authenticated: isOwnerTokenValid(token),
      mailConfigured: Boolean(getMailProvider()),
      ownerEmail: OWNER_EMAIL,
    });
  });

  app.post('/api/owner/setup', (req, res) => {
    const ip = getClientIp(req);
    if (!checkRateLimit(`owner-setup:${ip}`, 5, 10 * 60 * 1000)) {
      res.status(429).json({ ok: false, error: 'Too many attempts. Please wait a few minutes.' });
      return;
    }
    if (getEnvOwnerPassword() || loadOwnerAuth()) {
      res.status(403).json({
        ok: false,
        error: 'Owner password is already configured. Please sign in.',
      });
      return;
    }
    const body = req.body as Record<string, unknown> | undefined;
    const password = typeof body?.password === 'string' ? body.password.trim() : '';
    if (password.length < 8 || password.length > 128) {
      res.status(400).json({
        ok: false,
        error: 'Please choose a password with at least 8 characters.',
      });
      return;
    }
    const { salt, hash } = hashPassword(password);
    atomicWriteJson(OWNER_AUTH_FILE, {
      salt,
      hash,
      createdAt: new Date().toISOString(),
    } satisfies OwnerAuthRecord);

    const token = createOwnerSession();
    res.json({ ok: true, token });
  });

  app.post('/api/owner/login', (req, res) => {
    const ip = getClientIp(req);
    if (!checkRateLimit(`owner-login:${ip}`, 8, 10 * 60 * 1000)) {
      res.status(429).json({
        ok: false,
        error: 'Too many sign-in attempts. Please wait 10 minutes.',
      });
      return;
    }
    const body = req.body as Record<string, unknown> | undefined;
    const password = typeof body?.password === 'string' ? body.password.trim() : '';
    if (!password) {
      res.status(400).json({ ok: false, error: 'Please enter your owner password.' });
      return;
    }

    const envPass = getEnvOwnerPassword();
    let valid = false;
    if (envPass) {
      valid = verifyPlainPasswordConstantTime(password, envPass);
    } else {
      const record = loadOwnerAuth();
      if (!record) {
        res.status(409).json({
          ok: false,
          error: 'No owner password is set yet. Please create one first.',
        });
        return;
      }
      valid = verifyPasswordAgainstScrypt(password, record);
    }

    if (!valid) {
      res.status(401).json({ ok: false, error: 'Incorrect password.' });
      return;
    }

    const token = createOwnerSession();
    res.json({ ok: true, token });
  });

  app.post('/api/owner/logout', (req, res) => {
    const token = extractBearerToken(req);
    if (token) {
      ownerSessions.delete(token);
    }
    res.json({ ok: true });
  });

  app.get('/api/owner/bookings', requireOwnerAuth, (_req, res) => {
    res.json({
      bookings: loadStoredBookings(),
      mailConfigured: Boolean(getMailProvider()),
      ownerEmail: OWNER_EMAIL,
    });
  });

  app.patch('/api/owner/bookings/:referenceId', requireOwnerAuth, (req, res) => {
    const refId = cleanText(req.params.referenceId, 40);
    const body = req.body as Record<string, unknown> | undefined;
    const status = typeof body?.status === 'string' ? body.status : '';
    if (!refId || !(ALLOWED_STATUSES as readonly string[]).includes(status)) {
      res.status(400).json({ ok: false, error: 'Invalid booking status.' });
      return;
    }
    const bookings = loadStoredBookings();
    const idx = bookings.findIndex((b) => b.referenceId === refId);
    if (idx === -1) {
      res.status(404).json({ ok: false, error: 'Booking not found.' });
      return;
    }
    bookings[idx] = { ...bookings[idx], status: status as OwnerBookingStatus };
    saveStoredBookings(bookings);
    res.json({ ok: true, booking: bookings[idx] });
  });

  app.delete('/api/owner/bookings/:referenceId', requireOwnerAuth, (req, res) => {
    const refId = cleanText(req.params.referenceId, 40);
    const bookings = loadStoredBookings();
    const filtered = bookings.filter((b) => b.referenceId !== refId);
    if (filtered.length === bookings.length) {
      res.status(404).json({ ok: false, error: 'Booking not found.' });
      return;
    }
    saveStoredBookings(filtered);
    res.json({ ok: true });
  });

  app.post('/api/send-booking', async (req, res) => {
    const ip = getClientIp(req);
    if (!checkRateLimit(`booking:${ip}`, 8, 10 * 60 * 1000)) {
      res.status(429).json({
        sent: false,
        configured: Boolean(getMailProvider()),
        error: 'Too many requests. Please wait a few minutes and try again.',
      });
      return;
    }

    const body = req.body as Record<string, unknown> | undefined;
    if (!body || typeof body !== 'object') {
      res.status(400).json({ sent: false, configured: Boolean(getMailProvider()), error: 'Invalid booking payload.' });
      return;
    }

    const payload: BookingPayload = {
      referenceId: cleanText(body.referenceId, 40) || `ST-${Date.now()}`,
      tripType: cleanText(body.tripType, 60),
      packageTitle: cleanText(body.packageTitle, 140),
      tierName: cleanText(body.tierName, 60),
      vehicleName: cleanText(body.vehicleName, 80),
      pickupCity: cleanText(body.pickupCity, 120),
      destination: cleanText(body.destination, 140),
      travelDate: cleanText(body.travelDate, 40),
      passengers: Math.max(1, Math.min(200, Math.floor(Number(body.passengers) || 1))),
      fullName: cleanText(body.fullName, 120),
      phone: cleanText(body.phone, 24),
      email: cleanText(body.email, 160),
      specialNotes: cleanText(body.specialNotes, 1000),
    };

    const digitCount = payload.phone.replace(/[^\d]/g, '').length;
    if (!payload.fullName || digitCount < 10 || !payload.pickupCity || !payload.destination || !payload.travelDate) {
      res.status(400).json({
        sent: false,
        configured: Boolean(getMailProvider()),
        error: 'Please fill in name, 10-digit mobile number, pickup city, destination, and travel date.',
      });
      return;
    }

    // Save every valid customer booking into the private owner-only server store
    try {
      const existing = loadStoredBookings();
      const record: StoredBooking = {
        ...payload,
        createdAt: new Date().toLocaleDateString('en-IN', {
          day: '2-digit',
          month: 'short',
          year: 'numeric',
        }),
        status: 'Pending Review',
      };
      const deduped = existing.filter((b) => b.referenceId !== record.referenceId);
      saveStoredBookings([record, ...deduped]);
    } catch {
      // Keep booking submission moving even if disk write fails
    }

    const provider = getMailProvider();
    if (!provider) {
      res.json({
        sent: false,
        configured: false,
        recipient: OWNER_EMAIL,
        error: 'Saved for our team! Automatic email delivery is waiting for mail settings on the server.',
      });
      return;
    }

    try {
      const message = buildBookingEmail(payload);
      await deliverEmail({
        ...message,
        replyTo: payload.email && payload.email !== OWNER_EMAIL ? payload.email : undefined,
      });
      res.json({ sent: true, configured: true, recipient: OWNER_EMAIL });
    } catch {
      res.status(502).json({
        sent: false,
        configured: true,
        recipient: OWNER_EMAIL,
        error: 'Saved for our team! Could not send automatically right now. Please tap Open in Gmail below.',
      });
    }
  });

  app.post('/api/test-email', requireOwnerAuth, async (req, res) => {
    const ip = getClientIp(req);
    if (!checkRateLimit(`test:${ip}`, 3, 10 * 60 * 1000)) {
      res.status(429).json({
        sent: false,
        configured: Boolean(getMailProvider()),
        error: 'Please wait a few minutes before sending another test email.',
      });
      return;
    }

    const provider = getMailProvider();
    if (!provider) {
      res.json({
        sent: false,
        configured: false,
        recipient: OWNER_EMAIL,
        error: 'Mail credentials are not configured yet. Add SMTP_USER and SMTP_PASS (Gmail App Password) or RESEND_API_KEY in Secrets.',
      });
      return;
    }

    try {
      const message = buildTestEmail();
      await deliverEmail(message);
      res.json({ sent: true, configured: true, recipient: OWNER_EMAIL });
    } catch {
      res.status(502).json({
        sent: false,
        configured: true,
        recipient: OWNER_EMAIL,
        error: 'Test email failed. Please check your SMTP/Resend credentials in Secrets.',
      });
    }
  });

  if (!IS_PROD) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    const indexPath = path.resolve(distDir, 'index.html');
    if (fs.existsSync(distDir)) {
      app.use(express.static(distDir));
      app.get('*', (_req, res) => {
        if (indexPath.startsWith(distDir + path.sep) && fs.existsSync(indexPath)) {
          res.sendFile(indexPath);
        } else {
          res.status(404).send('App build not found');
        }
      });
    }
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Shanmugam Travels server running on http://localhost:${PORT}`);
  });
}

startServer().catch(() => {
  console.error('Failed to start server.');
  process.exit(1);
});
