import React, { useMemo, useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  Mail,
  MapPin,
  Menu,
  Mountain,
  Printer,
  ShieldCheck,
  Users,
  X,
} from 'lucide-react';
import { BrandLogoFull, BrandLogoHero, BrandLogoMark } from './components/BrandLogo';
import { EasyBookingModal } from './components/EasyBookingModal';
import { MyBookingsDrawer } from './components/MyBookingsDrawer';
import {
  ADVENTURE_PACKAGES,
  DEFAULT_PILGRIMAGE_PACKAGES,
  EXTRA_ADVENTURE_ROUTES,
  GROUP_PACKAGES,
} from './data/packagesData';
import {
  BRAND_CONTACT,
  EXTRA_TEMPLE_ROUTES,
  FLEET_VEHICLES,
  HERO_MEDIA,
  POPULAR_LOCATIONS,
} from './data/travelData';
import {
  buildGmailWebHref,
  buildMailtoHref,
  sendBookingEmailToOwner,
  type EmailDeliveryResult,
} from './lib/bookingEmail';
import {
  createBookingRef,
  loadPortalBookings,
  savePortalBookings,
} from './lib/portalStorage';
import type { PilgrimagePackage, PortalBooking } from './types/portal';
import type { TempleRegion, TripType, VehicleId } from './types/travel';

const REGION_TABS: TempleRegion[] = [
  'All',
  'South India',
  'North India',
  'West India',
  'East India',
];

export default function App() {
  const [mobileMenu, setMobileMenu] = useState(false);
  const [bookings, setBookings] = useState<PortalBooking[]>(() => loadPortalBookings());
  const [drawerOpen, setDrawerOpen] = useState(false);

  // Packages catalog
  const [region, setRegion] = useState<TempleRegion>('All');
  const [activePkg, setActivePkg] = useState<{
    pkg: PilgrimagePackage;
    category: 'pilgrimage' | 'adventure' | 'group';
  } | null>(null);

  // Hero Quick Finder + Main Booking Form state
  const [tripType, setTripType] = useState<TripType>('pilgrimage');
  const [pickupCity, setPickupCity] = useState('');
  const [destination, setDestination] = useState('');
  const [travelDate, setTravelDate] = useState('');
  const [passengers, setPassengers] = useState(4);
  const [vehicleId, setVehicleId] = useState<VehicleId>('suv');
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [customerEmail, setCustomerEmail] = useState('');
  const [formError, setFormError] = useState('');
  const [sending, setSending] = useState(false);
  const [emailResult, setEmailResult] = useState<EmailDeliveryResult | null>(null);
  const [submitted, setSubmitted] = useState<PortalBooking | null>(null);

  const todayIso = new Date().toISOString().split('T')[0];

  const visiblePackages = useMemo(() => {
    if (region === 'All') return DEFAULT_PILGRIMAGE_PACKAGES;
    return DEFAULT_PILGRIMAGE_PACKAGES.filter((p) => p.region === region);
  }, [region]);

  const scrollTo = (id: string) => {
    setMobileMenu(false);
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleSaveBooking = (booking: PortalBooking) => {
    setBookings((prev) => {
      const next = [booking, ...prev];
      savePortalBookings(next);
      return next;
    });
  };

  const handleDeleteBooking = (refId: string) => {
    setBookings((prev) => {
      const next = prev.filter((b) => b.referenceId !== refId);
      savePortalBookings(next);
      return next;
    });
  };

  const handleQuickFind = (e: React.FormEvent) => {
    e.preventDefault();
    const query = destination.trim().toLowerCase();
    if (query) {
      if (tripType === 'adventure') {
        const match = ADVENTURE_PACKAGES.find((p) =>
          `${p.title} ${p.states} ${p.temples.join(' ')}`.toLowerCase().includes(query)
        );
        if (match) {
          setActivePkg({ pkg: match, category: 'adventure' });
          return;
        }
      }
      if (tripType === 'group') {
        const match = GROUP_PACKAGES.find((p) =>
          `${p.title} ${p.states} ${p.temples.join(' ')}`.toLowerCase().includes(query)
        );
        if (match) {
          setActivePkg({ pkg: match, category: 'group' });
          return;
        }
      }
      if (tripType === 'pilgrimage') {
        const match = DEFAULT_PILGRIMAGE_PACKAGES.find((p) =>
          `${p.title} ${p.states} ${p.temples.join(' ')}`.toLowerCase().includes(query)
        );
        if (match) {
          setActivePkg({ pkg: match, category: 'pilgrimage' });
          return;
        }
      }
    }
    setSubmitted(null);
    scrollTo('book-form');
  };

  const handleBookCar = (vId: VehicleId) => {
    setVehicleId(vId);
    setSubmitted(null);
    scrollTo('book-form');
  };

  const handleBookExtraRoute = (
    name: string,
    vId: VehicleId,
    type: 'pilgrimage' | 'adventure' | 'group'
  ) => {
    setTripType(type);
    setDestination(name);
    setVehicleId(vId);
    setSubmitted(null);
    scrollTo('book-form');
  };

  const handleCustomSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!customerName.trim()) {
      setFormError('Please enter your name.');
      return;
    }
    if (customerPhone.replace(/[^\d]/g, '').length < 10) {
      setFormError('Please enter a valid 10-digit mobile number.');
      return;
    }
    if (!pickupCity.trim() || !destination.trim()) {
      setFormError('Please enter both pickup place and destination.');
      return;
    }
    if (!travelDate) {
      setFormError('Please pick your travel date.');
      return;
    }

    const record: PortalBooking = {
      referenceId: createBookingRef(),
      createdAt: new Date().toLocaleDateString('en-IN', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
      }),
      status: 'Pending Review',
      source: 'custom',
      tripType,
      vehicleId,
      pickupCity: pickupCity.trim(),
      destination: destination.trim(),
      travelDate,
      pickupTime: '06:00',
      returnDate: '',
      adults: passengers,
      seniors: 0,
      children: 0,
      passengers,
      fullName: customerName.trim(),
      phone: customerPhone.trim(),
      whatsappSame: true,
      email: customerEmail.trim() || BRAND_CONTACT.email,
      driverLanguage: 'Any',
      seniorComfort: false,
      needHotelAssist: false,
      totalAmountInr: null,
      specialNotes: '',
    };

    setSending(true);
    setFormError('');
    const result = await sendBookingEmailToOwner(record);
    setSending(false);
    setEmailResult(result);
    handleSaveBooking(record);
    setSubmitted(record);
  };

  return (
    <div id="top" className="min-h-screen bg-[#F8FAFC] text-[#0F172A]">
      <datalist id="city-options">
        {POPULAR_LOCATIONS.map((c) => (
          <option key={c} value={c} />
        ))}
      </datalist>

      {/* Clean, Simple Top Bar */}
      <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur-sm">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-8 px-5 sm:px-8">
          <a
            href="#top"
            className="inline-flex items-center gap-2.5 whitespace-nowrap shrink-0"
          >
            <BrandLogoMark size="sm" />
            <span className="font-display text-lg font-bold tracking-tight text-[#0B344D] sm:text-xl">
              Shanmugam Travels
            </span>
          </a>

          <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-slate-600">
            <a href="#packages" className="whitespace-nowrap hover:text-[#0B344D]">
              Temple Trips
            </a>
            <a href="#adventure" className="whitespace-nowrap hover:text-[#0B344D]">
              Adventure Trips
            </a>
            <a href="#group-trips" className="whitespace-nowrap hover:text-[#0B344D]">
              Group Trips
            </a>
            <a href="#vehicles" className="whitespace-nowrap hover:text-[#0B344D]">
              Vehicles
            </a>
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              className="whitespace-nowrap hover:text-[#0B344D]"
            >
              My Bookings{bookings.length > 0 ? ` (${bookings.length})` : ''}
            </button>
          </nav>

          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => scrollTo('book-form')}
              className="hidden sm:inline-flex min-h-[42px] items-center justify-center rounded-lg bg-[#0B344D] px-5 py-2 text-sm font-semibold text-white whitespace-nowrap hover:bg-[#104666]"
            >
              Book Now
            </button>
            <button
              type="button"
              onClick={() => setMobileMenu((v) => !v)}
              aria-label="Toggle menu"
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg text-slate-800 md:hidden"
            >
              {mobileMenu ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {mobileMenu && (
          <div className="border-t border-slate-200 bg-white px-5 py-3 md:hidden">
            <div className="flex flex-col gap-1">
              <a
                href="#packages"
                onClick={() => setMobileMenu(false)}
                className="flex min-h-[44px] items-center text-sm font-medium text-slate-700"
              >
                Temple Trips
              </a>
              <a
                href="#adventure"
                onClick={() => setMobileMenu(false)}
                className="flex min-h-[44px] items-center text-sm font-medium text-slate-700"
              >
                Adventure Trips
              </a>
              <a
                href="#group-trips"
                onClick={() => setMobileMenu(false)}
                className="flex min-h-[44px] items-center text-sm font-medium text-slate-700"
              >
                Group Trips
              </a>
              <a
                href="#vehicles"
                onClick={() => setMobileMenu(false)}
                className="flex min-h-[44px] items-center text-sm font-medium text-slate-700"
              >
                Vehicles
              </a>
              <button
                type="button"
                onClick={() => {
                  setMobileMenu(false);
                  setDrawerOpen(true);
                }}
                className="flex min-h-[44px] items-center text-left text-sm font-medium text-slate-700"
              >
                My Bookings ({bookings.length})
              </button>
              <button
                type="button"
                onClick={() => scrollTo('book-form')}
                className="mt-2 min-h-[46px] rounded-lg bg-[#0B344D] text-sm font-semibold text-white"
              >
                Book Now
              </button>
            </div>
          </div>
        )}
      </header>

      <main>
        {/* Bright Welcoming Hero + Easy Quick-Book Bar */}
        <section className="relative bg-[#0B344D]">
          <div className="relative min-h-[440px] w-full sm:min-h-[480px]">
            <img
              src={HERO_MEDIA.imageUrl}
              alt={HERO_MEDIA.imageAlt}
              className="absolute inset-0 h-full w-full object-cover object-center"
            />
            <div
              className="absolute inset-0 bg-gradient-to-b from-[#072233]/75 via-[#072233]/55 to-[#072233]/85"
              aria-hidden="true"
            />

            <div className="relative mx-auto flex min-h-[460px] max-w-5xl flex-col items-center justify-center px-5 pb-24 pt-12 text-center sm:min-h-[520px] sm:pb-28 sm:pt-14">
              <BrandLogoHero />
              <h1 className="mt-4 font-display text-3xl font-bold leading-tight tracking-tight text-white sm:text-5xl lg:text-6xl [text-wrap:balance]">
                Temple Tours, Adventure Trips & Safe Cab Booking
              </h1>
              <p className="mt-4 max-w-2xl text-base text-slate-100 sm:text-lg">
                Travel peacefully to temples across India, explore hill stations and adventure
                drives, or book reliable outstation, airport, corporate, and family rides.
              </p>
            </div>
          </div>

          {/* Floating Simple Quick-Book Box */}
          <div className="relative z-10 mx-auto -mt-20 max-w-6xl px-5 sm:px-8">
            <form
              onSubmit={handleQuickFind}
              className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xl sm:p-6"
            >
              <div className="mb-4 flex flex-wrap gap-2">
                {[
                  { id: 'pilgrimage' as TripType, label: 'Temple Tour' },
                  { id: 'adventure' as TripType, label: 'Adventure Trip' },
                  { id: 'group' as TripType, label: 'Group Trip' },
                  { id: 'outstation-round' as TripType, label: 'Outstation' },
                  { id: 'airport' as TripType, label: 'Airport / City' },
                ].map((tab) => {
                  const active = tripType === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setTripType(tab.id)}
                      className={`min-h-[38px] rounded-lg px-4 py-1.5 text-sm font-semibold transition-colors ${
                        active
                          ? 'bg-[#0B344D] text-white'
                          : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                      }`}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>

              <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
                <div>
                  <label className="block text-xs font-semibold text-slate-600">From</label>
                  <input
                    type="text"
                    list="city-options"
                    value={pickupCity}
                    onChange={(e) => setPickupCity(e.target.value)}
                    placeholder="Pickup city"
                    className="mt-1 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#0B344D] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-600">
                    To / Destination
                  </label>
                  <input
                    type="text"
                    list="city-options"
                    value={destination}
                    onChange={(e) => setDestination(e.target.value)}
                    placeholder={
                      tripType === 'group'
                        ? 'e.g. Family yatra, wedding'
                        : tripType === 'adventure'
                          ? 'e.g. Munnar, Ladakh'
                          : 'e.g. Tirupati, Kashi'
                    }
                    className="mt-1 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#0B344D] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-600">Date</label>
                  <input
                    type="date"
                    min={todayIso}
                    value={travelDate}
                    onChange={(e) => setTravelDate(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#0B344D] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-600">People</label>
                  <input
                    type="number"
                    min={1}
                    max={200}
                    value={passengers}
                    onChange={(e) => setPassengers(Math.max(1, Number(e.target.value) || 1))}
                    className="mt-1 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#0B344D] focus:outline-none"
                  />
                </div>
                <div className="flex items-end">
                  <button
                    type="submit"
                    className="inline-flex min-h-[42px] w-full items-center justify-center gap-2 rounded-lg bg-[#C98A12] px-5 py-2.5 text-sm font-bold text-white transition-colors hover:bg-[#A8710B]"
                  >
                    <span>Continue</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </form>
          </div>
        </section>

        {/* Simple 4 Trust Highlights */}
        <section className="mx-auto max-w-7xl px-5 pb-6 pt-14 sm:px-8">
          <div className="grid grid-cols-2 gap-6 lg:grid-cols-4">
            {[
              {
                icon: ShieldCheck,
                title: 'Safe & Clean Cars',
                sub: 'AC vehicles inspected before every trip',
              },
              {
                icon: Users,
                title: 'Experienced Drivers',
                sub: 'Skilled on highways & hill roads',
              },
              {
                icon: MapPin,
                title: 'All India Temples',
                sub: 'South, North, West & East tours',
              },
              {
                icon: Mountain,
                title: 'Adventure Road Trips',
                sub: 'Hills, valleys, waterfalls & beaches',
              },
            ].map((item) => (
              <div key={item.title} className="flex items-start gap-3">
                <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#EEF5F9] text-[#0B344D]">
                  <item.icon className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-sm font-bold text-slate-900">{item.title}</p>
                  <p className="mt-0.5 text-xs text-slate-600">{item.sub}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Temple Pilgrimage Packages Grid (NO prices) */}
        <section id="packages" className="scroll-mt-20 py-14 sm:py-20">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <h2 className="font-display text-3xl font-bold text-slate-900 sm:text-4xl">
                  All-India Temple Packages
                </h2>
                <p className="mt-2 text-base text-slate-600">
                  Tap any temple package to see the full day plan and request a booking.
                </p>
              </div>

              <div className="flex flex-wrap gap-1.5 rounded-xl bg-slate-200/70 p-1">
                {REGION_TABS.map((tab) => {
                  const active = region === tab;
                  return (
                    <button
                      key={tab}
                      type="button"
                      onClick={() => setRegion(tab)}
                      className={`min-h-[38px] rounded-lg px-3.5 py-1.5 text-xs font-semibold whitespace-nowrap transition-colors ${
                        active
                          ? 'bg-white text-[#0B344D] shadow-xs'
                          : 'text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      {tab}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {visiblePackages.map((pkg) => (
                <article
                  key={pkg.id}
                  className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white transition-shadow hover:shadow-lg"
                >
                  <div className="aspect-[4/3] w-full overflow-hidden bg-slate-200">
                    <img
                      src={pkg.imageUrl}
                      alt={pkg.imageAlt}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="flex flex-1 flex-col p-5">
                    <p className="text-xs font-medium text-slate-500">
                      {pkg.region} · {pkg.duration} · {pkg.temples.length} Temples
                    </p>
                    <h3 className="mt-1.5 font-display text-xl font-bold text-slate-900">
                      {pkg.title}
                    </h3>
                    <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-600">
                      {pkg.summary}
                    </p>

                    <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4">
                      <span className="text-xs font-medium text-slate-500">
                        {pkg.states}
                      </span>
                      <button
                        type="button"
                        onClick={() => setActivePkg({ pkg, category: 'pilgrimage' })}
                        className="inline-flex min-h-[42px] items-center gap-1.5 rounded-lg bg-[#0B344D] px-4 py-2 text-sm font-semibold text-white hover:bg-[#104666]"
                      >
                        <span>View & Book</span>
                        <ArrowRight className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>

            {/* Extra temple routes quick list (NO prices) */}
            <div className="mt-12 rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
              <h3 className="font-display text-xl font-bold text-slate-900">
                More Temple Routes Across India
              </h3>
              <p className="mt-1 text-sm text-slate-600">
                Tap any temple route below to request a custom trip.
              </p>
              <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                {EXTRA_TEMPLE_ROUTES.map((route) => (
                  <button
                    key={route.id}
                    type="button"
                    onClick={() =>
                      handleBookExtraRoute(route.name, route.recommendedVehicleId, 'pilgrimage')
                    }
                    className="flex flex-col rounded-xl border border-slate-200 bg-slate-50 p-4 text-left transition-colors hover:border-[#0B344D] hover:bg-[#EEF5F9]"
                  >
                    <span className="text-sm font-bold text-slate-900">{route.name}</span>
                    <span className="mt-1 text-xs text-slate-600">
                      {route.states} · {route.duration}
                    </span>
                    <span className="mt-2 text-xs font-bold text-[#0B344D]">
                      Request Quote →
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* NEW: Adventure Trips Section (NO prices) */}
        <section
          id="adventure"
          className="scroll-mt-20 border-t border-slate-200 bg-[#F1F5F9] py-14 sm:py-20"
        >
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold tracking-wide text-[#A8710B]">
                Hill Stations · Valleys · Waterfalls · Coastal Drives
              </p>
              <h2 className="mt-1.5 font-display text-3xl font-bold text-slate-900 sm:text-4xl">
                Adventure Trips
              </h2>
              <p className="mt-2 text-base text-slate-600">
                Safe, comfortable road trips with skilled ghat-road drivers for friends, couples,
                and families who love nature and scenic drives.
              </p>
            </div>

            <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {ADVENTURE_PACKAGES.map((trip) => (
                <article
                  key={trip.id}
                  className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white transition-shadow hover:shadow-lg"
                >
                  <div className="aspect-[4/3] w-full overflow-hidden bg-slate-200">
                    <img
                      src={trip.imageUrl}
                      alt={trip.imageAlt}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="flex flex-1 flex-col p-5">
                    <p className="text-xs font-medium text-slate-500">
                      {trip.states} · {trip.duration}
                    </p>
                    <h3 className="mt-1.5 font-display text-lg font-bold leading-snug text-slate-900">
                      {trip.title}
                    </h3>
                    <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-600">
                      {trip.summary}
                    </p>
                    <button
                      type="button"
                      onClick={() => setActivePkg({ pkg: trip, category: 'adventure' })}
                      className="mt-5 inline-flex min-h-[42px] w-full items-center justify-center gap-1.5 rounded-lg bg-[#0B344D] px-4 py-2 text-sm font-semibold text-white hover:bg-[#104666]"
                    >
                      <span>View & Book</span>
                      <ArrowRight className="h-4 w-4" />
                    </button>
                  </div>
                </article>
              ))}
            </div>

            {/* Extra Adventure Destinations */}
            <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {EXTRA_ADVENTURE_ROUTES.map((route) => (
                <button
                  key={route.id}
                  type="button"
                  onClick={() =>
                    handleBookExtraRoute(route.name, route.recommendedVehicleId, 'adventure')
                  }
                  className="flex flex-col rounded-xl border border-slate-200 bg-white p-4 text-left transition-colors hover:border-[#0B344D] hover:bg-[#EEF5F9]"
                >
                  <span className="text-sm font-bold text-slate-900">{route.name}</span>
                  <span className="mt-1 text-xs text-slate-600">
                    {route.states} · {route.duration}
                  </span>
                  <span className="mt-2 text-xs font-bold text-[#0B344D]">
                    Request Quote →
                  </span>
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* Group Trips Section (NO prices) */}
        <section
          id="group-trips"
          className="scroll-mt-20 border-t border-slate-200 bg-white py-14 sm:py-20"
        >
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <div className="max-w-2xl">
                <p className="text-xs font-semibold tracking-wide text-[#A8710B]">
                  Families · Corporate Teams · Colleges · Weddings
                </p>
                <h2 className="mt-1.5 font-display text-3xl font-bold text-slate-900 sm:text-4xl">
                  Group Trips
                </h2>
                <p className="mt-2 text-base text-slate-600">
                  Keep everyone travelling together smoothly in spacious Tempo Travellers, Mini
                  Buses, and AC Luxury Coaches with coordinated multi-vehicle support.
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  setTripType('group');
                  setVehicleId('coach');
                  setPassengers(25);
                  setDestination('Custom Group Trip');
                  setSubmitted(null);
                  scrollTo('book-form');
                }}
                className="inline-flex min-h-[44px] shrink-0 items-center justify-center gap-2 rounded-lg border border-[#0B344D] px-5 py-2.5 text-sm font-semibold text-[#0B344D] hover:bg-[#EEF5F9]"
              >
                <span>Plan Custom Group</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {GROUP_PACKAGES.map((trip) => (
                <article
                  key={trip.id}
                  className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-[#F8FAFC] transition-shadow hover:shadow-lg"
                >
                  <div className="aspect-[4/3] w-full overflow-hidden bg-slate-200">
                    <img
                      src={trip.imageUrl}
                      alt={trip.imageAlt}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="flex flex-1 flex-col p-5">
                    <p className="text-xs font-medium text-slate-500">
                      {trip.states} · {trip.duration}
                    </p>
                    <h3 className="mt-1.5 font-display text-lg font-bold leading-snug text-slate-900">
                      {trip.title}
                    </h3>
                    <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-600">
                      {trip.summary}
                    </p>
                    <button
                      type="button"
                      onClick={() => setActivePkg({ pkg: trip, category: 'group' })}
                      className="mt-5 inline-flex min-h-[42px] w-full items-center justify-center gap-1.5 rounded-lg bg-[#0B344D] px-4 py-2 text-sm font-semibold text-white hover:bg-[#104666]"
                    >
                      <span>View & Book</span>
                      <ArrowRight className="h-4 w-4" />
                    </button>
                  </div>
                </article>
              ))}
            </div>

            {/* Quick Group Needs Strip */}
            <div className="mt-10 rounded-2xl border border-slate-200 bg-[#EEF5F9] p-6 sm:flex sm:items-center sm:justify-between sm:gap-6">
              <div>
                <h3 className="font-display text-lg font-bold text-[#0B344D]">
                  Need multiple cars, Tempo Travellers, or 45-seater buses together?
                </h3>
                <p className="mt-1 text-sm text-slate-700">
                  We organize complete convoys for joint family pilgrimages, weddings, school tours,
                  and office offsites across India.
                </p>
              </div>
              <button
                type="button"
                onClick={() =>
                  handleBookExtraRoute('Custom Multi-Vehicle Group Convoy', 'coach', 'group')
                }
                className="mt-4 inline-flex min-h-[44px] shrink-0 items-center justify-center gap-2 rounded-lg bg-[#C98A12] px-5 py-2.5 text-sm font-bold text-white hover:bg-[#A8710B] sm:mt-0"
              >
                <span>Request Group Quote</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </section>

        {/* Simple Vehicles Showcase (NO prices) */}
        <section
          id="vehicles"
          className="scroll-mt-20 border-y border-slate-200 bg-[#F8FAFC] py-14 sm:py-20"
        >
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <div className="max-w-2xl">
              <h2 className="font-display text-3xl font-bold text-slate-900 sm:text-4xl">
                Our Vehicles
              </h2>
              <p className="mt-2 text-base text-slate-600">
                Well-maintained, sanitized AC vehicles for every family and group size.
              </p>
            </div>

            <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {FLEET_VEHICLES.map((v) => (
                <article
                  key={v.id}
                  className="flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-slate-50"
                >
                  <div className="aspect-[4/3] w-full overflow-hidden bg-slate-200">
                    <img
                      src={v.imageUrl}
                      alt={v.imageAlt}
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div className="flex flex-1 flex-col p-5">
                    <p className="text-xs font-medium text-slate-500">
                      {v.seating} · {v.luggage}
                    </p>
                    <h3 className="mt-1 font-display text-xl font-bold text-slate-900">
                      {v.name}
                    </h3>
                    <p className="mt-1 text-xs text-slate-600">{v.models}</p>
                    <p className="mt-3 flex-1 text-sm text-slate-700">{v.idealFor}</p>

                    <button
                      type="button"
                      onClick={() => handleBookCar(v.id)}
                      className="mt-5 min-h-[42px] w-full rounded-lg bg-[#0B344D] text-sm font-semibold text-white hover:bg-[#104666]"
                    >
                      Book This Vehicle
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Simple Direct Booking Form (NO prices) */}
        <section id="book-form" className="scroll-mt-20 py-14 sm:py-20">
          <div className="mx-auto max-w-4xl px-5 sm:px-8">
            <div className="text-center">
              <h2 className="font-display text-3xl font-bold text-slate-900 sm:text-4xl">
                Book a Trip or Request a Quote
              </h2>
              <p className="mt-2 text-base text-slate-600">
                Fill in these simple details and our team will contact you with the best plan.
              </p>
            </div>

            <div className="mt-8 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-9">
              {submitted ? (
                <div className="space-y-6 text-center">
                  <CheckCircle2 className="mx-auto h-12 w-12 text-emerald-600" />
                  <div>
                    <h3 className="font-display text-2xl font-bold text-slate-900">
                      {emailResult?.sent
                        ? `Request sent, ${submitted.fullName}!`
                        : `Thank you, ${submitted.fullName}!`}
                    </h3>
                    <p className="mt-2 text-sm text-slate-600">
                      {emailResult?.sent ? (
                        <>
                          Your trip request (<strong>{submitted.referenceId}</strong>) was sent
                          directly to <strong>{BRAND_CONTACT.email}</strong>.
                        </>
                      ) : (
                        <>
                          Your trip request (<strong>{submitted.referenceId}</strong>) is saved. Tap{' '}
                          <strong>Open in Gmail</strong> below to send your details to{' '}
                          <strong>{BRAND_CONTACT.email}</strong>.
                        </>
                      )}
                    </p>
                  </div>

                  <div className="mx-auto max-w-md rounded-xl bg-slate-50 p-4 text-left text-sm text-slate-700">
                    <p>
                      <strong>Route:</strong> {submitted.pickupCity} → {submitted.destination}
                    </p>
                    <p className="mt-1">
                      <strong>Date:</strong> {submitted.travelDate} · {submitted.passengers} People
                    </p>
                    <p className="mt-1">
                      <strong>Mobile:</strong> {submitted.phone}
                    </p>
                  </div>

                  <div className="flex flex-wrap justify-center gap-3">
                    <a
                      href={buildGmailWebHref(submitted)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[46px] items-center gap-2 rounded-lg bg-[#0B344D] px-6 py-2.5 text-sm font-semibold text-white hover:bg-[#104666]"
                    >
                      <Mail className="h-4 w-4" />
                      <span>
                        {emailResult?.sent ? 'Send Copy via Gmail' : 'Open in Gmail'}
                      </span>
                    </a>
                    <a
                      href={buildMailtoHref(submitted)}
                      className="inline-flex min-h-[46px] items-center gap-2 rounded-lg border border-slate-300 px-5 py-2.5 text-sm font-semibold text-slate-800 hover:bg-slate-50"
                    >
                      <Mail className="h-4 w-4" />
                      <span>Mail App</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => window.print()}
                      className="inline-flex min-h-[46px] items-center gap-2 rounded-lg border border-slate-300 px-5 py-2.5 text-sm font-semibold text-slate-800 hover:bg-slate-50"
                    >
                      <Printer className="h-4 w-4" />
                      <span>Print</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setSubmitted(null);
                        setEmailResult(null);
                      }}
                      className="min-h-[46px] px-4 text-sm font-medium text-slate-600 hover:text-slate-900"
                    >
                      Book Another Trip
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleCustomSubmit} className="space-y-5">
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label className="block text-sm font-semibold text-slate-700">
                        Your Name *
                      </label>
                      <input
                        type="text"
                        value={customerName}
                        onChange={(e) => setCustomerName(e.target.value)}
                        placeholder="Enter full name"
                        className="mt-1.5 w-full rounded-lg border border-slate-300 px-4 py-3 text-sm focus:border-[#0B344D] focus:outline-none focus:ring-2 focus:ring-[#0B344D]/15"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-slate-700">
                        Mobile Number *
                      </label>
                      <input
                        type="tel"
                        value={customerPhone}
                        onChange={(e) => setCustomerPhone(e.target.value)}
                        placeholder="10-digit mobile number"
                        className="mt-1.5 w-full rounded-lg border border-slate-300 px-4 py-3 text-sm focus:border-[#0B344D] focus:outline-none focus:ring-2 focus:ring-[#0B344D]/15"
                      />
                    </div>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label className="block text-sm font-semibold text-slate-700">
                        Pickup City / Airport *
                      </label>
                      <input
                        type="text"
                        list="city-options"
                        value={pickupCity}
                        onChange={(e) => setPickupCity(e.target.value)}
                        placeholder="Where should we pick you up?"
                        className="mt-1.5 w-full rounded-lg border border-slate-300 px-4 py-3 text-sm focus:border-[#0B344D] focus:outline-none focus:ring-2 focus:ring-[#0B344D]/15"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-slate-700">
                        Destination / Temple / Hill Station *
                      </label>
                      <input
                        type="text"
                        list="city-options"
                        value={destination}
                        onChange={(e) => setDestination(e.target.value)}
                        placeholder="Where do you want to go?"
                        className="mt-1.5 w-full rounded-lg border border-slate-300 px-4 py-3 text-sm focus:border-[#0B344D] focus:outline-none focus:ring-2 focus:ring-[#0B344D]/15"
                      />
                    </div>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-3">
                    <div>
                      <label className="block text-sm font-semibold text-slate-700">
                        Travel Date *
                      </label>
                      <input
                        type="date"
                        min={todayIso}
                        value={travelDate}
                        onChange={(e) => setTravelDate(e.target.value)}
                        className="mt-1.5 w-full rounded-lg border border-slate-300 px-4 py-3 text-sm focus:border-[#0B344D] focus:outline-none focus:ring-2 focus:ring-[#0B344D]/15"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-slate-700">
                        Car / Bus
                      </label>
                      <select
                        value={vehicleId}
                        onChange={(e) => setVehicleId(e.target.value as VehicleId)}
                        className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-sm focus:border-[#0B344D] focus:outline-none"
                      >
                        {FLEET_VEHICLES.map((v) => (
                          <option key={v.id} value={v.id}>
                            {v.name} ({v.seating})
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-slate-700">
                        Email (optional)
                      </label>
                      <input
                        type="email"
                        value={customerEmail}
                        onChange={(e) => setCustomerEmail(e.target.value)}
                        placeholder="you@example.com"
                        className="mt-1.5 w-full rounded-lg border border-slate-300 px-4 py-3 text-sm focus:border-[#0B344D] focus:outline-none"
                      />
                    </div>
                  </div>

                  {formError && <p className="text-sm font-medium text-red-600">{formError}</p>}

                  <button
                    type="submit"
                    disabled={sending}
                    className="inline-flex min-h-[50px] w-full items-center justify-center rounded-lg bg-[#C98A12] px-6 py-3 text-base font-bold text-white transition-colors hover:bg-[#A8710B] disabled:opacity-60"
                  >
                    {sending ? 'Sending Request...' : 'Send Booking Request'}
                  </button>

                  <p className="text-center text-xs text-slate-500">
                    No payment required now. Need help? Email{' '}
                    <a
                      href={`mailto:${BRAND_CONTACT.email}`}
                      className="font-semibold text-[#0B344D] underline"
                    >
                      {BRAND_CONTACT.email}
                    </a>
                  </p>
                </form>
              )}
            </div>
          </div>
        </section>
      </main>

      {/* Clean Simple Footer with Real Uploaded Logo */}
      <footer className="bg-[#072233] py-14 text-slate-200">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="flex flex-col gap-10 md:flex-row md:items-start md:justify-between">
            <div className="max-w-sm space-y-4">
              <BrandLogoFull />
              <p className="text-sm leading-relaxed text-slate-300">
                Trusted all-India temple pilgrimage tours, adventure road trips, outstation rides,
                local city trips, corporate travel, family tours, and airport transfers.
              </p>
              <a
                href={`mailto:${BRAND_CONTACT.email}`}
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#E6B44C] hover:underline"
              >
                <Mail className="h-4 w-4" />
                <span>{BRAND_CONTACT.email}</span>
              </a>
            </div>

            <div className="grid grid-cols-2 gap-12 text-sm">
              <div>
                <p className="font-bold text-white">Quick Links</p>
                <ul className="mt-3 space-y-2.5 text-slate-300">
                  <li>
                    <a href="#packages" className="hover:text-white">
                      Temple Trips
                    </a>
                  </li>
                  <li>
                    <a href="#adventure" className="hover:text-white">
                      Adventure Trips
                    </a>
                  </li>
                  <li>
                    <a href="#group-trips" className="hover:text-white">
                      Group Trips
                    </a>
                  </li>
                  <li>
                    <a href="#vehicles" className="hover:text-white">
                      Vehicles
                    </a>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={() => setDrawerOpen(true)}
                      className="hover:text-white"
                    >
                      My Bookings
                    </button>
                  </li>
                </ul>
              </div>
              <div>
                <p className="font-bold text-white">Top Services</p>
                <ul className="mt-3 space-y-2.5 text-slate-300">
                  <li>All-India Pilgrimages</li>
                  <li>Adventure Road Trips</li>
                  <li>Outstation & Airport</li>
                  <li>Corporate & Family Tours</li>
                </ul>
              </div>
            </div>
          </div>

          <div className="mt-10 border-t border-white/10 pt-6 text-center text-xs text-slate-400 sm:text-left">
            © {new Date().getFullYear()} Shanmugam Travels and Tourism. All rights reserved.
          </div>
        </div>
      </footer>

      <EasyBookingModal
        pkg={activePkg?.pkg ?? null}
        category={activePkg?.category ?? 'pilgrimage'}
        onClose={() => setActivePkg(null)}
        onBooked={handleSaveBooking}
      />

      <MyBookingsDrawer
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        bookings={bookings}
        onDelete={handleDeleteBooking}
      />
    </div>
  );
}
