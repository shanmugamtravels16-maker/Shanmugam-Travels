import 'dotenv/config';
import express from 'express';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import nodemailer from 'nodemailer';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const OWNER_EMAIL = (process.env.BOOKING_TO_EMAIL || 'shanmugamtravels16@gmail.com').trim();
const IS_PROD = process.env.NODE_ENV === 'production';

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

    const provider = getMailProvider();
    if (!provider) {
      res.json({
        sent: false,
        configured: false,
        recipient: OWNER_EMAIL,
        error: 'Automatic email delivery is waiting for mail settings on the server.',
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
        error: 'Could not send automatically right now. Please tap Open in Gmail below.',
      });
    }
  });

  app.post('/api/test-email', async (req, res) => {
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
