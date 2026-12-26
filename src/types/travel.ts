export type TempleRegion = 'All' | 'South India' | 'North India' | 'West India' | 'East India';

export interface PilgrimageCircuit {
  id: string;
  title: string;
  region: Exclude<TempleRegion, 'All'>;
  states: string;
  duration: string;
  days: number;
  distanceKm: number;
  startingFareInr: number;
  recommendedVehicleId: VehicleId;
  bestSeason: string;
  imageUrl: string;
  imageAlt: string;
  summary: string;
  temples: string[];
  highlights: string[];
}

export interface ExtraTempleRoute {
  id: string;
  name: string;
  region: Exclude<TempleRegion, 'All'>;
  states: string;
  duration: string;
  startingFareInr: number;
  recommendedVehicleId: VehicleId;
}

export type VehicleId = 'sedan' | 'suv' | 'tempo' | 'coach';

export interface FleetVehicle {
  id: VehicleId;
  name: string;
  models: string;
  seating: string;
  luggage: string;
  ratePerKmInr: number;
  driverAllowancePerDayInr: number;
  local8Hr80KmInr: number;
  airportDropInr: number;
  imageUrl: string;
  imageAlt: string;
  idealFor: string;
  features: string[];
}

export interface ServiceItem {
  index: string;
  title: string;
  description: string;
  outcome: string;
}

export interface ProcessStep {
  step: string;
  title: string;
  detail: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface TestimonialItem {
  id: string;
  quote: string;
  name: string;
  location: string;
  journey: string;
}

export type TripType =
  | 'pilgrimage'
  | 'adventure'
  | 'party'
  | 'group'
  | 'outstation-round'
  | 'outstation-oneway'
  | 'local-hourly'
  | 'airport';

export type DriverLanguage = 'Any' | 'Tamil' | 'English' | 'Hindi' | 'Telugu' | 'Kannada';

export interface BookingInquiry {
  referenceId: string;
  createdAt: string;
  fullName: string;
  phone: string;
  whatsappSame: boolean;
  email: string;
  tripType: TripType;
  vehicleId: VehicleId;
  pickupCity: string;
  destination: string;
  travelDate: string;
  pickupTime: string;
  returnDate: string;
  passengers: number;
  driverLanguage: DriverLanguage;
  needHotelAssist: boolean;
  seniorComfort: boolean;
  estimatedTotalInr: number | null;
  specialNotes: string;
}
