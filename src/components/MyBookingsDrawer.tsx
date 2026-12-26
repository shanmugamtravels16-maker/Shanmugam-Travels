import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  Lock,
  LogOut,
  Mail,
  MessageCircle,
  Phone,
  RefreshCw,
  Search,
  Trash2,
  X,
} from 'lucide-react';
import { BRAND_CONTACT } from '../data/travelData';
import {
  deleteOwnerBooking,
  fetchOwnerBookings,
  fetchOwnerStatus,
  loginOwner,
  logoutOwner,
  sendOwnerTestEmail,
  setupOwnerPassword,
  updateOwnerBookingStatus,
  type OwnerBookingRecord,
  type OwnerStatusResponse,
} from '../lib/ownerApi';
import type { BookingStatus } from '../types/portal';

interface MyBookingsDrawerProps {
  open: boolean;
  onClose: () => void;
}

const STATUS_OPTIONS: BookingStatus[] = [
  'Pending Review',
  'Confirmed',
  'Completed',
  'Cancelled',
];

function buildCustomerWhatsAppHref(b: OwnerBookingRecord): string {
  const digits = b.phone.replace(/[^\d]/g, '');
  const phoneWithCode = digits.length === 10 ? `91${digits}` : digits;
  const trip = b.packageTitle || b.destination;
  const msg = `Hello ${b.fullName}, thank you for contacting Shanmugam Travels and Tourism regarding your trip request (${b.referenceId}) to ${trip} on ${b.travelDate} from ${b.pickupCity} for ${b.passengers} people. We are happy to share availability and your custom quote.`;
  return `https://wa.me/${phoneWithCode}?text=${encodeURIComponent(msg)}`;
}

function buildCustomerMailHref(b: OwnerBookingRecord): string {
  const trip = b.packageTitle || b.destination;
  const subject = `Shanmugam Travels — Your Trip Request ${b.referenceId} (${trip})`;
  const body = `Hello ${b.fullName},\n\nThank you for your inquiry with Shanmugam Travels and Tourism.\nBooking ID: ${b.referenceId}\nTrip: ${trip}\nPickup: ${b.pickupCity}\nTravel Date: ${b.travelDate}\nPassengers: ${b.passengers}\n\nPlease let us know if you have any questions.\n\nWarm regards,\nShanmugam Travels and Tourism\n${BRAND_CONTACT.phoneDisplay}`;
  return `mailto:${encodeURIComponent(b.email)}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

export const MyBookingsDrawer: React.FC<MyBookingsDrawerProps> = ({ open, onClose }) => {
  // Token stays strictly in React memory (never stored in localStorage or sessionStorage)
  const [authToken, setAuthToken] = useState<string | null>(null);
  const [statusInfo, setStatusInfo] = useState<OwnerStatusResponse | null>(null);
  const [loadingStatus, setLoadingStatus] = useState(false);

  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [authError, setAuthError] = useState('');
  const [submittingAuth, setSubmittingAuth] = useState(false);

  const [bookings, setBookings] = useState<OwnerBookingRecord[]>([]);
  const [loadingBookings, setLoadingBookings] = useState(false);
  const [search, setSearch] = useState('');
  const [testMailMessage, setTestMailMessage] = useState('');
  const [testingMail, setTestingMail] = useState(false);

  const loadBookings = useCallback(async (token: string) => {
    setLoadingBookings(true);
    const res = await fetchOwnerBookings(token);
    setLoadingBookings(false);
    if (res.status === 401) {
      setAuthToken(null);
      setBookings([]);
      setAuthError('Session expired. Please sign in again.');
      return;
    }
    if (res.ok && res.data) {
      setBookings(res.data.bookings);
    }
  }, []);

  const refreshStatus = useCallback(async () => {
    setLoadingStatus(true);
    const info = await fetchOwnerStatus(authToken);
    setStatusInfo(info);
    setLoadingStatus(false);
    if (info?.authenticated && authToken) {
      await loadBookings(authToken);
    }
  }, [authToken, loadBookings]);

  useEffect(() => {
    if (open) {
      setAuthError('');
      setTestMailMessage('');
      void refreshStatus();
    }
  }, [open, refreshStatus]);

  const needsSetup = Boolean(
    statusInfo && !statusInfo.envConfigured && !statusInfo.passwordClaimed
  );

  const handleSetupSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError('');
    if (password.trim().length < 8) {
      setAuthError('Choose a password with at least 8 characters.');
      return;
    }
    if (password !== confirmPassword) {
      setAuthError('Passwords do not match.');
      return;
    }
    setSubmittingAuth(true);
    const res = await setupOwnerPassword(password.trim());
    setSubmittingAuth(false);
    if (!res.ok || !res.token) {
      setAuthError(res.error || 'Could not save password.');
      return;
    }
    setPassword('');
    setConfirmPassword('');
    setAuthToken(res.token);
    setStatusInfo((prev) =>
      prev
        ? { ...prev, passwordClaimed: true, authenticated: true }
        : {
            envConfigured: false,
            passwordClaimed: true,
            authenticated: true,
            mailConfigured: false,
            ownerEmail: BRAND_CONTACT.email,
          }
    );
    await loadBookings(res.token);
  };

  const handleLoginSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError('');
    if (!password.trim()) {
      setAuthError('Please enter your owner password.');
      return;
    }
    setSubmittingAuth(true);
    const res = await loginOwner(password.trim());
    setSubmittingAuth(false);
    if (!res.ok || !res.token) {
      setAuthError(res.error || 'Incorrect password.');
      return;
    }
    setPassword('');
    setAuthToken(res.token);
    setStatusInfo((prev) => (prev ? { ...prev, authenticated: true } : prev));
    await loadBookings(res.token);
  };

  const handleLogout = async () => {
    const tok = authToken;
    setAuthToken(null);
    setBookings([]);
    setTestMailMessage('');
    setStatusInfo((prev) => (prev ? { ...prev, authenticated: false } : prev));
    await logoutOwner(tok);
  };

  const handleStatusChange = async (refId: string, nextStatus: BookingStatus) => {
    if (!authToken) return;
    const ok = await updateOwnerBookingStatus(authToken, refId, nextStatus);
    if (ok) {
      setBookings((prev) =>
        prev.map((b) => (b.referenceId === refId ? { ...b, status: nextStatus } : b))
      );
    }
  };

  const handleDelete = async (refId: string) => {
    if (!authToken) return;
    const ok = await deleteOwnerBooking(authToken, refId);
    if (ok) {
      setBookings((prev) => prev.filter((b) => b.referenceId !== refId));
    }
  };

  const handleTestMail = async () => {
    if (!authToken) return;
    setTestingMail(true);
    setTestMailMessage('');
    const res = await sendOwnerTestEmail(authToken);
    setTestingMail(false);
    if (res.sent) {
      setTestMailMessage(`Test email sent to ${BRAND_CONTACT.email}.`);
    } else {
      setTestMailMessage(res.error || 'Mail settings are not added on the server yet.');
    }
  };

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return bookings;
    return bookings.filter(
      (b) =>
        b.referenceId.toLowerCase().includes(q) ||
        b.phone.toLowerCase().includes(q) ||
        b.fullName.toLowerCase().includes(q) ||
        (b.packageTitle || b.destination).toLowerCase().includes(q)
    );
  }, [bookings, search]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-[#072233]/60 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label="Private owner bookings"
      onClick={onClose}
    >
      <div
        className="flex h-full w-full max-w-lg flex-col bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-slate-200 bg-[#0B344D] px-5 py-4 text-white">
          <div className="flex items-center gap-2.5">
            <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-white/10 text-[#E6B44C]">
              <Lock className="h-4 w-4" />
            </span>
            <div>
              <h3 className="font-display text-lg font-bold">Owner Bookings</h3>
              <p className="text-xs text-[#C7D7E2]">
                {authToken
                  ? `${bookings.length} private ${bookings.length === 1 ? 'request' : 'requests'}`
                  : 'Private — Owner Access Only'}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-1.5">
            {authToken && (
              <button
                type="button"
                onClick={handleLogout}
                title="Sign out"
                className="inline-flex h-9 items-center gap-1 rounded-lg bg-white/10 px-2.5 text-xs font-semibold text-white hover:bg-white/20"
              >
                <LogOut className="h-3.5 w-3.5" />
                <span>Sign Out</span>
              </button>
            )}
            <button
              type="button"
              onClick={onClose}
              aria-label="Close owner bookings"
              className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        </div>

        {!authToken ? (
          <div className="flex flex-1 flex-col justify-center p-6 sm:p-8">
            {loadingStatus ? (
              <p className="text-center text-sm text-slate-600">Checking secure access...</p>
            ) : needsSetup ? (
              <form onSubmit={handleSetupSubmit} className="space-y-4">
                <div>
                  <h4 className="font-display text-xl font-bold text-slate-900">
                    Set Your Owner Password
                  </h4>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                    Create a private password so only you can view customer booking requests.
                    Customers will never see this list.
                  </p>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700">
                    New Owner Password (min. 8 characters)
                  </label>
                  <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    autoComplete="new-password"
                    placeholder="Enter a strong password"
                    className="mt-1 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#0B344D] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700">
                    Confirm Password
                  </label>
                  <input
                    type="password"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    autoComplete="new-password"
                    placeholder="Re-enter your password"
                    className="mt-1 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#0B344D] focus:outline-none"
                  />
                </div>

                {authError && (
                  <p className="rounded-lg bg-red-50 px-3 py-2 text-xs font-medium text-red-700">
                    {authError}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={submittingAuth}
                  className="min-h-[44px] w-full rounded-lg bg-[#0B344D] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#104666] disabled:opacity-60"
                >
                  {submittingAuth ? 'Saving...' : 'Save Password & View Bookings'}
                </button>
              </form>
            ) : (
              <form onSubmit={handleLoginSubmit} className="space-y-4">
                <div>
                  <h4 className="font-display text-xl font-bold text-slate-900">
                    Owner Sign In
                  </h4>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                    Enter your private owner password to view customer inquiries for{' '}
                    <strong>{BRAND_CONTACT.name}</strong>.
                  </p>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700">
                    Owner Password
                  </label>
                  <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    autoComplete="current-password"
                    placeholder="Enter owner password"
                    className="mt-1 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#0B344D] focus:outline-none"
                  />
                </div>

                {authError && (
                  <p className="rounded-lg bg-red-50 px-3 py-2 text-xs font-medium text-red-700">
                    {authError}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={submittingAuth}
                  className="min-h-[44px] w-full rounded-lg bg-[#0B344D] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#104666] disabled:opacity-60"
                >
                  {submittingAuth ? 'Signing in...' : 'Sign In to Owner Bookings'}
                </button>
              </form>
            )}
          </div>
        ) : (
          <>
            <div className="space-y-3 border-b border-slate-200 p-4">
              <div className="flex items-center gap-2">
                <div className="relative flex-1">
                  <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                  <input
                    type="text"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="Search name, phone, or booking ID..."
                    className="w-full rounded-lg border border-slate-300 py-2 pl-9 pr-3 text-sm text-slate-900 focus:border-[#0B344D] focus:outline-none"
                  />
                </div>
                <button
                  type="button"
                  onClick={() => void loadBookings(authToken)}
                  aria-label="Refresh bookings"
                  className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-slate-300 text-slate-700 hover:bg-slate-50"
                >
                  <RefreshCw className={`h-4 w-4 ${loadingBookings ? 'animate-spin' : ''}`} />
                </button>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                <span className="text-slate-600">
                  Alerts to: <strong>{BRAND_CONTACT.email}</strong>
                </span>
                <button
                  type="button"
                  onClick={() => void handleTestMail()}
                  disabled={testingMail}
                  className="font-semibold text-[#0B344D] hover:underline disabled:opacity-50"
                >
                  {testingMail ? 'Sending...' : 'Send Test Mail'}
                </button>
              </div>
              {testMailMessage && (
                <p className="rounded-lg bg-slate-100 px-3 py-2 text-xs text-slate-700">
                  {testMailMessage}
                </p>
              )}
            </div>

            <div className="flex-1 overflow-y-auto p-4">
              {loadingBookings && bookings.length === 0 ? (
                <p className="py-12 text-center text-sm text-slate-500">Loading bookings...</p>
              ) : filtered.length === 0 ? (
                <div className="py-14 text-center">
                  <p className="font-display text-lg font-semibold text-slate-900">
                    No customer bookings yet
                  </p>
                  <p className="mt-1 text-sm text-slate-500">
                    Every trip request submitted on your website will appear privately here.
                  </p>
                </div>
              ) : (
                <div className="space-y-3">
                  {filtered.map((b) => (
                    <div
                      key={b.referenceId}
                      className="rounded-xl border border-slate-200 bg-slate-50 p-4"
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div className="min-w-0">
                          <p className="text-xs font-semibold text-[#A8710B]">
                            {b.referenceId} · {b.createdAt}
                          </p>
                          <p className="mt-0.5 text-sm font-bold text-slate-900">
                            {b.packageTitle || b.destination}
                          </p>
                          <p className="mt-1 text-xs text-slate-600">
                            {b.pickupCity} · {b.travelDate} · {b.passengers} People ·{' '}
                            {b.vehicleName}
                          </p>
                          <p className="mt-1 text-xs font-semibold text-slate-800">
                            {b.fullName} — {b.phone}
                          </p>
                          {b.specialNotes && (
                            <p className="mt-1 text-xs text-slate-600">
                              Note: {b.specialNotes}
                            </p>
                          )}
                        </div>
                        <select
                          value={b.status}
                          onChange={(e) =>
                            void handleStatusChange(
                              b.referenceId,
                              e.target.value as BookingStatus
                            )
                          }
                          aria-label={`Status for ${b.referenceId}`}
                          className="shrink-0 rounded-lg border border-slate-300 bg-white px-2 py-1 text-xs font-semibold text-[#0B344D] focus:border-[#0B344D] focus:outline-none"
                        >
                          {STATUS_OPTIONS.map((st) => (
                            <option key={st} value={st}>
                              {st}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div className="mt-3 flex items-center justify-between border-t border-slate-200 pt-3">
                        <div className="flex flex-wrap items-center gap-3">
                          <a
                            href={`tel:${b.phone.replace(/[^\d+]/g, '')}`}
                            className="inline-flex items-center gap-1 text-xs font-semibold text-[#0B344D] hover:underline"
                          >
                            <Phone className="h-3.5 w-3.5" />
                            <span>Call</span>
                          </a>
                          <a
                            href={buildCustomerWhatsAppHref(b)}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 text-xs font-semibold text-[#15803D] hover:underline"
                          >
                            <MessageCircle className="h-3.5 w-3.5" />
                            <span>WhatsApp</span>
                          </a>
                          {b.email && (
                            <a
                              href={buildCustomerMailHref(b)}
                              className="inline-flex items-center gap-1 text-xs font-semibold text-slate-700 hover:text-[#0B344D] hover:underline"
                            >
                              <Mail className="h-3.5 w-3.5" />
                              <span>Email</span>
                            </a>
                          )}
                        </div>
                        <button
                          type="button"
                          onClick={() => void handleDelete(b.referenceId)}
                          className="inline-flex items-center gap-1 text-xs font-medium text-red-600 hover:underline"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                          <span>Remove</span>
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </>
        )}
      </div>
    </div>
  );
};
