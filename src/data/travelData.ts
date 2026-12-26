import type {
  ExtraTempleRoute,
  FaqItem,
  FleetVehicle,
  PilgrimageCircuit,
  ProcessStep,
  ServiceItem,
  TestimonialItem,
  TripType,
} from '../types/travel';

export const BRAND_CONTACT = {
  name: 'Shanmugam Travels and Tourism',
  shortName: 'Shanmugam Travels',
  email: 'shanmugamtravels16@gmail.com',
  phoneDisplay: '+91 86181 02630',
  phoneHref: 'tel:+918618102630',
  whatsappNumber: '918618102630',
  whatsappDefaultHref: 'https://wa.me/918618102630?text=' + encodeURIComponent('Hello Shanmugam Travels and Tourism, I would like to inquire about a trip.'),
  logoUrl: '/assets/aistudio/WhatsApp_Image_2025-11-27_at_17.46.47_ce1f0141_2c89769c.jpg',
  transparentLogoUrl: '/assets/shanmugam_logo_transparent.png',
  hours: '24 × 7 Dispatch & Pilgrimage Desk',
  coverage: 'All 28 States & 8 Union Territories',
};

export const HERO_MEDIA = {
  imageUrl: '/src/assets/images/hero_temple_journey_1797931383916.jpg',
  imageAlt:
    'Grand South Indian temple gopuram rising above palm trees at golden sunrise along a smooth approach road',
};

export const PROOF_HIGHLIGHTS = [
  {
    title: 'All-India Temple Permits',
    detail: 'Seamless interstate travel across all 28 states',
  },
  {
    title: '24 × 7 Dispatch Desk',
    detail: 'Punctual airport, railway, and dawn darshan pickups',
  },
  {
    title: 'Experienced Chauffeurs',
    detail: 'Highway, ghat-road, and senior-friendly specialists',
  },
  {
    title: 'Direct WhatsApp & Call Quotes',
    detail: 'Custom trip plans shared directly before your journey',
  },
];

export const PILGRIMAGE_CIRCUITS: PilgrimageCircuit[] = [
  {
    id: 'south-divine-trilogy',
    title: 'Madurai, Rameswaram & Kanyakumari',
    region: 'South India',
    states: 'Tamil Nadu',
    duration: '4 Days / 3 Nights',
    days: 4,
    distanceKm: 1150,
    startingFareInr: 16800,
    recommendedVehicleId: 'suv',
    bestSeason: 'October to March',
    imageUrl: '/src/assets/images/pilgrimage_south_temples_1797931384751.jpg',
    imageAlt: 'Warm sunlit carved granite pillared corridor inside a historic South Indian temple',
    summary:
      'A serene coastal and temple corridor journey linking the sacred halls of Madurai Meenakshi, the island shrine of Ramanathaswamy, and the southern confluence at Kanyakumari.',
    temples: [
      'Meenakshi Amman Temple, Madurai',
      'Ramanathaswamy Temple & Dhanushkodi, Rameswaram',
      'Thiruchendur Murugan Temple',
      'Kanyakumari Amman Temple & Vivekananda Rock',
      'Suchindram Thanumalayan Temple',
    ],
    highlights: [
      'Early morning 22 theertham bathing slot coordination',
      'Smooth highway route with clean vegetarian dining halts',
      'Patient pacing ideal for senior citizens and joint families',
    ],
  },
  {
    id: 'south-tirupati-srikalahasti',
    title: 'Tirupati, Srikalahasti & Kanipakam',
    region: 'South India',
    states: 'Andhra Pradesh · Tamil Nadu',
    duration: '2 Days / 1 Night',
    days: 2,
    distanceKm: 480,
    startingFareInr: 8200,
    recommendedVehicleId: 'sedan',
    bestSeason: 'Year-round',
    imageUrl: '/src/assets/images/pilgrimage_tirupati_1797931765143.jpg',
    imageAlt: 'Golden-roofed hill temple atop lush green forested Tirumala hills at morning daylight',
    summary:
      'Reliable round-trip transfers for Tirumala darshan slots, Padmavathi Ammavari shrine, Srikalahasti, and Kanipakam with zero rushing on hill climbs.',
    temples: [
      'Sri Venkateswara Swamy Temple, Tirumala',
      'Padmavathi Ammavari Temple, Tiruchanur',
      'Srikalahasteeswara Temple (Vayu Stalam)',
      'Sri Varasiddhi Vinayaka, Kanipakam',
    ],
    highlights: [
      'Experienced hill-road drivers familiar with Alipiri ghat rules',
      'Exact departure planning aligned to your TTD darshan ticket time',
      'Zero surge pricing during weekend or festival rushes',
    ],
  },
  {
    id: 'north-kashi-ayodhya',
    title: 'Varanasi, Ayodhya & Prayagraj',
    region: 'North India',
    states: 'Uttar Pradesh',
    duration: '5 Days / 4 Nights',
    days: 5,
    distanceKm: 980,
    startingFareInr: 18900,
    recommendedVehicleId: 'suv',
    bestSeason: 'October to March',
    imageUrl: '/src/assets/images/pilgrimage_north_varanasi_1797931383603.jpg',
    imageAlt: 'Ancient stone ghats and domed temples along the Ganges river in Varanasi at sunrise',
    summary:
      'Travel between India’s most timeless spiritual cities — from dawn Ganga aarti along the ghats of Kashi to Shri Ram Janmabhoomi in Ayodhya and Triveni Sangam in Prayagraj.',
    temples: [
      'Kashi Vishwanath Corridor, Varanasi',
      'Annapurna Devi & Kal Bhairav Temples',
      'Dashashwamedh Ghat & Sarnath',
      'Shri Ram Janmabhoomi & Hanuman Garhi, Ayodhya',
      'Triveni Sangam & Bade Hanuman Temple, Prayagraj',
    ],
    highlights: [
      'Dedicated pickup from Varanasi Airport or railway stations',
      'Drop-offs coordinated close to pedestrian darshan zones',
      'Bilingual chauffeurs fluent in Hindi and English (Tamil escort on request)',
    ],
  },
  {
    id: 'north-char-dham',
    title: 'Char Dham Yatra (Yamunotri to Badrinath)',
    region: 'North India',
    states: 'Uttarakhand',
    duration: '10 Days / 9 Nights',
    days: 10,
    distanceKm: 1850,
    startingFareInr: 44500,
    recommendedVehicleId: 'suv',
    bestSeason: 'May to June · September to October',
    imageUrl: '/src/assets/images/pilgrimage_char_dham_1797931766392.jpg',
    imageAlt: 'Classic stone Himalayan pilgrimage temple nestled in a green alpine valley with snow peaks behind',
    summary:
      'Seasoned mountain-route chauffeurs guide your family steadily through Haridwar, Rishikesh, Yamunotri, Gangotri, Kedarnath base, and Badrinath.',
    temples: [
      'Har Ki Pauri, Haridwar & Rishikesh',
      'Yamunotri & Gangotri Dham',
      'Guptkashi / Sonprayag (Kedarnath Base)',
      'Badrinath Dham & Mana Village',
      'Devprayag Confluence',
    ],
    highlights: [
      'Mountain-certified drivers strictly following daytime hill driving',
      'Luggage carriers for warm clothing and yatra essentials',
      'Direct coordination for Haridwar, Dehradun, or Delhi starts',
    ],
  },
  {
    id: 'west-somnath-dwarka',
    title: 'Somnath, Dwarka & Nageshwar Jyotirlinga',
    region: 'West India',
    states: 'Gujarat',
    duration: '4 Days / 3 Nights',
    days: 4,
    distanceKm: 1050,
    startingFareInr: 17500,
    recommendedVehicleId: 'suv',
    bestSeason: 'October to February',
    imageUrl: '/src/assets/images/pilgrimage_west_somnath_1797931384735.jpg',
    imageAlt: 'Illuminated carved golden sandstone coastal temple beside the calm Arabian Sea at dusk',
    summary:
      'A peaceful Arabian Sea pilgrimage connecting two revered Jyotirlingas and the sacred kingdom of Dwarkadhish across smooth coastal Gujarat highways.',
    temples: [
      'Somnath Jyotirlinga Temple, Veraval',
      'Bhalka Tirth & Triveni Sangam Ghat',
      'Dwarkadhish Temple, Dwarka',
      'Nageshwar Jyotirlinga & Bet Dwarka',
      'Rukmini Devi Temple',
    ],
    highlights: [
      'Evening light-and-sound darshan timing included at Somnath',
      'Direct pickup from Ahmedabad, Rajkot, or Vadodara',
      'Air-conditioned comfort suited for coastal daytime drives',
    ],
  },
  {
    id: 'west-shirdi-nashik',
    title: 'Shirdi, Trimbakeshwar & Shani Shingnapur',
    region: 'West India',
    states: 'Maharashtra',
    duration: '3 Days / 2 Nights',
    days: 3,
    distanceKm: 740,
    startingFareInr: 13800,
    recommendedVehicleId: 'sedan',
    bestSeason: 'Year-round',
    imageUrl: '/src/assets/images/pilgrimage_shirdi_nashik_1797931767044.jpg',
    imageAlt: 'Serene carved sandstone temple courtyard in Maharashtra at sunrise with glowing brass lamps',
    summary:
      'A calm Maharashtra pilgrimage circuit linking Sai Baba’s Samadhi Mandir at Shirdi, Trimbakeshwar Jyotirlinga, Panchavati in Nashik, and Shani Shingnapur.',
    temples: [
      'Sai Baba Samadhi Mandir & Dwarkamai, Shirdi',
      'Trimbakeshwar Jyotirlinga',
      'Panchavati & Kalaram Temple, Nashik',
      'Shani Shingnapur Temple',
      'Grishneshwar Jyotirlinga (optional extension)',
    ],
    highlights: [
      'Smooth expressway pickup from Mumbai, Pune, or Shirdi Airport',
      'Timed arrivals for Kakad Aarti or evening Shej Aarti',
      'Quiet overnight rest halts with verified family hotels',
    ],
  },
  {
    id: 'east-puri-konark',
    title: 'Jagannath Puri, Konark & Bhubaneswar',
    region: 'East India',
    states: 'Odisha',
    duration: '3 Days / 2 Nights',
    days: 3,
    distanceKm: 620,
    startingFareInr: 12900,
    recommendedVehicleId: 'suv',
    bestSeason: 'October to March',
    imageUrl: '/src/assets/images/pilgrimage_puri_konark_1797931765198.jpg',
    imageAlt: 'Monumental carved ochre sandstone wheels and tiered temple spire in Odisha sunlit against blue sky',
    summary:
      'Explore the sacred eastern Dham of Lord Jagannath, the architectural splendour of Konark Sun Temple, and the ancient Lingaraj shrine in Bhubaneswar.',
    temples: [
      'Shri Jagannath Temple, Puri',
      'Gundicha Temple & Puri Sea Beach',
      'Konark Sun Temple',
      'Lingaraj & Mukteshwar Temples, Bhubaneswar',
      'Chilika Lake Satapada (optional)',
    ],
    highlights: [
      'Early sunrise drive along the scenic Puri–Konark marine highway',
      'Pickup and drop from Bhubaneswar Airport or Puri Railway Station',
      'Flexible group itinerary for South Indian devotees travelling East',
    ],
  },
];

export const EXTRA_TEMPLE_ROUTES: ExtraTempleRoute[] = [
  {
    id: 'ext-mathura',
    name: 'Mathura, Vrindavan & Govardhan',
    region: 'North India',
    states: 'Uttar Pradesh',
    duration: '3 Days',
    startingFareInr: 0,
    recommendedVehicleId: 'suv',
  },
  {
    id: 'ext-bhimashankar',
    name: 'Bhimashankar, Ellora & Grishneshwar',
    region: 'West India',
    states: 'Maharashtra',
    duration: '3 Days',
    startingFareInr: 0,
    recommendedVehicleId: 'suv',
  },
  {
    id: 'ext-gaya',
    name: 'Kashi, Gaya & Bodhgaya',
    region: 'East India',
    states: 'Bihar · Uttar Pradesh',
    duration: '4 Days',
    startingFareInr: 0,
    recommendedVehicleId: 'suv',
  },
  {
    id: 'ext-srirangam',
    name: 'Srirangam, Samayapuram & Rockfort',
    region: 'South India',
    states: 'Tamil Nadu',
    duration: '2 Days',
    startingFareInr: 0,
    recommendedVehicleId: 'sedan',
  },
];

export const SERVICES: ServiceItem[] = [
  {
    index: '01',
    title: 'All-India Temple Pilgrimages',
    description:
      'End-to-end temple travel across South, North, West, and East India — covering Divya Desams, Jyotirlingas, Shakti Peeths, Navagraha circuits, Arupadaiveedu, and Char Dham.',
    outcome: 'Calm darshan schedules tailored around elders and family traditions.',
  },
  {
    index: '02',
    title: 'Adventure & Hill Station Trips',
    description:
      'Scenic road trips to Munnar, Ooty, Wayanad, Coorg, Valparai, Goa, Rishikesh, Ladakh, Spiti Valley, Darjeeling, and Meghalaya with ghat-road specialists.',
    outcome: 'Safe, comfortable mountain and coastal drives at your own pace.',
  },
  {
    index: '03',
    title: 'Group & Family Tours',
    description:
      'Tempo Travellers, Urbania vans, Mini Buses, and 25–45 seater AC coaches for joint family yatras, wedding guest convoys, and college educational tours.',
    outcome: 'Keep everyone travelling together smoothly in one coordinated plan.',
  },
  {
    index: '04',
    title: 'Outstation & Local City Rides',
    description:
      'One-way drops, round-trip highway journeys, daily commutes, family functions, and multi-stop city rides with punctual doorstep pickup.',
    outcome: 'Clean, air-conditioned vehicles inspected before every journey.',
  },
  {
    index: '05',
    title: 'Corporate Travel',
    description:
      'Dedicated executive sedans, SUVs, airport delegations, employee commute contracts, and multi-vehicle offsite or conference logistics.',
    outcome: 'Punctual reporting, courteous chauffeurs, and GST-ready invoices.',
  },
  {
    index: '06',
    title: '24 × 7 Airport & Station Transfers',
    description:
      'Round-the-clock airport and railway station pickups with flight-timing awareness, luggage assistance, and zero waiting stress.',
    outcome: 'Assured early-morning and late-night transfers every day of the year.',
  },
];

export const FLEET_VEHICLES: FleetVehicle[] = [
  {
    id: 'sedan',
    name: 'Comfort Sedan',
    models: 'Dzire · Etios · Aura',
    seating: '4 Passengers',
    luggage: '3 Medium Bags',
    ratePerKmInr: 13,
    driverAllowancePerDayInr: 400,
    local8Hr80KmInr: 2200,
    airportDropInr: 1200,
    imageUrl: '/src/assets/images/fleet_comfort_sedan_1797931764727.jpg',
    imageAlt: 'Spotless white modern compact sedan parked cleanly in a palm-lined driveway',
    idealFor: 'Couples, small families, daily commutes, and airport transfers',
    features: ['Dual-zone AC', 'Clean seat covers', 'Bottled water', 'GPS tracked'],
  },
  {
    id: 'suv',
    name: 'Executive SUV',
    models: 'Innova Crysta · Hycross · Ertiga',
    seating: '6–7 Passengers',
    luggage: '5 Large Bags',
    ratePerKmInr: 19,
    driverAllowancePerDayInr: 500,
    local8Hr80KmInr: 3400,
    airportDropInr: 1900,
    imageUrl: '/src/assets/images/fleet_innova_crysta_1797931384671.jpg',
    imageAlt: 'Spotless pearl white executive SUV parked on a paved stone driveway beside palms',
    idealFor: 'Multi-day temple pilgrimages, senior citizens, and executive delegations',
    features: ['Captain seats option', 'Rear AC vents', 'Generous legroom', 'Highway ready'],
  },
  {
    id: 'tempo',
    name: 'Tempo Traveller',
    models: 'Force Traveller · Urbania (12 / 14 / 17 / 20 Seater)',
    seating: '12–20 Passengers',
    luggage: 'Full Overhead & Rear Boot',
    ratePerKmInr: 26,
    driverAllowancePerDayInr: 700,
    local8Hr80KmInr: 5400,
    airportDropInr: 3200,
    imageUrl: '/src/assets/images/fleet_tempo_traveller_1797931384791.jpg',
    imageAlt: 'Modern white luxury tourist Tempo Traveller driving along a palm-lined Indian highway',
    idealFor: 'Joint family yatras, wedding guests, and corporate team outings',
    features: ['Push-back reclining seats', 'Panoramic windows', 'Charging points', 'First-aid kit'],
  },
  {
    id: 'coach',
    name: 'Luxury Mini Bus & Coach',
    models: '25 / 35 / 45 Seater AC Tourist Coach',
    seating: '25–45 Passengers',
    luggage: 'Dedicated Under-Floor Bay',
    ratePerKmInr: 42,
    driverAllowancePerDayInr: 1000,
    local8Hr80KmInr: 9500,
    airportDropInr: 5800,
    imageUrl: '/src/assets/images/fleet_luxury_coach_1797931768930.jpg',
    imageAlt: 'Spotless modern white luxury AC tourist coach bus driving smoothly along an Indian highway',
    idealFor: 'Large temple groups, school/college tours, and corporate retreats',
    features: ['Air suspension', 'PA microphone', 'Wide aisle access', 'Two-driver option'],
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    step: '01',
    title: 'Pick a Trip or Enter Your Route',
    detail:
      'Choose any temple tour, adventure drive, or group trip—or enter your own pickup place, destination, date, and number of people.',
  },
  {
    step: '02',
    title: 'Send via WhatsApp or Email',
    detail:
      'Submit your request and tap WhatsApp (+91 86181 02630) or Open in Gmail to share your pre-filled details with our team in one click.',
  },
  {
    step: '03',
    title: 'Travel Comfortably & On Time',
    detail:
      'We confirm your vehicle and custom quote promptly. Your clean, air-conditioned car or bus arrives ahead of schedule with an experienced driver.',
  },
];

export const FAQS: FaqItem[] = [
  {
    question: 'Do you cover pilgrimage temples across all states in India?',
    answer:
      'Yes. We travel across Tamil Nadu, Andhra Pradesh, Kerala, Karnataka, Telangana, Maharashtra, Gujarat, Uttar Pradesh, Uttarakhand, Odisha, Madhya Pradesh, Assam, Jammu, Punjab, and more. You can also combine multiple shrines into one custom plan.',
  },
  {
    question: 'Do you arrange Adventure Trips and Group Tours as well?',
    answer:
      'Yes. Along with temple pilgrimages, we run hill-station and adventure road trips (Munnar, Ooty, Wayanad, Coorg, Ladakh, Spiti, Rishikesh, Goa, Darjeeling, Meghalaya) plus large group travel for joint families, weddings, colleges, and corporate offsites.',
  },
  {
    question: 'How do I get a custom quote for my trip?',
    answer:
      'No prices are fixed online because every route, vehicle, and schedule is customized for your group. Just request a quote using the form, WhatsApp us at +91 86181 02630, or email shanmugamtravels16@gmail.com for a fast, tailored plan.',
  },
  {
    question: 'Can you assist senior citizens and early-morning darshan timings?',
    answer:
      'Absolutely. Early-morning pickups (3 AM – 6 AM) for Suprabhatam, Kakad Aarti, or temple bathing are our specialty. Just mention elder care or early timings in the Special Request box so our driver plans smooth driving and regular rest stops.',
  },
  {
    question: 'What vehicles do you have for small families and large groups?',
    answer:
      'We offer clean AC Sedans (4 passengers), Executive SUVs like Innova Crysta (6–7 passengers), Tempo Travellers / Urbania (12–20 passengers), and Luxury AC Coaches (25–45 passengers), plus coordinated multi-vehicle wedding convoys.',
  },
  {
    question: 'How can I change my travel date or route after booking?',
    answer:
      'Call or message us on WhatsApp at +91 86181 02630 or reply to your booking email at shanmugamtravels16@gmail.com with your booking ID. We accommodate date, pickup, or route updates smoothly.',
  },
];

export const POPULAR_LOCATIONS = [
  'Chennai',
  'Chennai Airport (MAA)',
  'Madurai',
  'Coimbatore',
  'Trichy',
  'Salem',
  'Bengaluru',
  'Hyderabad',
  'Tirupati',
  'Rameswaram',
  'Kanyakumari',
  'Kochi',
  'Varanasi',
  'Ayodhya',
  'Prayagraj',
  'Haridwar',
  'Delhi',
  'Mumbai',
  'Pune',
  'Shirdi',
  'Ahmedabad',
  'Dwarka',
  'Somnath',
  'Bhubaneswar',
  'Puri',
  'Guwahati',
  'Goa',
  'Pondicherry',
  'Varkala',
  'Gokarna',
  'Kasol',
  'Alibaug',
  'Udaipur',
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 'r1',
    quote:
      'We booked an Innova Crysta for our parents’ Madurai, Rameswaram, and Kanyakumari trip. The chauffeur arrived 15 minutes before every morning darshan, drove gently along every stretch, and kept the cabin spotless throughout all four days.',
    name: 'Ramesh Krishnamurthy',
    location: 'Chennai, Tamil Nadu',
    journey: 'South India Temple Circuit · 4 Days',
  },
  {
    id: 'r2',
    quote:
      'Coordinating 14 family members from Varanasi to Ayodhya and Prayagraj felt effortless with Shanmugam Travels. Clear trip plan shared before departure, smooth pickups throughout, and genuinely patient support for our elders.',
    name: 'Lakshmi Narayanan',
    location: 'Coimbatore, Tamil Nadu',
    journey: 'Kashi – Ayodhya Yatra · 5 Days',
  },
  {
    id: 'r3',
    quote:
      'Our team uses Shanmugam Travels for both client airport pickups and quarterly outstation visits. Billing is always transparent, cars arrive clean, and even our 4:30 AM airport drops have never once been delayed.',
    name: 'Arvind Subramanian',
    location: 'Bengaluru, Karnataka',
    journey: 'Corporate Travel & Airport Transfers',
  },
];

export const TRIP_TYPE_LABELS: Record<TripType, string> = {
  pilgrimage: 'All-India Pilgrimage Tour',
  adventure: 'Adventure & Hill Trip',
  party: 'Party & Beach Getaway (Goa / Pondicherry)',
  group: 'Group / Family / Corporate Trip',
  'outstation-round': 'Outstation Round Trip',
  'outstation-oneway': 'Outstation One-Way Drop',
  'local-hourly': 'Local City Ride',
  airport: 'Airport / Station Transfer',
};
