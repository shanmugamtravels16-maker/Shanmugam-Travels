import { DEFAULT_PILGRIMAGE_PACKAGES } from '../data/packagesData';
import type { BookingStatus, PilgrimagePackage, PortalBooking } from '../types/portal';

const PACKAGES_KEY = 'shanmugam_portal_packages_v1';
const BOOKINGS_KEY = 'shanmugam_portal_bookings_v1';
const LEGACY_BOOKINGS_KEY = 'shanmugam_travels_inquiries_v1';

export const createBookingRef = () => {
  const num = Math.floor(100000 + Math.random() * 900000);
  return `ST-${num}`;
};

export const loadPortalPackages = (): PilgrimagePackage[] => {
  if (typeof window === 'undefined') return DEFAULT_PILGRIMAGE_PACKAGES;
  try {
    const raw = window.localStorage.getItem(PACKAGES_KEY);
    if (!raw) return DEFAULT_PILGRIMAGE_PACKAGES;
    const custom = JSON.parse(raw) as PilgrimagePackage[];
    if (!Array.isArray(custom)) return DEFAULT_PILGRIMAGE_PACKAGES;
    return custom;
  } catch {
    return DEFAULT_PILGRIMAGE_PACKAGES;
  }
};

export const savePortalPackages = (packages: PilgrimagePackage[]): void => {
  try {
    window.localStorage.setItem(PACKAGES_KEY, JSON.stringify(packages));
  } catch {
    // Ignore storage quota errors
  }
};

export const loadPortalBookings = (): PortalBooking[] => {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(BOOKINGS_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as PortalBooking[];
      if (Array.isArray(parsed)) return parsed;
    }

    // Migrate any earlier custom form inquiries cleanly so user history is preserved
    const legacyRaw = window.localStorage.getItem(LEGACY_BOOKINGS_KEY);
    if (legacyRaw) {
      const legacy = JSON.parse(legacyRaw) as Array<Record<string, unknown>>;
      if (Array.isArray(legacy) && legacy.length > 0) {
        return legacy.map((item) => ({
          referenceId: String(item.referenceId ?? createBookingRef()),
          createdAt: String(item.createdAt ?? ''),
          status: 'Pending Review' as BookingStatus,
          source: 'custom' as const,
          tripType: (item.tripType as PortalBooking['tripType']) ?? 'pilgrimage',
          vehicleId: (item.vehicleId as PortalBooking['vehicleId']) ?? 'suv',
          pickupCity: String(item.pickupCity ?? ''),
          destination: String(item.destination ?? ''),
          travelDate: String(item.travelDate ?? ''),
          pickupTime: String(item.pickupTime ?? '05:30'),
          returnDate: String(item.returnDate ?? ''),
          adults: Number(item.passengers ?? 4),
          seniors: 0,
          children: 0,
          passengers: Number(item.passengers ?? 4),
          fullName: String(item.fullName ?? ''),
          phone: String(item.phone ?? ''),
          whatsappSame: Boolean(item.whatsappSame ?? true),
          email: String(item.email ?? ''),
          driverLanguage: (item.driverLanguage as PortalBooking['driverLanguage']) ?? 'Any',
          seniorComfort: Boolean(item.seniorComfort ?? false),
          needHotelAssist: Boolean(item.needHotelAssist ?? false),
          totalAmountInr:
            typeof item.estimatedTotalInr === 'number' ? item.estimatedTotalInr : null,
          specialNotes: String(item.specialNotes ?? ''),
        }));
      }
    }
    return [];
  } catch {
    return [];
  }
};

export const savePortalBookings = (bookings: PortalBooking[]): void => {
  try {
    window.localStorage.setItem(BOOKINGS_KEY, JSON.stringify(bookings));
  } catch {
    // Ignore storage quota errors
  }
};

export const clearLegacyPublicBookings = (): void => {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.removeItem(BOOKINGS_KEY);
    window.localStorage.removeItem(LEGACY_BOOKINGS_KEY);
  } catch {
    // Ignore storage errors
  }
};

export const formatInr = (value: number) =>
  new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(value);
