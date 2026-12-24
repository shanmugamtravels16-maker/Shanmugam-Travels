import type { DriverLanguage, TempleRegion, TripType, VehicleId } from './travel';

export type PackageTierId = 'standard' | 'comfort' | 'deluxe';

export type BookingStatus =
  | 'Pending Review'
  | 'Confirmed'
  | 'Vehicle Assigned'
  | 'Completed'
  | 'Cancelled';

export interface PackageItineraryDay {
  day: number;
  title: string;
  description: string;
}

export interface PackageTierOption {
  id: PackageTierId;
  name: string;
  summary: string;
  perPersonAddonInr: number;
  includes: string[];
}

export interface PilgrimagePackage {
  id: string;
  code: string;
  title: string;
  region: Exclude<TempleRegion, 'All'>;
  states: string;
  duration: string;
  days: number;
  nights: number;
  distanceKm: number;
  pricePerPersonInr: number;
  vehicleBaseFareInr: number;
  recommendedVehicleId: VehicleId;
  bestSeason: string;
  nextDepartures: string[];
  imageUrl: string;
  imageAlt: string;
  summary: string;
  temples: string[];
  itinerary: PackageItineraryDay[];
  inclusions: string[];
  exclusions: string[];
  active: boolean;
  isCustom?: boolean;
}

export interface PortalAddon {
  id: string;
  label: string;
  description: string;
  priceInr: number;
  perPerson: boolean;
}

export interface PortalBooking {
  referenceId: string;
  createdAt: string;
  status: BookingStatus;
  source: 'package' | 'custom';
  packageId?: string;
  packageTitle?: string;
  tierId?: PackageTierId;
  tierName?: string;
  addonLabels?: string[];
  tripType: TripType;
  vehicleId: VehicleId;
  pickupCity: string;
  destination: string;
  travelDate: string;
  pickupTime: string;
  returnDate: string;
  adults: number;
  seniors: number;
  children: number;
  passengers: number;
  fullName: string;
  phone: string;
  whatsappSame: boolean;
  email: string;
  driverLanguage: DriverLanguage;
  seniorComfort: boolean;
  needHotelAssist: boolean;
  totalAmountInr: number | null;
  specialNotes: string;
  assignedDriverNote?: string;
}
