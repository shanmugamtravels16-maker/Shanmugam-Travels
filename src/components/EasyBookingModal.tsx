import React, { useEffect, useState } from 'react';
import {
  CheckCircle2,
  Mail,
  MapPin,
  MessageCircle,
  Minus,
  Plus,
  Printer,
  X,
} from 'lucide-react';
import { BRAND_CONTACT, POPULAR_LOCATIONS } from '../data/travelData';
import {
  buildGmailWebHref,
  buildMailtoHref,
  buildWhatsAppBookingHref,
  sendBookingEmailToOwner,
  type EmailDeliveryResult,
} from '../lib/bookingEmail';
import { createBookingRef } from '../lib/portalStorage';
import type { PilgrimagePackage, PortalBooking } from '../types/portal';
import { BrandLogoMark } from './BrandLogo';

interface EasyBookingModalProps {
  pkg: PilgrimagePackage | null;
  category?: 'pilgrimage' | 'adventure' | 'party' | 'group';
  onClose: () => void;
  onBooked: (booking: PortalBooking) => void;
}

export const EasyBookingModal: React.FC<EasyBookingModalProps> = ({
  pkg,
  category = 'pilgrimage',
  onClose,
  onBooked,
}) => {
  const [withHotel, setWithHotel] = useState(false);
  const [people, setPeople] = useState(4);
  const [pickupCity, setPickupCity] = useState('');
  const [travelDate, setTravelDate] = useState('');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [notes, setNotes] = useState('');
  const [error, setError] = useState('');
  const [sending, setSending] = useState(false);
  const [emailResult, setEmailResult] = useState<EmailDeliveryResult | null>(null);
  const [confirmed, setConfirmed] = useState<PortalBooking | null>(null);

  useEffect(() => {
    if (!pkg) return;
    setWithHotel(false);
    setPeople(category === 'group' || pkg.code.startsWith('ST-G') ? 12 : 4);
    setPickupCity('');
    setTravelDate(pkg.nextDepartures[0] ?? new Date().toISOString().split('T')[0]);
    setName('');
    setPhone('');
    setEmail('');
    setNotes('');
    setError('');
    setSending(false);
    setEmailResult(null);
    setConfirmed(null);
  }, [pkg, category]);

  useEffect(() => {
    if (!pkg) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKey);
    };
  }, [pkg, onClose]);

  if (!pkg) return null;

  const isAdventure = category === 'adventure' || pkg.code.startsWith('ST-A');
  const isParty = category === 'party' || pkg.code.startsWith('ST-P');
  const isGroup = category === 'group' || pkg.code.startsWith('ST-G');
  const todayIso = new Date().toISOString().split('T')[0];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      setError('Please enter your name.');
      return;
    }
    if (phone.replace(/[^\d]/g, '').length < 10) {
      setError('Please enter a valid 10-digit mobile number.');
      return;
    }
    if (!pickupCity.trim()) {
      setError('Please enter where we should pick you up.');
      return;
    }
    if (!travelDate) {
      setError('Please choose your travel date.');
      return;
    }

    const booking: PortalBooking = {
      referenceId: createBookingRef(),
      createdAt: new Date().toLocaleDateString('en-IN', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
      }),
      status: 'Pending Review',
      source: 'package',
      packageId: pkg.id,
      packageTitle: pkg.title,
      tierId: withHotel ? 'comfort' : 'standard',
      tierName: withHotel ? 'Cab + Hotel Stay' : 'Cab Only',
      tripType: isGroup
        ? 'group'
        : isParty
          ? 'party'
          : isAdventure
            ? 'adventure'
            : 'pilgrimage',
      vehicleId:
        people > 20
          ? 'coach'
          : people > 7
            ? 'tempo'
            : people > 4
              ? 'suv'
              : pkg.recommendedVehicleId,
      pickupCity: pickupCity.trim(),
      destination: pkg.title,
      travelDate,
      pickupTime: '05:30',
      returnDate: '',
      adults: people,
      seniors: 0,
      children: 0,
      passengers: people,
      fullName: name.trim(),
      phone: phone.trim(),
      whatsappSame: true,
      email: email.trim() || BRAND_CONTACT.email,
      driverLanguage: 'Any',
      seniorComfort: false,
      needHotelAssist: withHotel,
      totalAmountInr: null,
      specialNotes: notes.trim(),
    };

    setSending(true);
    setError('');
    const result = await sendBookingEmailToOwner(booking);
    setSending(false);
    setEmailResult(result);
    onBooked(booking);
    setConfirmed(booking);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#072233]/70 p-3 sm:p-6 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      onClick={onClose}
    >
      <datalist id="easy-pickup-cities">
        {POPULAR_LOCATIONS.map((c) => (
          <option key={c} value={c} />
        ))}
      </datalist>

      <div
        className="relative max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-2xl bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close"
          className="absolute right-4 top-4 z-10 inline-flex h-10 w-10 items-center justify-center rounded-full bg-white text-[#0F172A] shadow-md hover:bg-slate-100"
        >
          <X className="h-5 w-5" />
        </button>

        {confirmed ? (
          <div className="p-6 sm:p-10">
            <div className="flex items-center gap-3 border-b border-slate-200 pb-5">
              <BrandLogoMark size="md" />
              <div>
                <p className="font-display text-lg font-bold text-[#0B344D]">
                  Shanmugam Travels and Tourism
                </p>
                <p className="text-xs text-slate-500">Request ID: {confirmed.referenceId}</p>
              </div>
            </div>

            <div className="mt-6 flex items-start gap-3">
              <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0 text-emerald-600" />
              <div>
                <h3 className="font-display text-2xl font-bold text-slate-900">
                  {emailResult?.sent ? 'Request Sent to Our Team!' : 'Booking Request Saved!'}
                </h3>
                <p className="mt-1 text-sm text-slate-600">
                  {emailResult?.sent ? (
                    <>
                      Thank you, <strong>{confirmed.fullName}</strong>. Your booking details were
                      emailed directly to <strong>{BRAND_CONTACT.email}</strong>.
                    </>
                  ) : (
                    <>
                      Thank you, <strong>{confirmed.fullName}</strong>. Tap{' '}
                      <strong>Open in Gmail</strong> below to send your full booking details
                      directly to <strong>{BRAND_CONTACT.email}</strong>.
                    </>
                  )}
                </p>
              </div>
            </div>

            <div className="mt-6 grid gap-4 rounded-xl bg-slate-50 p-5 text-sm sm:grid-cols-2">
              <div>
                <p className="text-xs text-slate-500">Trip</p>
                <p className="font-semibold text-slate-900">{confirmed.packageTitle}</p>
                <p className="text-xs text-slate-600">{confirmed.tierName}</p>
              </div>
              <div>
                <p className="text-xs text-slate-500">Schedule</p>
                <p className="font-semibold text-slate-900">
                  {confirmed.travelDate} · {confirmed.passengers} People
                </p>
                <p className="text-xs text-slate-600">Pickup: {confirmed.pickupCity}</p>
              </div>
              <div>
                <p className="text-xs text-slate-500">Contact</p>
                <p className="font-semibold text-slate-900">{confirmed.phone}</p>
              </div>
              <div>
                <p className="text-xs text-slate-500">Email Status</p>
                <p
                  className={`font-semibold ${
                    emailResult?.sent ? 'text-emerald-700' : 'text-[#0B344D]'
                  }`}
                >
                  {emailResult?.sent
                    ? `Emailed to ${BRAND_CONTACT.email}`
                    : 'Ready to send via Gmail / Mail app'}
                </p>
              </div>
            </div>

            <div className="mt-7 flex flex-wrap gap-3">
              <a
                href={buildWhatsAppBookingHref(confirmed)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-lg bg-[#16A34A] px-6 py-2.5 text-sm font-semibold text-white hover:bg-[#15803D]"
              >
                <MessageCircle className="h-4 w-4" />
                <span>Send on WhatsApp</span>
              </a>
              <a
                href={buildGmailWebHref(confirmed)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-lg bg-[#0B344D] px-6 py-2.5 text-sm font-semibold text-white hover:bg-[#104666]"
              >
                <Mail className="h-4 w-4" />
                <span>{emailResult?.sent ? 'Send Copy (Gmail)' : 'Open in Gmail'}</span>
              </a>
              <a
                href={buildMailtoHref(confirmed)}
                className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-lg border border-slate-300 px-5 py-2.5 text-sm font-semibold text-slate-800 hover:bg-slate-50"
              >
                <Mail className="h-4 w-4" />
                <span>Mail App</span>
              </a>
              <button
                type="button"
                onClick={() => window.print()}
                className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-lg border border-slate-300 px-5 py-2.5 text-sm font-semibold text-slate-800 hover:bg-slate-50"
              >
                <Printer className="h-4 w-4" />
                <span>Print Slip</span>
              </button>
              <button
                type="button"
                onClick={onClose}
                className="min-h-[46px] px-4 py-2 text-sm font-medium text-slate-600 hover:text-slate-900"
              >
                Done
              </button>
            </div>
          </div>
        ) : (
          <div className="grid lg:grid-cols-12">
            {/* Left side: clear photo & simple plan */}
            <div className="flex flex-col bg-slate-50 lg:col-span-5">
              <div className="aspect-[16/10] w-full overflow-hidden bg-[#0B344D]">
                <img
                  src={pkg.imageUrl}
                  alt={pkg.imageAlt}
                  className="h-full w-full object-cover"
                />
              </div>

              <div className="space-y-5 p-6">
                <div>
                  <p className="text-xs font-medium text-[#A8710B]">
                    {isGroup
                      ? 'Group Trip'
                      : isParty
                        ? 'Party & Beach Getaway'
                        : isAdventure
                          ? 'Adventure Trip'
                          : 'Temple Pilgrimage'}{' '}
                    · {isGroup ? pkg.states : pkg.region} · {pkg.duration}
                  </p>
                  <h3 className="mt-1 font-display text-2xl font-bold text-slate-900">
                    {pkg.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{pkg.summary}</p>
                </div>

                <div>
                  <p className="text-sm font-semibold text-slate-900">
                    {isGroup
                      ? 'Group Highlights'
                      : isParty
                        ? 'Nightlife, Beaches & Highlights'
                        : isAdventure
                          ? 'Places & Highlights'
                          : 'Temples Covered'}
                  </p>
                  <ul className="mt-2 space-y-1.5 text-xs text-slate-700">
                    {pkg.temples.map((t) => (
                      <li key={t} className="flex items-start gap-2">
                        <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#C98A12]" />
                        <span>{t}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <p className="text-sm font-semibold text-slate-900">Simple Day Plan</p>
                  <div className="mt-2 space-y-2 text-xs text-slate-600">
                    {pkg.itinerary.slice(0, 5).map((d) => (
                      <p key={d.day}>
                        <strong className="text-slate-900">Day {d.day}:</strong> {d.title}
                      </p>
                    ))}
                    {pkg.itinerary.length > 5 && (
                      <p className="text-slate-500">
                        + {pkg.itinerary.length - 5} more days included in full plan
                      </p>
                    )}
                  </div>
                </div>
              </div>
            </div>

            {/* Right side: super simple price-free booking request form */}
            <form onSubmit={handleSubmit} className="space-y-4 p-6 sm:p-7 lg:col-span-7">
              <div>
                <h4 className="font-display text-xl font-bold text-slate-900">
                  {isGroup
                    ? 'Request This Group Trip'
                    : isParty
                      ? 'Request This Party Trip'
                      : isAdventure
                        ? 'Request This Adventure Trip'
                        : 'Request This Temple Trip'}
                </h4>
                <p className="mt-1 text-xs text-slate-500">
                  Share your details below and we will send your custom itinerary and confirmation.
                </p>
              </div>

              {/* 2 big easy options (no prices) */}
              <div className="grid grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={() => setWithHotel(false)}
                  className={`rounded-xl border p-3.5 text-left transition-colors ${
                    !withHotel
                      ? 'border-[#0B344D] bg-[#EEF5F9]'
                      : 'border-slate-200 bg-white hover:bg-slate-50'
                  }`}
                >
                  <span className="block text-sm font-bold text-slate-900">Cab Only</span>
                  <span className="mt-0.5 block text-xs text-slate-600">
                    Private AC car & driver
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() => setWithHotel(true)}
                  className={`rounded-xl border p-3.5 text-left transition-colors ${
                    withHotel
                      ? 'border-[#0B344D] bg-[#EEF5F9]'
                      : 'border-slate-200 bg-white hover:bg-slate-50'
                  }`}
                >
                  <span className="block text-sm font-bold text-slate-900">Cab + Hotel</span>
                  <span className="mt-0.5 block text-xs text-slate-600">
                    Includes stay assistance
                  </span>
                </button>
              </div>

              {/* People stepper */}
              <div className="flex items-center justify-between rounded-xl border border-slate-200 bg-slate-50 px-4 py-3">
                <div>
                  <p className="text-sm font-semibold text-slate-900">Number of People</p>
                  <p className="text-xs text-slate-500">
                    Suggested vehicle:{' '}
                    {people > 20
                      ? 'AC Tourist Bus'
                      : people > 7
                        ? 'Tempo Traveller'
                        : people > 4
                          ? 'Innova SUV'
                          : 'Sedan / SUV'}
                  </p>
                </div>
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => setPeople((p) => Math.max(1, p - 1))}
                    aria-label="Remove one person"
                    className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-300 bg-white text-slate-900 hover:bg-slate-100"
                  >
                    <Minus className="h-4 w-4" />
                  </button>
                  <span className="w-6 text-center text-base font-bold text-slate-900 tabular-nums">
                    {people}
                  </span>
                  <button
                    type="button"
                    onClick={() => setPeople((p) => Math.min(isGroup ? 100 : 45, p + 1))}
                    aria-label="Add one person"
                    className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-300 bg-white text-slate-900 hover:bg-slate-100"
                  >
                    <Plus className="h-4 w-4" />
                  </button>
                </div>
              </div>

              <div className="grid gap-3.5 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-semibold text-slate-700">
                    Pickup City / Place *
                  </label>
                  <input
                    type="text"
                    list="easy-pickup-cities"
                    value={pickupCity}
                    onChange={(e) => setPickupCity(e.target.value)}
                    placeholder="e.g. Chennai, Madurai"
                    className="mt-1 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#0B344D] focus:outline-none focus:ring-2 focus:ring-[#0B344D]/15"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700">
                    Travel Date *
                  </label>
                  <input
                    type="date"
                    min={todayIso}
                    value={travelDate}
                    onChange={(e) => setTravelDate(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#0B344D] focus:outline-none focus:ring-2 focus:ring-[#0B344D]/15"
                  />
                </div>
              </div>

              <div className="grid gap-3.5 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-semibold text-slate-700">Your Name *</label>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Full name"
                    className="mt-1 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#0B344D] focus:outline-none focus:ring-2 focus:ring-[#0B344D]/15"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700">
                    Mobile Number *
                  </label>
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="10-digit number"
                    className="mt-1 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#0B344D] focus:outline-none focus:ring-2 focus:ring-[#0B344D]/15"
                  />
                </div>
              </div>

              <div className="grid gap-3.5 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-semibold text-slate-700">
                    Email (optional)
                  </label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="mt-1 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#0B344D] focus:outline-none focus:ring-2 focus:ring-[#0B344D]/15"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700">
                    Special Request (optional)
                  </label>
                  <input
                    type="text"
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Elders, Tamil driver, early start..."
                    className="mt-1 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#0B344D] focus:outline-none focus:ring-2 focus:ring-[#0B344D]/15"
                  />
                </div>
              </div>

              {error && <p className="text-xs font-medium text-red-600">{error}</p>}

              <button
                type="submit"
                disabled={sending}
                className="inline-flex min-h-[48px] w-full items-center justify-center rounded-lg bg-[#C98A12] px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-[#A8710B] disabled:opacity-60"
              >
                {sending ? 'Sending Request...' : 'Request Booking Quote'}
              </button>

              <p className="text-center text-xs text-slate-500">
                No payment required now. Call / WhatsApp{' '}
                <a
                  href={BRAND_CONTACT.whatsappDefaultHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-[#15803D] underline"
                >
                  {BRAND_CONTACT.phoneDisplay}
                </a>{' '}
                or email{' '}
                <a
                  href={`mailto:${BRAND_CONTACT.email}`}
                  className="font-semibold text-[#0B344D] underline"
                >
                  {BRAND_CONTACT.email}
                </a>
                .
              </p>
            </form>
          </div>
        )}
      </div>
    </div>
  );
};
