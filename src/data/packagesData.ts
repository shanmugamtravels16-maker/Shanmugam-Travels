import type {
  PackageTierOption,
  PilgrimagePackage,
  PortalAddon,
} from '../types/portal';

export const PACKAGE_TIERS: PackageTierOption[] = [
  {
    id: 'standard',
    name: 'Yatra Standard',
    summary: 'Private AC transport and chauffeur-led darshan schedule.',
    perPersonAddonInr: 0,
    includes: [
      'Private sanitized AC vehicle',
      'Experienced highway & temple-route chauffeur',
      'Toll, parking & state permit coordination',
      'Flexible morning & evening darshan pacing',
    ],
  },
  {
    id: 'comfort',
    name: 'Comfort Plus',
    summary: 'Adds clean family accommodation and daily sattvic breakfast.',
    perPersonAddonInr: 3200,
    includes: [
      'Everything in Yatra Standard',
      'Clean 3-star family AC hotel stay (twin/triple sharing)',
      'Daily pure vegetarian breakfast',
      'Verified hygienic vegetarian dining halts',
    ],
  },
  {
    id: 'deluxe',
    name: 'Divine Deluxe',
    summary: 'Adds premium stay, darshan guidance, and elder-care support.',
    perPersonAddonInr: 5800,
    includes: [
      'Everything in Comfort Plus',
      'Premium heritage or temple-proximate stay',
      'Special darshan slot planning & local escort guidance',
      'Daily bottled water, snacks & elder comfort kit',
    ],
  },
];

export const PORTAL_ADDONS: PortalAddon[] = [
  {
    id: 'airport-transfer',
    label: 'Airport / Station Pickup & Drop',
    description: 'Doorstep round-trip transfer aligned with your flight or train timing.',
    priceInr: 1600,
    perPerson: false,
  },
  {
    id: 'darshan-guidance',
    label: 'Priority Darshan Planning',
    description: 'Guided booking help for official temple tickets, aarti, and dress-code prep.',
    priceInr: 450,
    perPerson: true,
  },
  {
    id: 'elder-assistance',
    label: 'Senior Citizen Care Assistance',
    description: 'Shorter walking drop-offs, frequent rest halts, and folding stool support.',
    priceInr: 900,
    perPerson: false,
  },
];

export const PACKAGE_PHOTO_OPTIONS = [
  {
    label: 'South Indian Temple Corridor',
    url: '/src/assets/images/pilgrimage_south_temples_1797931384751.jpg',
  },
  {
    label: 'Tirumala Hill Temple',
    url: '/src/assets/images/pilgrimage_tirupati_1797931765143.jpg',
  },
  {
    label: 'Varanasi Ganga Ghats',
    url: '/src/assets/images/pilgrimage_north_varanasi_1797931383603.jpg',
  },
  {
    label: 'Himalayan Char Dham Valley',
    url: '/src/assets/images/pilgrimage_char_dham_1797931766392.jpg',
  },
  {
    label: 'Somnath Coastal Temple',
    url: '/src/assets/images/pilgrimage_west_somnath_1797931384735.jpg',
  },
  {
    label: 'Shirdi & Nashik Courtyard',
    url: '/src/assets/images/pilgrimage_shirdi_nashik_1797931767044.jpg',
  },
  {
    label: 'Puri & Konark Stone Temple',
    url: '/src/assets/images/pilgrimage_puri_konark_1797931765198.jpg',
  },
  {
    label: 'Golden Temple Amritsar',
    url: '/src/assets/images/temple_golden_temple_1798104132208.jpg',
  },
  {
    label: 'Palani Murugan Hill Temple',
    url: '/src/assets/images/temple_palani_murugan_1798104131299.jpg',
  },
  {
    label: 'Ujjain Mahakaleshwar Temple',
    url: '/src/assets/images/temple_ujjain_mahakal_1798104132917.jpg',
  },
  {
    label: 'Padmanabhaswamy Temple Kerala',
    url: '/src/assets/images/temple_padmanabhaswamy_1798104133140.jpg',
  },
  {
    label: 'Kamakhya Temple Assam',
    url: '/src/assets/images/temple_kamakhya_assam_1798104132193.jpg',
  },
  {
    label: 'Brihadeeswarar Temple Thanjavur',
    url: '/src/assets/images/temple_brihadeeswarar_1798104132511.jpg',
  },
  {
    label: 'Kollur Mookambika & Udupi Temple',
    url: '/src/assets/images/temple_mookambika_udupi_1798104529595.jpg',
  },
  {
    label: 'Velankanni Coastal Basilica',
    url: '/src/assets/images/temple_velankanni_nagore_1798104529245.jpg',
  },
  {
    label: 'Thiruvannamalai Arunachaleswarar Temple',
    url: '/src/assets/images/temple_tiruvannamalai_kanchi_1798104530952.jpg',
  },
  {
    label: 'Srisailam Mallikarjuna Temple',
    url: '/src/assets/images/temple_srisailam_mantralayam_1798104531083.jpg',
  },
  {
    label: 'Thiruvannamalai Girivalam & Ashta Lingams',
    url: '/src/assets/images/thiruvannamalai_girivalam_1798264462834.jpg',
  },
];

export const DEFAULT_PILGRIMAGE_PACKAGES: PilgrimagePackage[] = [
  {
    id: 'pkg-south-trilogy',
    code: 'ST-S01',
    title: 'Madurai, Rameswaram & Kanyakumari',
    region: 'South India',
    states: 'Tamil Nadu',
    duration: '4 Days / 3 Nights',
    days: 4,
    nights: 3,
    distanceKm: 1150,
    pricePerPersonInr: 4200,
    vehicleBaseFareInr: 16800,
    recommendedVehicleId: 'suv',
    bestSeason: 'Oct – Mar',
    nextDepartures: ['2027-01-15', '2027-01-29', '2027-02-12'],
    imageUrl: '/src/assets/images/pilgrimage_south_temples_1797931384751.jpg',
    imageAlt: 'Warm sunlit carved granite pillared corridor inside a historic South Indian temple',
    summary:
      'Complete the revered Tamil Nadu temple corridor from Madurai Meenakshi Amman through Pamban Bridge to Rameswaram and Kanyakumari.',
    temples: [
      'Meenakshi Amman Temple, Madurai',
      'Thiruparankundram Murugan Temple',
      'Ramanathaswamy Temple & Dhanushkodi, Rameswaram',
      'Thiruchendur Subramanya Swamy Temple',
      'Kanyakumari Amman Temple & Suchindram',
    ],
    itinerary: [
      {
        day: 1,
        title: 'Arrival & Madurai Darshan',
        description:
          'Pickup from Madurai Airport/Station or home city. Evening visit to Meenakshi Amman Temple and Thiruparankundram before night halt.',
      },
      {
        day: 2,
        title: 'Pamban Bridge & Rameswaram',
        description:
          'Morning scenic drive to Rameswaram. Visit Agni Theertham, 22 sacred wells, Ramanathaswamy Temple, and peaceful Dhanushkodi shoreline.',
      },
      {
        day: 3,
        title: 'Thiruchendur to Kanyakumari',
        description:
          'Coastal temple drive with morning darshan at Thiruchendur Murugan Temple, arriving at Kanyakumari for Triveni Sangam sunset.',
      },
      {
        day: 4,
        title: 'Sunrise Darshan & Return',
        description:
          'Visit Devi Kanyakumari Temple, Vivekananda Rock Memorial ferry point, and Suchindram Thanumalayan Temple before return drop.',
      },
    ],
    inclusions: [
      'Private sanitized AC vehicle for all 4 days',
      'Experienced Tamil Nadu temple-route chauffeur',
      'Doorstep pickup & flexible morning darshan schedule',
      'Flexible halts for pure vegetarian meals',
    ],
    exclusions: [
      'Official temple special-entry tickets',
      'Highway tolls, parking & state permits (at actuals)',
      'Meals & stay unless Comfort Plus or Divine Deluxe selected',
    ],
    active: true,
  },
  {
    id: 'pkg-tirupati-express',
    code: 'ST-S02',
    title: 'Tirupati, Srikalahasti & Kanipakam',
    region: 'South India',
    states: 'Andhra Pradesh · Tamil Nadu',
    duration: '2 Days / 1 Night',
    days: 2,
    nights: 1,
    distanceKm: 480,
    pricePerPersonInr: 2450,
    vehicleBaseFareInr: 8200,
    recommendedVehicleId: 'sedan',
    bestSeason: 'Year-round',
    nextDepartures: ['2027-01-09', '2027-01-16', '2027-01-23'],
    imageUrl: '/src/assets/images/pilgrimage_tirupati_1797931765143.jpg',
    imageAlt: 'Golden-roofed hill temple atop lush green forested Tirumala hills at morning daylight',
    summary:
      'Timely, stress-free Tirumala hill transfers planned carefully around your TTD darshan slot plus Padmavathi, Srikalahasti, and Kanipakam.',
    temples: [
      'Sri Venkateswara Swamy Temple, Tirumala',
      'Padmavathi Ammavari Temple, Tiruchanur',
      'Srikalahasteeswara Temple (Vayu Stalam)',
      'Sri Varasiddhi Vinayaka Temple, Kanipakam',
    ],
    itinerary: [
      {
        day: 1,
        title: 'Departure, Padmavathi & Tirumala Hill Climb',
        description:
          'Early doorstep pickup aligned to your darshan slot. Darshan at Alamelumangapuram Padmavathi Temple followed by Tirumala ghat ascent and Sri Venkateswara darshan.',
      },
      {
        day: 2,
        title: 'Srikalahasti, Kanipakam & Return',
        description:
          'Morning visit to Srikalahasti (Pancha Bhoota Vayu Stalam) and Kanipakam Vinayaka Temple before smooth evening return drop.',
      },
    ],
    inclusions: [
      'Private AC vehicle with hill-road certified driver',
      'Direct pickup from Chennai / Bengaluru / Tirupati',
      'Alipiri ghat timing coordination & flexible rest stops',
    ],
    exclusions: [
      'TTD darshan tickets & laddus',
      'Toll, parking & Andhra interstate permit (at actuals)',
    ],
    active: true,
  },
  {
    id: 'pkg-kashi-ayodhya',
    code: 'ST-N01',
    title: 'Varanasi, Ayodhya & Prayagraj',
    region: 'North India',
    states: 'Uttar Pradesh',
    duration: '5 Days / 4 Nights',
    days: 5,
    nights: 4,
    distanceKm: 980,
    pricePerPersonInr: 4900,
    vehicleBaseFareInr: 18900,
    recommendedVehicleId: 'suv',
    bestSeason: 'Oct – Mar',
    nextDepartures: ['2027-01-20', '2027-02-05', '2027-02-19'],
    imageUrl: '/src/assets/images/pilgrimage_north_varanasi_1797931383603.jpg',
    imageAlt: 'Ancient stone ghats and domed temples along the Ganges river in Varanasi at sunrise',
    summary:
      'A deeply moving North India spiritual journey spanning Kashi Vishwanath, Ganga Aarti, Shri Ram Janmabhoomi in Ayodhya, and Triveni Sangam.',
    temples: [
      'Kashi Vishwanath Corridor, Varanasi',
      'Annapurna Devi & Kal Bhairav Temples',
      'Dashashwamedh Ghat & Sarnath',
      'Shri Ram Janmabhoomi & Hanuman Garhi, Ayodhya',
      'Triveni Sangam & Bade Hanuman Temple, Prayagraj',
    ],
    itinerary: [
      {
        day: 1,
        title: 'Arrival in Varanasi & Ganga Aarti',
        description:
          'Pickup from Varanasi Airport/Station. Evening boat-ghat drop for Dashashwamedh Ghat Ganga Aarti.',
      },
      {
        day: 2,
        title: 'Kashi Vishwanath & Sarnath',
        description:
          'Early darshan at Kashi Vishwanath Corridor, Annapurna Devi, and Kal Bhairav temples, followed by afternoon visit to Sarnath.',
      },
      {
        day: 3,
        title: 'Varanasi to Prayagraj Sangam',
        description:
          'Drive to Prayagraj for sacred Triveni Sangam snan, Bade Hanuman Temple, and Anand Bhavan before onward evening rest.',
      },
      {
        day: 4,
        title: 'Ayodhya Ram Janmabhoomi',
        description:
          'Full devotional day visiting Shri Ram Janmabhoomi Mandir, Hanuman Garhi, Kanak Bhawan, and Saryu river evening aarti.',
      },
      {
        day: 5,
        title: 'Return Transfer to Varanasi / Ayodhya Airport',
        description:
          'Relaxed morning departure aligned cleanly to your return flight or train.',
      },
    ],
    inclusions: [
      'Dedicated AC vehicle for all 5 days',
      'Bilingual chauffeur experienced with pedestrian drop zones',
      'Senior-friendly pace & flexible darshan waiting time',
    ],
    exclusions: [
      'Ganga boat ride tickets & VIP darshan passes',
      'Tolls, parking & interstate charges (at actuals)',
    ],
    active: true,
  },
  {
    id: 'pkg-char-dham',
    code: 'ST-N02',
    title: 'Char Dham Yatra (Uttarakhand)',
    region: 'North India',
    states: 'Uttarakhand',
    duration: '10 Days / 9 Nights',
    days: 10,
    nights: 9,
    distanceKm: 1850,
    pricePerPersonInr: 11200,
    vehicleBaseFareInr: 44500,
    recommendedVehicleId: 'suv',
    bestSeason: 'May – Jun · Sep – Oct',
    nextDepartures: ['2027-05-08', '2027-05-22', '2027-06-05'],
    imageUrl: '/src/assets/images/pilgrimage_char_dham_1797931766392.jpg',
    imageAlt: 'Classic stone Himalayan pilgrimage temple nestled in a green alpine valley with snow peaks behind',
    summary:
      'Complete Himalayan pilgrimage through Yamunotri, Gangotri, Kedarnath base, and Badrinath with mountain-certified daytime-only drivers.',
    temples: [
      'Har Ki Pauri, Haridwar & Rishikesh',
      'Yamunotri Dham',
      'Gangotri Dham',
      'Kedarnath Dham (via Guptkashi / Sonprayag)',
      'Badrinath Dham & Devprayag Confluence',
    ],
    itinerary: [
      {
        day: 1,
        title: 'Haridwar / Dehradun to Barkot',
        description: 'Pickup and scenic climb along Mussoorie valley to Barkot base camp.',
      },
      {
        day: 2,
        title: 'Yamunotri Dham Darshan',
        description: 'Drive to Janki Chatti for Yamunotri trek/pony ascent, return to Barkot.',
      },
      {
        day: 3,
        title: 'Barkot to Uttarkashi',
        description: 'Scenic drive along the Bhagirathi river with Kashi Vishwanath temple visit.',
      },
      {
        day: 4,
        title: 'Gangotri Dham Darshan',
        description: 'Morning drive to Gangotri temple, holy dip, and return to Uttarkashi.',
      },
      {
        day: 5,
        title: 'Uttarkashi to Guptkashi',
        description: 'Steady mountain drive overlooking Mandakini river valley.',
      },
      {
        day: 6,
        title: 'Kedarnath Base (Sonprayag)',
        description: 'Early transfer to Sonprayag/heli pad point for Shri Kedarnath Dham darshan.',
      },
      {
        day: 7,
        title: 'Kedarnath Return to Guptkashi',
        description: 'Restful descent recovery evening at Guptkashi.',
      },
      {
        day: 8,
        title: 'Guptkashi to Badrinath',
        description: 'Drive via Joshimath and Vishnuprayag to Badrinath Dham for evening aarti.',
      },
      {
        day: 9,
        title: 'Badrinath to Rudraprayag',
        description: 'Morning darshan, Mana village visit, and return halt at Rudraprayag.',
      },
      {
        day: 10,
        title: 'Devprayag & Haridwar Drop',
        description: 'Confluence stop at Devprayag followed by evening drop at Haridwar / Dehradun.',
      },
    ],
    inclusions: [
      'Mountain-experienced driver & well-serviced SUV/Tempo',
      'Roof luggage carrier for winter yatra essentials',
      'Daytime-only safety driving policy',
    ],
    exclusions: [
      'Helicopter, pony, or palki charges',
      'Green-card road taxes, parking & tolls',
    ],
    active: true,
  },
  {
    id: 'pkg-somnath-dwarka',
    code: 'ST-W01',
    title: 'Somnath, Dwarka & Nageshwar',
    region: 'West India',
    states: 'Gujarat',
    duration: '4 Days / 3 Nights',
    days: 4,
    nights: 3,
    distanceKm: 1050,
    pricePerPersonInr: 4450,
    vehicleBaseFareInr: 17500,
    recommendedVehicleId: 'suv',
    bestSeason: 'Oct – Feb',
    nextDepartures: ['2027-01-18', '2027-02-02', '2027-02-16'],
    imageUrl: '/src/assets/images/pilgrimage_west_somnath_1797931384735.jpg',
    imageAlt: 'Illuminated carved golden sandstone coastal temple beside the calm Arabian Sea at dusk',
    summary:
      'Coastal Gujarat pilgrimage uniting Somnath Jyotirlinga, Dwarkadhish Temple, Nageshwar Jyotirlinga, and Bet Dwarka.',
    temples: [
      'Somnath Jyotirlinga Temple, Veraval',
      'Bhalka Tirth & Triveni Sangam Ghat',
      'Dwarkadhish Temple, Dwarka',
      'Nageshwar Jyotirlinga & Bet Dwarka',
      'Rukmini Devi Temple',
    ],
    itinerary: [
      {
        day: 1,
        title: 'Arrival & Somnath Evening Aarti',
        description:
          'Pickup from Ahmedabad/Rajkot. Drive to Somnath for Jyotirlinga darshan and evening light-and-sound ceremony.',
      },
      {
        day: 2,
        title: 'Bhalka Tirth to Dwarka',
        description:
          'Morning visit to Bhalka Tirth and Triveni Ghat, followed by coastal highway drive via Porbandar to Dwarka.',
      },
      {
        day: 3,
        title: 'Dwarkadhish, Nageshwar & Bet Dwarka',
        description:
          'Full spiritual day covering Mangala Aarti, Nageshwar Jyotirlinga, Bet Dwarka ferry point, and Rukmini Devi Temple.',
      },
      {
        day: 4,
        title: 'Return Transfer',
        description: 'Smooth highway drive back to Rajkot or Ahmedabad Airport/Station.',
      },
    ],
    inclusions: [
      'Private AC vehicle throughout Gujarat circuit',
      'Experienced coastal Gujarat route chauffeur',
      'Flexible rest stops along coastal highway',
    ],
    exclusions: ['Bet Dwarka ferry tickets', 'Highway tolls & temple parking'],
    active: true,
  },
  {
    id: 'pkg-shirdi-nashik',
    code: 'ST-W02',
    title: 'Shirdi, Trimbakeshwar & Shani Shingnapur',
    region: 'West India',
    states: 'Maharashtra',
    duration: '3 Days / 2 Nights',
    days: 3,
    nights: 2,
    distanceKm: 740,
    pricePerPersonInr: 3650,
    vehicleBaseFareInr: 13800,
    recommendedVehicleId: 'sedan',
    bestSeason: 'Year-round',
    nextDepartures: ['2027-01-14', '2027-01-28', '2027-02-11'],
    imageUrl: '/src/assets/images/pilgrimage_shirdi_nashik_1797931767044.jpg',
    imageAlt: 'Serene carved sandstone temple courtyard in Maharashtra at sunrise with glowing brass lamps',
    summary:
      'Peaceful Maharashtra darshan covering Sai Baba Samadhi Mandir in Shirdi, Trimbakeshwar Jyotirlinga, Panchavati, and Shani Shingnapur.',
    temples: [
      'Sai Baba Samadhi Mandir & Dwarkamai, Shirdi',
      'Chavadi & Lendi Baug',
      'Trimbakeshwar Jyotirlinga',
      'Panchavati & Kalaram Temple, Nashik',
      'Shani Shingnapur Temple',
    ],
    itinerary: [
      {
        day: 1,
        title: 'Arrival & Shirdi Darshan',
        description:
          'Expressway pickup from Mumbai/Pune/Shirdi Airport. Visit Samadhi Mandir, Dwarkamai, Chavadi, and Shej Aarti.',
      },
      {
        day: 2,
        title: 'Trimbakeshwar & Nashik Panchavati',
        description:
          'Morning Jyotirlinga darshan at Trimbakeshwar, afternoon visit to Panchavati Sita Gufa and Kalaram Temple.',
      },
      {
        day: 3,
        title: 'Shani Shingnapur & Return Drop',
        description:
          'Morning prayers at Shani Shingnapur Temple followed by smooth return transfer.',
      },
    ],
    inclusions: [
      'Private AC vehicle for all 3 days',
      'Timed pickup for Kakad or Shej Aarti',
      'Clean cabin & flexible temple stop timings',
    ],
    exclusions: ['Online Shirdi darshan passes', 'Expressway tolls & parking'],
    active: true,
  },
  {
    id: 'pkg-puri-konark',
    code: 'ST-E01',
    title: 'Jagannath Puri, Konark & Bhubaneswar',
    region: 'East India',
    states: 'Odisha',
    duration: '3 Days / 2 Nights',
    days: 3,
    nights: 2,
    distanceKm: 620,
    pricePerPersonInr: 3450,
    vehicleBaseFareInr: 12900,
    recommendedVehicleId: 'suv',
    bestSeason: 'Oct – Mar',
    nextDepartures: ['2027-01-22', '2027-02-06', '2027-02-20'],
    imageUrl: '/src/assets/images/pilgrimage_puri_konark_1797931765198.jpg',
    imageAlt: 'Monumental carved ochre sandstone wheels and tiered temple spire in Odisha sunlit against blue sky',
    summary:
      'Discover the sacred eastern Dham of Shri Jagannath, the monumental Konark Sun Temple, and Bhubaneswar’s ancient Lingaraj shrine.',
    temples: [
      'Shri Jagannath Temple, Puri',
      'Gundicha Temple & Golden Beach',
      'Konark Sun Temple',
      'Lingaraj & Mukteshwar Temples, Bhubaneswar',
    ],
    itinerary: [
      {
        day: 1,
        title: 'Bhubaneswar Temples & Drive to Puri',
        description:
          'Pickup from Bhubaneswar Airport/Station. Visit Lingaraj and Mukteshwar temples before arriving at Puri.',
      },
      {
        day: 2,
        title: 'Jagannath Dham & Konark Sun Temple',
        description:
          'Early morning Jagannath darshan, Gundicha Temple, and scenic afternoon marine-drive visit to Konark Sun Temple.',
      },
      {
        day: 3,
        title: 'Sunrise Beach & Departure',
        description: 'Morning leisure at Puri shoreline followed by transfer back to Bhubaneswar.',
      },
    ],
    inclusions: [
      'Private AC vehicle for all 3 days',
      'Experienced Odisha route chauffeur',
      'Flexible morning darshan & coastal drive schedule',
    ],
    exclusions: ['Monument entry tickets at Konark', 'Parking & tolls (at actuals)'],
    active: true,
  },
  {
    id: 'pkg-golden-vaishno',
    code: 'ST-N03',
    title: 'Golden Temple & Vaishno Devi',
    region: 'North India',
    states: 'Punjab · Jammu',
    duration: '5 Days / 4 Nights',
    days: 5,
    nights: 4,
    distanceKm: 890,
    pricePerPersonInr: 0,
    vehicleBaseFareInr: 0,
    recommendedVehicleId: 'suv',
    bestSeason: 'Oct – Mar · May – Jun',
    nextDepartures: ['2027-01-19', '2027-02-04', '2027-02-18'],
    imageUrl: '/src/assets/images/temple_golden_temple_1798104132208.jpg',
    imageAlt: 'Golden Temple (Sri Harmandir Sahib) shimmering over the serene sacred sarovar pool at Amritsar',
    summary:
      'Combine the serene devotion of Sri Harmandir Sahib in Amritsar with the revered hill shrine of Mata Vaishno Devi in Katra.',
    temples: [
      'Golden Temple (Sri Harmandir Sahib), Amritsar',
      'Durgiana Temple & Wagah Border Ceremony',
      'Mata Vaishno Devi Bhawan, Katra',
      'Bhairon Baba Temple & Ardhkuwari',
      'Raghunath Temple, Jammu',
    ],
    itinerary: [
      {
        day: 1,
        title: 'Amritsar Arrival & Golden Temple',
        description:
          'Pickup from Amritsar Airport/Station. Visit Sri Harmandir Sahib for serene daytime darshan and Palki Sahib evening ceremony.',
      },
      {
        day: 2,
        title: 'Durgiana Temple & Wagah Border',
        description:
          'Morning visit to Durgiana Temple and Jallianwala Bagh, followed by afternoon drive to Attari–Wagah Border.',
      },
      {
        day: 3,
        title: 'Drive to Katra (Vaishno Devi Base)',
        description:
          'Comfortable highway journey across Punjab and Jammu plains arriving at Katra base camp for evening rest.',
      },
      {
        day: 4,
        title: 'Mata Vaishno Devi Darshan',
        description:
          'Drop at Banganga / Helipad point for Mata Vaishno Devi yatra with flexible pickup on your return.',
      },
      {
        day: 5,
        title: 'Raghunath Temple & Departure',
        description:
          'Morning prayers at Jammu Raghunath Temple followed by drop at Jammu / Amritsar Airport or railway station.',
      },
    ],
    inclusions: [
      'Private sanitized AC vehicle for all 5 days',
      'Experienced Punjab & Jammu highway chauffeur',
      'Flexible rest stops & early-morning pickups',
    ],
    exclusions: [
      'Vaishno Devi helicopter, pony, or palki bookings',
      'Meals & hotel stay unless Cab + Hotel is selected',
    ],
    active: true,
  },
  {
    id: 'pkg-palani-arupadaiveedu',
    code: 'ST-S03',
    title: 'Palani & Arupadaiveedu (6 Murugan Temples)',
    region: 'South India',
    states: 'Tamil Nadu',
    duration: '5 Days / 4 Nights',
    days: 5,
    nights: 4,
    distanceKm: 1320,
    pricePerPersonInr: 0,
    vehicleBaseFareInr: 0,
    recommendedVehicleId: 'tempo',
    bestSeason: 'Year-round',
    nextDepartures: ['2027-01-13', '2027-01-27', '2027-02-10'],
    imageUrl: '/src/assets/images/temple_palani_murugan_1798104131299.jpg',
    imageAlt: 'Sacred hilltop Palani Dhandayuthapani Murugan temple rising above misty green hills at sunrise',
    summary:
      'Complete all six sacred abodes of Lord Murugan across Tamil Nadu with unhurried darshan pacing ideal for families and devotee groups.',
    temples: [
      '1. Thiruparankundram Murugan Temple, Madurai',
      '2. Thiruchendur Subramanya Swamy Temple',
      '3. Palani Dhandayuthapani Swamy Hill Temple',
      '4. Swamimalai Murugan Temple, Kumbakonam',
      '5. Thiruthani Murugan Temple, Tiruvallur',
      '6. Pazhamudircholai (Solai Malai) Murugan Temple, Madurai',
    ],
    itinerary: [
      {
        day: 1,
        title: 'Thiruthani & Coastal Drive South',
        description:
          'Early start with darshan at Thiruthani Murugan Temple followed by scenic journey toward Thanjavur / Kumbakonam.',
      },
      {
        day: 2,
        title: 'Swamimalai & Pazhamudircholai',
        description:
          'Morning abhishekam darshan at Swamimalai, driving southward to Pazhamudircholai and Madurai night halt.',
      },
      {
        day: 3,
        title: 'Thiruparankundram & Thiruchendur',
        description:
          'Morning prayers at Thiruparankundram followed by coastal drive to the seaside abode of Thiruchendur.',
      },
      {
        day: 4,
        title: 'Drive to Palani Hills',
        description:
          'Scenic drive to Palani with afternoon visit to Thiru Avinankudi and evening rest near the foothills.',
      },
      {
        day: 5,
        title: 'Palani Hill Darshan & Return',
        description:
          'Early morning ascent via winch/rope-car point for Dhandayuthapani Swamy darshan before return drop.',
      },
    ],
    inclusions: [
      'Private AC SUV or Tempo Traveller for all 5 days',
      'Experienced Tamil Nadu temple-circuit chauffeur',
      'Elder-friendly halts & pure vegetarian dining stops',
    ],
    exclusions: [
      'Palani winch / rope-car & special darshan tickets',
      'Meals & stay unless Cab + Hotel is selected',
    ],
    active: true,
  },
  {
    id: 'pkg-ujjain-omkareshwar',
    code: 'ST-W03',
    title: 'Ujjain Mahakaleshwar & Omkareshwar',
    region: 'West India',
    states: 'Madhya Pradesh',
    duration: '3 Days / 2 Nights',
    days: 3,
    nights: 2,
    distanceKm: 420,
    pricePerPersonInr: 0,
    vehicleBaseFareInr: 0,
    recommendedVehicleId: 'sedan',
    bestSeason: 'Oct – Mar',
    nextDepartures: ['2027-01-16', '2027-01-30', '2027-02-14'],
    imageUrl: '/src/assets/images/temple_ujjain_mahakal_1798104132917.jpg',
    imageAlt: 'Grand carved sandstone Mahakaleshwar Jyotirlinga temple illuminated warmly beside the river at dusk',
    summary:
      'Visit two sacred Jyotirlingas in Madhya Pradesh — Mahakaleshwar and Mahakal Lok in Ujjain, plus river-island Omkareshwar along the Narmada.',
    temples: [
      'Mahakaleshwar Jyotirlinga & Mahakal Lok Corridor, Ujjain',
      'Harsiddhi Mata Shakti Peeth & Kal Bhairav Temple',
      'Ram Ghat (Shipra River Aarti)',
      'Omkareshwar & Mamleshwar Jyotirlinga',
      'Maheshwar Ahilya Fort Ghats (optional)',
    ],
    itinerary: [
      {
        day: 1,
        title: 'Indore Arrival & Ujjain Darshan',
        description:
          'Pickup from Indore Airport/Station and drive to Ujjain. Evening visit to Mahakal Lok Corridor, Harsiddhi Mata, and Shipra River aarti.',
      },
      {
        day: 2,
        title: 'Mahakal Bhasma Aarti & Omkareshwar',
        description:
          'Pre-dawn drop for Mahakaleshwar darshan and Kal Bhairav Temple, followed by drive to Narmada river island Omkareshwar.',
      },
      {
        day: 3,
        title: 'Mamleshwar & Indore Return',
        description:
          'Morning prayers at Mamleshwar Temple and peaceful ghat walk before comfortable drop back at Indore.',
      },
    ],
    inclusions: [
      'Private AC vehicle for all 3 days',
      'Pre-dawn pickup support for Bhasma Aarti',
      'Experienced Madhya Pradesh route chauffeur',
    ],
    exclusions: [
      'Bhasma Aarti / special darshan passes',
      'Narmada boat rides & meals unless requested',
    ],
    active: true,
  },
  {
    id: 'pkg-kerala-trilogy',
    code: 'ST-S04',
    title: 'Padmanabhaswamy, Sabarimala & Guruvayur',
    region: 'South India',
    states: 'Kerala',
    duration: '4 Days / 3 Nights',
    days: 4,
    nights: 3,
    distanceKm: 780,
    pricePerPersonInr: 0,
    vehicleBaseFareInr: 0,
    recommendedVehicleId: 'suv',
    bestSeason: 'Nov – Jan · Year-round',
    nextDepartures: ['2027-01-12', '2027-01-26', '2027-02-09'],
    imageUrl: '/src/assets/images/temple_padmanabhaswamy_1798104133140.jpg',
    imageAlt: 'Towering golden-hued Dravidian gopuram of Sri Padmanabhaswamy Temple reflected over its stone tank',
    summary:
      'A deeply revered Kerala pilgrimage uniting Sri Padmanabhaswamy in Thiruvananthapuram, Sabarimala Pamba base, and Guruvayur Sri Krishna Temple.',
    temples: [
      'Sri Padmanabhaswamy Temple, Thiruvananthapuram',
      'Attukal Bhagavathy Temple',
      'Erumeli & Pamba Base (Sabarimala Yatra)',
      'Chottanikkara Bhagavathy Temple, Kochi',
      'Guruvayur Sri Krishna Temple & Mammiyoor Shiva',
    ],
    itinerary: [
      {
        day: 1,
        title: 'Thiruvananthapuram Temples',
        description:
          'Pickup from Trivandrum Airport/Station. Visit Sri Padmanabhaswamy Temple (traditional dress code) and Attukal Bhagavathy Temple.',
      },
      {
        day: 2,
        title: 'Drive to Erumeli & Pamba (Sabarimala)',
        description:
          'Scenic hill-and-forest drive to Erumeli and Nilakkal / Pamba base drop for Lord Ayyappa pilgrimage.',
      },
      {
        day: 3,
        title: 'Chottanikkara & Guruvayur',
        description:
          'Morning visit to Chottanikkara Devi Temple en route to Guruvayur for serene evening Deeparadhana darshan.',
      },
      {
        day: 4,
        title: 'Guruvayur Morning Darshan & Return',
        description:
          'Early Nirmalyam darshan and Mammiyoor Temple prayers before return drop at Kochi, Thrissur, or Trivandrum.',
      },
    ],
    inclusions: [
      'Private AC vehicle with Kerala hill-route driver',
      'Early-morning pickup alignment for Nirmalyam darshan',
      'Clean vegetarian dining halts & luggage care',
    ],
    exclusions: [
      'Nilakkal–Pamba shuttle bus tickets',
      'Meals & stay unless Cab + Hotel is selected',
    ],
    active: true,
  },
  {
    id: 'pkg-kamakhya-assam',
    code: 'ST-E02',
    title: 'Kamakhya Shakti Peeth & Guwahati',
    region: 'East India',
    states: 'Assam',
    duration: '3 Days / 2 Nights',
    days: 3,
    nights: 2,
    distanceKm: 280,
    pricePerPersonInr: 0,
    vehicleBaseFareInr: 0,
    recommendedVehicleId: 'suv',
    bestSeason: 'Oct – Apr',
    nextDepartures: ['2027-01-21', '2027-02-08', '2027-02-22'],
    imageUrl: '/src/assets/images/temple_kamakhya_assam_1798104132193.jpg',
    imageAlt: 'Sacred white-and-terracotta dome of Kamakhya Temple atop lush green Nilachal Hill in Assam',
    summary:
      'Visit one of India’s most sacred Shakti Peeths atop Nilachal Hill alongside Umananda Island Temple, Navagraha Temple, and the mighty Brahmaputra.',
    temples: [
      'Maa Kamakhya Shakti Peeth, Nilachal Hill',
      'Bhubaneshwari & Bagalamukhi Temples',
      'Umananda Island Shiva Temple (Brahmaputra)',
      'Navagraha Temple, Chitrachal Hill',
      'Basistha Ashram & Balaji Temple, Guwahati',
    ],
    itinerary: [
      {
        day: 1,
        title: 'Guwahati Arrival & Brahmaputra Evening',
        description:
          'Pickup from Guwahati Airport/Station. Visit Tirupati Balaji Temple and peaceful evening by the Brahmaputra riverfront.',
      },
      {
        day: 2,
        title: 'Maa Kamakhya & Navagraha Darshan',
        description:
          'Early ascent up Nilachal Hill for Maa Kamakhya darshan, followed by Bhubaneshwari viewpoint and Navagraha Temple.',
      },
      {
        day: 3,
        title: 'Umananda Island, Basistha & Departure',
        description:
          'Morning ferry point drop for Umananda Shiva Temple and Basistha Ashram before airport or station transfer.',
      },
    ],
    inclusions: [
      'Private AC vehicle for all 3 days',
      'Experienced Northeast hill-road chauffeur',
      'Direct pickup & drop at Guwahati Airport/Station',
    ],
    exclusions: [
      'Brahmaputra river ferry & special darshan tickets',
      'Meals & stay unless Cab + Hotel is selected',
    ],
    active: true,
  },
  {
    id: 'pkg-thanjavur-navagraha',
    code: 'ST-S05',
    title: 'Thanjavur Brihadeeswarar & Navagraha',
    region: 'South India',
    states: 'Tamil Nadu',
    duration: '3 Days / 2 Nights',
    days: 3,
    nights: 2,
    distanceKm: 640,
    pricePerPersonInr: 0,
    vehicleBaseFareInr: 0,
    recommendedVehicleId: 'suv',
    bestSeason: 'Oct – Mar',
    nextDepartures: ['2027-01-15', '2027-02-01', '2027-02-15'],
    imageUrl: '/src/assets/images/temple_brihadeeswarar_1798104132511.jpg',
    imageAlt: 'UNESCO heritage Brihadeeswarar granite vimana tower glowing in warm golden sunlight in Thanjavur',
    summary:
      'Journey through the Chola temple heartland covering UNESCO Brihadeeswarar Temple, Chidambaram Nataraja, and all nine sacred Navagraha temples.',
    temples: [
      'Brihadeeswarar (Big Temple), Thanjavur',
      'All 9 Navagraha Temples around Kumbakonam',
      'Airavatesvara Temple, Darasuram',
      'Thillai Nataraja Temple, Chidambaram',
      'Vaitheeswaran Koil & Swamimalai',
    ],
    itinerary: [
      {
        day: 1,
        title: 'Thanjavur Big Temple & Darasuram',
        description:
          'Pickup from Trichy / Chennai / Thanjavur. Visit the majestic Brihadeeswarar Temple and UNESCO Airavatesvara Temple.',
      },
      {
        day: 2,
        title: 'Navagraha Temple Circuit (Part 1 & 2)',
        description:
          'Well-paced morning and evening route covering Suryanar Koil, Thingaloor, Alangudi, Thirunageswaram, Kanchanoor, and Thirunallar.',
      },
      {
        day: 3,
        title: 'Vaitheeswaran Koil, Chidambaram & Return',
        description:
          'Complete remaining Navagraha shrines (Keezhaperumpallam, Thiruvengadu, Vaitheeswaran Koil) and Chidambaram Nataraja Temple before return.',
      },
    ],
    inclusions: [
      'Private AC vehicle for all 3 days',
      'Chauffeur versed in exact Navagraha temple opening hours',
      'Elder-friendly breaks & pure vegetarian meal stops',
    ],
    exclusions: [
      'Temple archana & special-entry tickets',
      'Meals & stay unless Cab + Hotel is selected',
    ],
    active: true,
  },
  {
    id: 'pkg-mookambika-udupi',
    code: 'ST-S06',
    title: 'Kollur Mookambika, Udupi & Sringeri',
    region: 'South India',
    states: 'Karnataka',
    duration: '4 Days / 3 Nights',
    days: 4,
    nights: 3,
    distanceKm: 720,
    pricePerPersonInr: 0,
    vehicleBaseFareInr: 0,
    recommendedVehicleId: 'suv',
    bestSeason: 'Oct – May',
    nextDepartures: ['2027-01-17', '2027-02-03', '2027-02-17'],
    imageUrl: '/src/assets/images/temple_mookambika_udupi_1798104529595.jpg',
    imageAlt: 'Traditional terracotta-tiled coastal Karnataka temple complex with glowing brass lamps and misty Western Ghats hills',
    summary:
      'Serene coastal Karnataka and Malnad pilgrimage uniting Kollur Mookambika Devi, Udupi Sri Krishna, Murudeshwar Shiva, and Sringeri Sharadamba.',
    temples: [
      'Sri Mookambika Temple, Kollur',
      'Udupi Sri Krishna Matha & Anantheshwara',
      'Sringeri Sharada Peetham & Vidyashankara',
      'Murudeshwar Shiva Temple (optional coast stop)',
      'Dharmasthala Manjunatha & Kukke Subramanya',
    ],
    itinerary: [
      {
        day: 1,
        title: 'Mangalore Arrival & Udupi Sri Krishna',
        description:
          'Pickup from Mangalore Airport/Station. Visit Sri Krishna Matha in Udupi and peaceful evening darshan at Malpe coast.',
      },
      {
        day: 2,
        title: 'Kollur Mookambika Devi Darshan',
        description:
          'Morning hill-foothill drive to Kollur for Mookambika Devi darshan surrounded by Western Ghats forest mist.',
      },
      {
        day: 3,
        title: 'Sringeri Sharada Peetham',
        description:
          'Scenic Agumbe ghat climb to Sringeri along the Tunga River to visit Sharadamba and Vidyashankara temples.',
      },
      {
        day: 4,
        title: 'Return Drop via Dharmasthala / Mangalore',
        description:
          'Optional morning shrine stop followed by smooth highway return to Mangalore or home city.',
      },
    ],
    inclusions: [
      'Private AC vehicle for all 4 days',
      'Experienced Karnataka ghat-road chauffeur',
      'Pure vegetarian dining halts & elder-friendly pacing',
    ],
    exclusions: [
      'Special seva / archana tickets',
      'Meals & stay unless Cab + Hotel is selected',
    ],
    active: true,
  },
  {
    id: 'pkg-velankanni-nagore',
    code: 'ST-S07',
    title: 'Velankanni, Nagore & Karaikal',
    region: 'South India',
    states: 'Tamil Nadu',
    duration: '2 Days / 1 Night',
    days: 2,
    nights: 1,
    distanceKm: 520,
    pricePerPersonInr: 0,
    vehicleBaseFareInr: 0,
    recommendedVehicleId: 'sedan',
    bestSeason: 'Year-round',
    nextDepartures: ['2027-01-11', '2027-01-25', '2027-02-08'],
    imageUrl: '/src/assets/images/temple_velankanni_nagore_1798104529245.jpg',
    imageAlt: 'Sunlit white coastal Basilica spire of Velankanni rising beside palm trees and turquoise shoreline in Tamil Nadu',
    summary:
      'Peaceful interfaith coastal pilgrimage along the Bay of Bengal visiting Our Lady of Good Health in Velankanni, Nagore Dargah, and Karaikal.',
    temples: [
      'Basilica of Our Lady of Good Health, Velankanni',
      'Morning Star Church & Velankanni Beach',
      'Nagore Dargah (Hazrat Syed Shahul Hameed)',
      'Thirunallar Saneeswaran Temple, Karaikal',
      'Kaveripoompattinam & Tranquebar Coast',
    ],
    itinerary: [
      {
        day: 1,
        title: 'Arrival & Velankanni Basilica Prayers',
        description:
          'Doorstep pickup with scenic drive to Velankanni for Main Basilica prayers, Rosary Church, and serene evening seashore walk.',
      },
      {
        day: 2,
        title: 'Nagore, Karaikal & Return',
        description:
          'Morning visit to Nagore Dargah and Thirunallar Saneeswaran Temple in Karaikal before smooth evening return drop.',
      },
    ],
    inclusions: [
      'Private sanitized AC vehicle for both days',
      'Courteous Tamil Nadu coastal-route chauffeur',
      'Flexible early-morning & family rest stops',
    ],
    exclusions: ['Offerings & meals unless Cab + Hotel is selected'],
    active: true,
  },
  {
    id: 'pkg-kanchi-tiruvannamalai',
    code: 'ST-S08',
    title: 'Kanchipuram, Thiruvannamalai & Vellore',
    region: 'South India',
    states: 'Tamil Nadu',
    duration: '3 Days / 2 Nights',
    days: 3,
    nights: 2,
    distanceKm: 540,
    pricePerPersonInr: 0,
    vehicleBaseFareInr: 0,
    recommendedVehicleId: 'suv',
    bestSeason: 'Oct – Mar',
    nextDepartures: ['2027-01-16', '2027-01-31', '2027-02-14'],
    imageUrl: '/src/assets/images/temple_tiruvannamalai_kanchi_1798104530952.jpg',
    imageAlt: 'Towering carved gopuram of Arunachaleswarar Temple framed by palms beneath sacred Arunachala hill in Thiruvannamalai',
    summary:
      'Visit ancient Pallava silk-city shrines of Kanchipuram, the sacred Agni Stalam of Arunachaleswarar in Thiruvannamalai, and Vellore Golden Temple.',
    temples: [
      'Kamakshi Amman & Ekambareswarar, Kanchipuram',
      'Varadaraja Perumal & Kailasanathar Temples',
      'Arunachaleswarar Temple & Girivalam Path, Thiruvannamalai',
      'Sri Ramana Maharshi Ashram',
      'Sripuram Mahalakshmi Golden Temple, Vellore',
    ],
    itinerary: [
      {
        day: 1,
        title: 'Kanchipuram Sacred Temples',
        description:
          'Morning pickup from Chennai/home city to cover Kamakshi Amman, Ekambareswarar, Varadaraja Perumal, and Kailasanathar shrines.',
      },
      {
        day: 2,
        title: 'Thiruvannamalai Arunachaleswarar',
        description:
          'Drive to Thiruvannamalai for Arunachaleswarar darshan, peaceful Sri Ramana Ashram visit, and optional Girivalam circuit.',
      },
      {
        day: 3,
        title: 'Vellore Golden Temple & Return',
        description:
          'Morning visit to shimmering Sripuram Mahalakshmi Golden Temple before relaxed return drop.',
      },
    ],
    inclusions: [
      'Private AC vehicle for all 3 days',
      'Chauffeur familiar with temple timings & Girivalam traffic',
      'Early-morning Pournami darshan pickup available',
    ],
    exclusions: [
      'Special darshan & archana tickets',
      'Meals & stay unless Cab + Hotel is selected',
    ],
    active: true,
  },
  {
    id: 'pkg-thiruvannamalai-all-shrines',
    code: 'ST-S10',
    title: 'Thiruvannamalai Complete Darshan & Girivalam',
    region: 'South India',
    states: 'Tamil Nadu',
    duration: '2 Days / 1 Night',
    days: 2,
    nights: 1,
    distanceKm: 420,
    pricePerPersonInr: 0,
    vehicleBaseFareInr: 0,
    recommendedVehicleId: 'suv',
    bestSeason: 'Year-round · Pournami',
    nextDepartures: ['2027-01-19', '2027-02-02', '2027-02-17'],
    imageUrl: '/src/assets/images/thiruvannamalai_girivalam_1798264462834.jpg',
    imageAlt: 'Sacred Girivalam stone path and glowing Ashta Lingam shrine below Arunachala hill in Thiruvannamalai at dusk',
    summary:
      'Complete spiritual tour covering Sri Arunachaleswarar Temple, all 8 Girivalam Ashta Lingams, Adi Annamalai, Pachaiamman Temple, sacred caves, and renowned saints’ ashrams.',
    temples: [
      'Sri Arunachaleswarar & Unnamalai Amman Temple (Agni Stalam)',
      'Indra Lingam, Agni Lingam, Yama Lingam & Niruthi Lingam',
      'Varuna Lingam, Vayu Lingam, Kubera Lingam & Esanya Lingam',
      'Sri Adi Annamalai Temple & Sri Pachaiamman Temple',
      'Sri Ramana Maharshi Ashram, Virupaksha & Skandashram Caves',
      'Sri Seshadri Swamigal Ashram & Yogi Ramsuratkumar Ashram',
      'Sri Bootha Narayanan & Durga Amman Temples',
    ],
    itinerary: [
      {
        day: 1,
        title: 'Arunachaleswarar Temple & Sacred Ashrams',
        description:
          'Early arrival for Sri Arunachaleswarar and Unnamalai Amman darshan. Visit Sri Ramana Maharshi Ashram, Seshadri Swamigal Ashram, Yogi Ramsuratkumar Ashram, and optional climb to Virupaksha & Skandashram caves.',
      },
      {
        day: 2,
        title: 'Girivalam Ashta Lingams & Adi Annamalai',
        description:
          'Calm morning or Pournami Girivalam circuit covering all 8 Ashta Lingams (Indra, Agni, Yama, Niruthi, Varuna, Vayu, Kubera, Esanya), Sri Adi Annamalai Temple, Pachaiamman Temple, and Bootha Narayanan Temple before return drop.',
      },
    ],
    inclusions: [
      'Private AC vehicle from Chennai, Bengaluru, Salem, or any city',
      'Driver experienced with Girivalam route & Pournami crowd zones',
      'Early-morning & full-moon Pournami pickup flexibility',
    ],
    exclusions: [
      'Special darshan & abhishekam tickets',
      'Meals & stay unless Cab + Hotel is selected',
    ],
    active: true,
  },
  {
    id: 'pkg-mantralayam-srisailam',
    code: 'ST-S09',
    title: 'Mantralayam, Srisailam & Ahobilam',
    region: 'South India',
    states: 'Andhra Pradesh · Telangana',
    duration: '4 Days / 3 Nights',
    days: 4,
    nights: 3,
    distanceKm: 980,
    pricePerPersonInr: 0,
    vehicleBaseFareInr: 0,
    recommendedVehicleId: 'suv',
    bestSeason: 'Oct – Mar',
    nextDepartures: ['2027-01-20', '2027-02-07', '2027-02-21'],
    imageUrl: '/src/assets/images/temple_srisailam_mantralayam_1798104531083.jpg',
    imageAlt: 'Ancient stone Mallikarjuna Jyotirlinga temple perched atop green Nallamala hills overlooking the winding Krishna river',
    summary:
      'Combine Sri Raghavendra Swamy Brindavan at Mantralayam, the Jyotirlinga & Shakti Peeth of Srisailam, and the sacred Nava Narasimha hills of Ahobilam.',
    temples: [
      'Sri Raghavendra Swamy Mutt, Mantralayam',
      'Panchamukhi Anjaneya Cave Temple',
      'Mallikarjuna Jyotirlinga & Bhramaramba Devi, Srisailam',
      'Pathala Ganga & Sakshi Ganapathi',
      'Ahobilam Nava Narasimha Temples',
    ],
    itinerary: [
      {
        day: 1,
        title: 'Arrival & Mantralayam Darshan',
        description:
          'Drive to Mantralayam on the Tungabhadra river for Sri Raghavendra Swamy Brindavan and Panchamukhi Anjaneya darshan.',
      },
      {
        day: 2,
        title: 'Nallamala Drive to Srisailam',
        description:
          'Scenic forest climb into Srisailam for evening darshan at Sakshi Ganapathi and Mallikarjuna Jyotirlinga.',
      },
      {
        day: 3,
        title: 'Bhramaramba Devi & Ahobilam',
        description:
          'Morning prayers at Bhramaramba Devi Shakti Peeth and Pathala Ganga viewpoint, continuing onward to Ahobilam foothills.',
      },
      {
        day: 4,
        title: 'Ahobilam Narasimha Shrines & Return',
        description:
          'Visit Lower & Upper Ahobilam shrines at a comfortable pace before return drop at Hyderabad, Kurnool, or Chennai.',
      },
    ],
    inclusions: [
      'Private AC vehicle for all 4 days',
      'Experienced forest & hill-route chauffeur',
      'Elder-friendly breaks & clean dining stops',
    ],
    exclusions: [
      'Ahobilam local forest jeep & ropeway tickets',
      'Meals & stay unless Cab + Hotel is selected',
    ],
    active: true,
  },
];

export const ADVENTURE_PACKAGES: PilgrimagePackage[] = [
  {
    id: 'adv-munnar-kodaikanal',
    code: 'ST-A01',
    title: 'Munnar & Kodaikanal Hill Drive',
    region: 'South India',
    states: 'Kerala · Tamil Nadu',
    duration: '4 Days / 3 Nights',
    days: 4,
    nights: 3,
    distanceKm: 640,
    pricePerPersonInr: 0,
    vehicleBaseFareInr: 0,
    recommendedVehicleId: 'suv',
    bestSeason: 'Sep – May',
    nextDepartures: ['2027-01-17', '2027-02-07', '2027-02-21'],
    imageUrl: '/src/assets/images/adv_kodaikanal_munnar_1798103763222.jpg',
    imageAlt: 'Winding mountain road through lush misty green tea gardens in Munnar and Kodaikanal',
    summary:
      'Drive through misty tea valleys, winding hill curves, waterfalls, pine forests, and peaceful lakeside viewpoints in the Western Ghats.',
    temples: [
      'Tea Estates & Top Station Viewpoint, Munnar',
      'Mattupetty Dam & Echo Point',
      'Eravikulam National Park',
      'Pillar Rocks, Coaker’s Walk & Pine Forest',
      'Kodaikanal Lake Boating Point',
    ],
    itinerary: [
      {
        day: 1,
        title: 'Scenic Climb to Munnar',
        description: 'Pickup and relaxing ghat drive past waterfalls into green tea plantations.',
      },
      {
        day: 2,
        title: 'Munnar Peaks & Viewpoints',
        description: 'Visit Top Station, Mattupetty Dam, Echo Point, and tea museum.',
      },
      {
        day: 3,
        title: 'Munnar to Kodaikanal Hills',
        description: 'Cross scenic mountain valleys into misty Kodaikanal with evening lake walk.',
      },
      {
        day: 4,
        title: 'Forest Viewpoints & Return',
        description: 'Explore Pillar Rocks, Silver Cascade Falls, and return drive home.',
      },
    ],
    inclusions: ['Private AC vehicle with hill-road driver', 'Sightseeing stops at your own pace'],
    exclusions: ['Entry tickets & boating charges', 'Meals & stay unless requested'],
    active: true,
  },
  {
    id: 'adv-manali-ladakh',
    code: 'ST-A02',
    title: 'Manali, Rohtang & Ladakh Pass',
    region: 'North India',
    states: 'Himachal · Ladakh',
    duration: '7 Days / 6 Nights',
    days: 7,
    nights: 6,
    distanceKm: 1180,
    pricePerPersonInr: 0,
    vehicleBaseFareInr: 0,
    recommendedVehicleId: 'suv',
    bestSeason: 'Jun – Sep',
    nextDepartures: ['2027-06-12', '2027-07-03', '2027-08-14'],
    imageUrl: '/src/assets/images/adv_leh_ladakh_1798103762338.jpg',
    imageAlt: 'Smooth winding Himalayan highway climbing toward snow-capped peaks in Ladakh',
    summary:
      'An unforgettable high-altitude Himalayan road adventure with mountain-experienced chauffeurs across valleys, rivers, and dramatic passes.',
    temples: [
      'Solang Valley & Atal Tunnel, Manali',
      'Jispa & Baralacha La Pass',
      'Pangong Tso & Nubra Valley',
      'Khardung La Viewpoint',
      'Leh Market & Shanti Stupa',
    ],
    itinerary: [
      {
        day: 1,
        title: 'Manali Arrival & Solang Valley',
        description: 'Acclimatize smoothly with local valley views and riverfront evening.',
      },
      {
        day: 2,
        title: 'Atal Tunnel to Jispa',
        description: 'Scenic drive across Lahaul valley into peaceful riverside Jispa.',
      },
      {
        day: 3,
        title: 'High Mountain Passes to Leh',
        description: 'Daytime crossing over Baralacha La and dramatic Ladakh plains.',
      },
      {
        day: 4,
        title: 'Leh Sightseeing & Rest',
        description: 'Easy rest day covering Shanti Stupa, Leh Palace, and local market.',
      },
      {
        day: 5,
        title: 'Khardung La & Nubra Valley',
        description: 'Cross iconic mountain pass into Hunder sand dunes and valley.',
      },
      {
        day: 6,
        title: 'Pangong Lake Excursion',
        description: 'Crystal blue Himalayan lake day visit with scenic return.',
      },
      {
        day: 7,
        title: 'Departure Transfer',
        description: 'Comfortable transfer to Leh Airport for your flight home.',
      },
    ],
    inclusions: ['Mountain-ready SUV / Tempo Traveller', 'Experienced daytime-only hill chauffeur'],
    exclusions: ['Inner-line permits & adventure activity tickets'],
    active: true,
  },
  {
    id: 'adv-coorg-chikmagalur',
    code: 'ST-A03',
    title: 'Coorg, Chikmagalur & Waterfalls',
    region: 'South India',
    states: 'Karnataka',
    duration: '4 Days / 3 Nights',
    days: 4,
    nights: 3,
    distanceKm: 720,
    pricePerPersonInr: 0,
    vehicleBaseFareInr: 0,
    recommendedVehicleId: 'suv',
    bestSeason: 'Sep – Mar',
    nextDepartures: ['2027-01-24', '2027-02-13', '2027-03-06'],
    imageUrl: '/src/assets/images/adv_coorg_chikmagalur_1798103762870.jpg',
    imageAlt: 'Misty coffee estate hills and cascading waterfall viewpoint in Coorg and Chikmagalur',
    summary:
      'Relaxing coffee-estate road trip featuring misty hilltops, forest waterfalls, spice plantations, and family-friendly sunrise drives.',
    temples: [
      'Abbey Falls & Raja’s Seat, Coorg',
      'Dubare Elephant Camp & Nisargadhama',
      'Mandalpatti Hill Jeep Point',
      'Mullayanagiri Peak, Chikmagalur',
      'Hebbe Falls & Coffee Estates',
    ],
    itinerary: [
      {
        day: 1,
        title: 'Arrival & Coorg Waterfalls',
        description: 'Drive to Madikeri for Abbey Falls, coffee estate stop, and Raja’s Seat sunset.',
      },
      {
        day: 2,
        title: 'Mandalpatti & River Adventure',
        description: 'Morning hill viewpoint drive followed by Dubare river camp visit.',
      },
      {
        day: 3,
        title: 'Drive to Chikmagalur Hills',
        description: 'Green estate highway drive arriving for evening hilltop breeze.',
      },
      {
        day: 4,
        title: 'Mullayanagiri Peak & Return',
        description: 'Morning drive to Karnataka’s highest peak before heading back.',
      },
    ],
    inclusions: ['Private AC vehicle with ghat-road driver', 'Flexible family & photo stops'],
    exclusions: ['Forest jeep safari & park entry tickets'],
    active: true,
  },
  {
    id: 'adv-goa-gokarna',
    code: 'ST-A04',
    title: 'Goa & Gokarna Coastal Adventure',
    region: 'West India',
    states: 'Goa · Karnataka',
    duration: '4 Days / 3 Nights',
    days: 4,
    nights: 3,
    distanceKm: 560,
    pricePerPersonInr: 0,
    vehicleBaseFareInr: 0,
    recommendedVehicleId: 'tempo',
    bestSeason: 'Oct – Mar',
    nextDepartures: ['2027-01-30', '2027-02-18', '2027-03-11'],
    imageUrl: '/src/assets/images/adv_goa_gokarna_1798103762854.jpg',
    imageAlt: 'Palm-lined cliffside road overlooking sunny turquoise sea and golden beach in Goa and Gokarna',
    summary:
      'Sunlit coastal highway drive linking golden beach coves, cliff viewpoints, water-sports shores, and relaxed sunset cafes for friends and families.',
    temples: [
      'Om Beach & Half Moon Bay, Gokarna',
      'Mirjan Fort & Coastal Cliffs',
      'Palolem & Colva Beaches, South Goa',
      'Chapora Fort & Aguada Viewpoint',
      'Panaji Heritage Quarter & Cruise Jetty',
    ],
    itinerary: [
      {
        day: 1,
        title: 'Gokarna Beaches & Cliff Views',
        description: 'Visit Om Beach, Kudle Beach, and scenic cliffside sunset spots.',
      },
      {
        day: 2,
        title: 'Coastal Drive to South Goa',
        description: 'Easy seaside highway drive to peaceful Palolem and Agonda shores.',
      },
      {
        day: 3,
        title: 'North Goa Forts & Water Fun',
        description: 'Explore Aguada Fort, Chapora cliffs, beaches, and evening cruise point.',
      },
      {
        day: 4,
        title: 'Panaji & Return Transfer',
        description: 'Relaxed morning coastal stroll before drop at airport or station.',
      },
    ],
    inclusions: ['Private AC car, SUV, or Tempo Traveller', 'Custom beach & cafe stops anytime'],
    exclusions: ['Water-sports tickets & cruise passes'],
    active: true,
  },
  {
    id: 'adv-ooty-coonoor',
    code: 'ST-A05',
    title: 'Ooty, Coonoor & Pykara Lake',
    region: 'South India',
    states: 'Tamil Nadu',
    duration: '3 Days / 2 Nights',
    days: 3,
    nights: 2,
    distanceKm: 340,
    pricePerPersonInr: 0,
    vehicleBaseFareInr: 0,
    recommendedVehicleId: 'suv',
    bestSeason: 'Oct – Jun',
    nextDepartures: ['2027-01-18', '2027-02-06', '2027-02-20'],
    imageUrl: '/src/assets/images/adv_ooty_coonoor_1798104337180.jpg',
    imageAlt: 'Misty Nilgiri hills, emerald tea plantations, and calm reflective Pykara Lake framed by pine trees in Ooty and Coonoor',
    summary:
      'Classic Nilgiris hill getaway winding through tea estates, misty pine lakes, botanical gardens, and scenic ridge viewpoints.',
    temples: [
      'Pykara Lake, Boat House & Waterfalls',
      'Ooty Botanical Garden & Ooty Lake',
      'Doddabetta Peak Viewpoint',
      'Sim’s Park & Dolphin’s Nose, Coonoor',
      'Lamb’s Rock & Nilgiri Tea Factory',
    ],
    itinerary: [
      {
        day: 1,
        title: 'Climb to Ooty & Lake Evening',
        description:
          'Scenic ghat-road climb into Ooty with visits to the Botanical Garden, Tea Factory, and peaceful evening boat ride at Ooty Lake.',
      },
      {
        day: 2,
        title: 'Pykara Lake & Doddabetta Peak',
        description:
          'Morning panoramic drive to Doddabetta Peak followed by pine forest viewpoints, Pykara Waterfalls, and Pykara Lake boating.',
      },
      {
        day: 3,
        title: 'Coonoor Viewpoints & Return',
        description:
          'Explore Sim’s Park, Lamb’s Rock, and Dolphin’s Nose in Coonoor before smooth downhill return transfer.',
      },
    ],
    inclusions: ['Private AC vehicle with Nilgiris ghat-road driver', 'Flexible viewpoint & tea-estate stops'],
    exclusions: ['Toy train, park entry & boating tickets', 'Meals & stay unless Cab + Hotel is selected'],
    active: true,
  },
  {
    id: 'adv-wayanad-edakkal',
    code: 'ST-A06',
    title: 'Wayanad Hills & Edakkal Caves',
    region: 'South India',
    states: 'Kerala',
    duration: '3 Days / 2 Nights',
    days: 3,
    nights: 2,
    distanceKm: 390,
    pricePerPersonInr: 0,
    vehicleBaseFareInr: 0,
    recommendedVehicleId: 'suv',
    bestSeason: 'Sep – May',
    nextDepartures: ['2027-01-23', '2027-02-12', '2027-03-05'],
    imageUrl: '/src/assets/images/adv_wayanad_hills_1798104337100.jpg',
    imageAlt: 'Winding hillside road through emerald Wayanad spice and rainforest valleys under misty Kerala peaks',
    summary:
      'Explore misty rainforest ridges, ancient prehistoric caves, emerald reservoirs, and spice-scented hill roads across Wayanad.',
    temples: [
      'Edakkal Prehistoric Caves',
      'Banasura Sagar Dam & Boating',
      'Pookode Lake & Lakkidi Viewpoint',
      'Soochipara Waterfalls',
      'Chembra Peak Base & Spice Gardens',
    ],
    itinerary: [
      {
        day: 1,
        title: 'Lakkidi Ghat & Pookode Lake',
        description:
          'Arrive via scenic Thamarassery hairpin bends, pause at Lakkidi Viewpoint, and unwind at Pookode Lake and spice estates.',
      },
      {
        day: 2,
        title: 'Edakkal Caves & Soochipara Falls',
        description:
          'Morning trek up to ancient Edakkal Caves followed by lush afternoon visit to Soochipara Waterfalls.',
      },
      {
        day: 3,
        title: 'Banasura Sagar Dam & Return',
        description:
          'Relaxing morning by Banasura Sagar Dam surrounded by Western Ghats peaks before return drive.',
      },
    ],
    inclusions: ['Private AC vehicle with Kerala ghat chauffeur', 'Custom photo & spice-garden stops'],
    exclusions: ['Cave entry, waterfall & boating tickets', 'Meals & stay unless Cab + Hotel is selected'],
    active: true,
  },
  {
    id: 'adv-rishikesh-mussoorie',
    code: 'ST-A07',
    title: 'Rishikesh Rafting & Mussoorie Hills',
    region: 'North India',
    states: 'Uttarakhand',
    duration: '4 Days / 3 Nights',
    days: 4,
    nights: 3,
    distanceKm: 520,
    pricePerPersonInr: 0,
    vehicleBaseFareInr: 0,
    recommendedVehicleId: 'tempo',
    bestSeason: 'Sep – Jun',
    nextDepartures: ['2027-02-14', '2027-03-19', '2027-04-16'],
    imageUrl: '/src/assets/images/adv_rishikesh_mussoorie_1798104337151.jpg',
    imageAlt: 'Turquoise Ganga river with white-water rafting and suspension bridge flowing through green Rishikesh hills toward Mussoorie',
    summary:
      'Pair exhilarating Ganga white-water rafting and riverside cafes in Rishikesh with cool mountain breezes and waterfalls in Mussoorie.',
    temples: [
      'Shivpuri – Rishikesh Ganga Rafting Stretch',
      'Ram Jhula, Laxman Jhula & Triveni Ghat Aarti',
      'Kempty Falls & Company Garden, Mussoorie',
      'Gun Hill Ropeway & Mall Road',
      'Lal Tibba & Camel’s Back Road Viewpoint',
    ],
    itinerary: [
      {
        day: 1,
        title: 'Arrival in Rishikesh & Evening Aarti',
        description:
          'Pickup from Dehradun / Haridwar / Delhi. Explore suspension bridges, riverfront cafes, and serene Triveni Ghat evening aarti.',
      },
      {
        day: 2,
        title: 'River Rafting & Adventure Day',
        description:
          'Transfer to Shivpuri launch point for guided Ganga white-water rafting and optional cliff jumping or zipline sessions.',
      },
      {
        day: 3,
        title: 'Scenic Climb to Mussoorie',
        description:
          'Drive uphill to Mussoorie covering Kempty Falls, Gun Hill ropeway point, and lively evening stroll along Mall Road.',
      },
      {
        day: 4,
        title: 'Lal Tibba Sunrise & Departure',
        description:
          'Morning Himalayan ridge views at Lal Tibba and Camel’s Back Road before drop at Dehradun Airport/Station.',
      },
    ],
    inclusions: ['Private AC SUV or Tempo Traveller for 4 days', 'Hill-road experienced daytime chauffeur'],
    exclusions: ['River rafting, zipline & ropeway activity fees', 'Meals & stay unless Cab + Hotel is selected'],
    active: true,
  },
  {
    id: 'adv-shillong-dawki',
    code: 'ST-A08',
    title: 'Shillong, Cherrapunji & Dawki River',
    region: 'East India',
    states: 'Meghalaya',
    duration: '5 Days / 4 Nights',
    days: 5,
    nights: 4,
    distanceKm: 610,
    pricePerPersonInr: 0,
    vehicleBaseFareInr: 0,
    recommendedVehicleId: 'suv',
    bestSeason: 'Oct – Apr',
    nextDepartures: ['2027-01-25', '2027-02-19', '2027-03-12'],
    imageUrl: '/src/assets/images/adv_shillong_dawki_1798104338737.jpg',
    imageAlt: 'Wooden boats gliding across crystal-clear emerald Dawki river beneath steep green hills and waterfalls in Meghalaya',
    summary:
      'Discover glass-clear Dawki river boating, dramatic Cherrapunji waterfalls, living root bridges, and misty pine lakes across Meghalaya.',
    temples: [
      'Umiam Lake & Shillong Peak',
      'Elephant Falls & Ward’s Lake',
      'Nohkalikai & Seven Sisters Falls, Cherrapunji',
      'Mawsmai Limestone Caves & Living Root Bridge',
      'Crystal-Clear Dawki (Umngot) River & Mawlynnong',
    ],
    itinerary: [
      {
        day: 1,
        title: 'Guwahati to Shillong via Umiam Lake',
        description:
          'Pickup from Guwahati Airport/Station with scenic halt at Umiam Lake before evening leisure in Shillong.',
      },
      {
        day: 2,
        title: 'Shillong to Cherrapunji Waterfalls',
        description:
          'Drive past rolling valleys to Elephant Falls, Nohkalikai Falls, Seven Sisters Falls, and Mawsmai Limestone Caves.',
      },
      {
        day: 3,
        title: 'Cherrapunji Living Root Bridge & Caves',
        description:
          'Guided morning excursion to the iconic living root bridge and tranquil canyon viewpoints.',
      },
      {
        day: 4,
        title: 'Mawlynnong Village & Dawki River',
        description:
          'Visit Asia’s cleanest village Mawlynnong and glide by wooden boat over the crystal-clear Umngot River at Dawki.',
      },
      {
        day: 5,
        title: 'Shillong Morning & Return to Guwahati',
        description:
          'Relaxed return drive through lush Khasi hills for your flight or train from Guwahati.',
      },
    ],
    inclusions: ['Private AC SUV for all 5 days', 'Northeast hill-route experienced chauffeur'],
    exclusions: ['Dawki boating, cave & park entry tickets', 'Meals & stay unless Cab + Hotel is selected'],
    active: true,
  },
  {
    id: 'adv-valparai-athirappilly',
    code: 'ST-A09',
    title: 'Valparai & Athirappilly Falls',
    region: 'South India',
    states: 'Tamil Nadu · Kerala',
    duration: '3 Days / 2 Nights',
    days: 3,
    nights: 2,
    distanceKm: 410,
    pricePerPersonInr: 0,
    vehicleBaseFareInr: 0,
    recommendedVehicleId: 'suv',
    bestSeason: 'Aug – Mar',
    nextDepartures: ['2027-01-19', '2027-02-05', '2027-02-19'],
    imageUrl: '/src/assets/images/adv_valparai_athirappilly_1798104531025.jpg',
    imageAlt: 'Wide cascading Athirappilly waterfalls pouring over dark rock ledges surrounded by emerald rainforest and Valparai hills',
    summary:
      'Drive 40 scenic hairpin bends through emerald Anamalai tea estates, wildlife corridors, and the thundering cascade of Athirappilly Falls.',
    temples: [
      'Aliyar Dam & Monkey Falls',
      'Loam’s Viewpoint & 40 Hairpin Bends',
      'Nallamudi Viewpoint & Balaji Temple, Valparai',
      'Sholayar Dam & Rainforest Drive',
      'Athirappilly & Vazhachal Waterfalls',
    ],
    itinerary: [
      {
        day: 1,
        title: 'Coimbatore / Pollachi to Valparai',
        description:
          'Scenic ascent past Aliyar Dam and Monkey Falls across 40 lush hairpin curves into quiet Valparai tea estates.',
      },
      {
        day: 2,
        title: 'Valparai Viewpoints & Sholayar Forest',
        description:
          'Visit Nallamudi Poonjolai, misty tea bungalows, and tranquil Sholayar Dam backwaters.',
      },
      {
        day: 3,
        title: 'Athirappilly Waterfalls & Return',
        description:
          'Drive through untouched rainforest corridor directly to Athirappilly and Vazhachal Falls before return drop.',
      },
    ],
    inclusions: ['Private AC SUV with forest-ghat chauffeur', 'Daytime wildlife-safe driving pace'],
    exclusions: ['Forest check-post & waterfall entry fees', 'Meals & stay unless Cab + Hotel is selected'],
    active: true,
  },
  {
    id: 'adv-spiti-chitkul',
    code: 'ST-A10',
    title: 'Spiti Valley & Chitkul Circuit',
    region: 'North India',
    states: 'Himachal Pradesh',
    duration: '7 Days / 6 Nights',
    days: 7,
    nights: 6,
    distanceKm: 1080,
    pricePerPersonInr: 0,
    vehicleBaseFareInr: 0,
    recommendedVehicleId: 'suv',
    bestSeason: 'May – Oct',
    nextDepartures: ['2027-05-24', '2027-06-14', '2027-09-06'],
    imageUrl: '/src/assets/images/adv_spiti_chitkul_1798104529898.jpg',
    imageAlt: 'Rugged sunlit golden canyon cliffs beside turquoise mountain river and whitewashed cliffside monastery in Spiti Valley',
    summary:
      'Epic Trans-Himalayan road trip across Chitkul village, rugged Kinnaur gorges, cliffside Key Monastery, turquoise rivers, and high mountain passes.',
    temples: [
      'Narkanda & Sangla Valley',
      'Chitkul (Last Village on Indo-Tibet Border)',
      'Nako Lake & Tabo Monastery',
      'Key Monastery & Kibber Village, Kaza',
      'Chandratal Lake & Kunzum Pass (seasonal)',
    ],
    itinerary: [
      {
        day: 1,
        title: 'Shimla / Chandigarh to Narkanda',
        description:
          'Comfortable mountain start rising through pine valleys and apple orchards to Narkanda.',
      },
      {
        day: 2,
        title: 'Sangla Valley & Chitkul',
        description:
          'Scenic Baspa riverside drive into picturesque wooden-home village Chitkul.',
      },
      {
        day: 3,
        title: 'Kinnaur to Nako Lake',
        description:
          'Cross dramatic Himalayan rock corridors to serene high-altitude Nako village.',
      },
      {
        day: 4,
        title: 'Tabo Monastery to Kaza',
        description:
          'Visit ancient Tabo Monastery and Dhankar cliffs arriving at Spiti hub Kaza.',
      },
      {
        day: 5,
        title: 'Key Monastery, Kibber & Hikkim',
        description:
          'Explore cliffside Key Monastery, Chicham Bridge, and high-altitude village post office.',
      },
      {
        day: 6,
        title: 'Kunzum Pass & Chandratal / Kalpa',
        description:
          'Cross dramatic passes toward alpine lake views or return scenic halt via Kalpa.',
      },
      {
        day: 7,
        title: 'Return Transfer to Manali / Chandigarh',
        description:
          'Safe daytime mountain descent with evening airport or station drop.',
      },
    ],
    inclusions: ['Mountain-ready AC SUV / Tempo Traveller', 'Experienced high-altitude daytime chauffeur'],
    exclusions: ['Inner-line permits & monastery/park tickets', 'Meals & stay unless Cab + Hotel is selected'],
    active: true,
  },
  {
    id: 'adv-lonavala-mahabaleshwar',
    code: 'ST-A11',
    title: 'Lonavala & Mahabaleshwar Hills',
    region: 'West India',
    states: 'Maharashtra',
    duration: '3 Days / 2 Nights',
    days: 3,
    nights: 2,
    distanceKm: 490,
    pricePerPersonInr: 0,
    vehicleBaseFareInr: 0,
    recommendedVehicleId: 'sedan',
    bestSeason: 'Jun – Feb',
    nextDepartures: ['2027-01-22', '2027-02-11', '2027-02-26'],
    imageUrl: '/src/assets/images/adv_lonavala_mahabaleshwar_1798104531239.jpg',
    imageAlt: 'Lush green Sahyadri mountain cliffs with ribbons of waterfalls cascading into misty Lonavala and Mahabaleshwar valleys',
    summary:
      'Easy Sahyadri hill escape blending misty waterfall cliffs, Bhushi Dam, ancient forts, Venna Lake boating, and Panchgani strawberry farms.',
    temples: [
      'Tiger’s Leap & Lion’s Point, Lonavala',
      'Bhushi Dam & Karla Caves',
      'Table Land & Mapro Garden, Panchgani',
      'Arthur’s Seat & Elephant’s Head Point',
      'Venna Lake Boating & Pratapgad Fort',
    ],
    itinerary: [
      {
        day: 1,
        title: 'Mumbai / Pune to Lonavala',
        description:
          'Expressway pickup and relaxed exploration of Tiger’s Leap, Bhushi Dam, and Karla Buddhist Caves.',
      },
      {
        day: 2,
        title: 'Panchgani & Mahabaleshwar',
        description:
          'Drive to Table Land plateau, Mapro Garden, strawberry farms, and sunset boating at Venna Lake.',
      },
      {
        day: 3,
        title: 'Viewpoints, Pratapgad & Return',
        description:
          'Morning valley vistas from Arthur’s Seat and Pratapgad Fort before smooth highway return.',
      },
    ],
    inclusions: ['Private AC sedan/SUV for all 3 days', 'Experienced Sahyadri ghat chauffeur'],
    exclusions: ['Boating, cave & viewpoint entry tickets', 'Meals & stay unless Cab + Hotel is selected'],
    active: true,
  },
  {
    id: 'adv-darjeeling-tsomgo',
    code: 'ST-A12',
    title: 'Darjeeling, Gangtok & Tsomgo Lake',
    region: 'East India',
    states: 'West Bengal · Sikkim',
    duration: '5 Days / 4 Nights',
    days: 5,
    nights: 4,
    distanceKm: 560,
    pricePerPersonInr: 0,
    vehicleBaseFareInr: 0,
    recommendedVehicleId: 'suv',
    bestSeason: 'Oct – May',
    nextDepartures: ['2027-02-02', '2027-03-08', '2027-04-05'],
    imageUrl: '/src/assets/images/adv_darjeeling_tsomgo_1798104531755.jpg',
    imageAlt: 'Glacial emerald Tsomgo Lake reflecting snow-capped Kanchenjunga Himalayan peaks with prayer flags in Sikkim and Darjeeling',
    summary:
      'Witness Kanchenjunga sunrise over Tiger Hill, lush Darjeeling tea gardens, vibrant Gangtok monasteries, and glacial blue Tsomgo Lake.',
    temples: [
      'Tiger Hill Sunrise & Batasia Loop, Darjeeling',
      'Happy Valley Tea Estate & Peace Pagoda',
      'MG Marg & Rumtek Monastery, Gangtok',
      'Glacial Tsomgo (Changu) Lake',
      'Baba Harbhajan Mandir & Nathula Viewpoint',
    ],
    itinerary: [
      {
        day: 1,
        title: 'Bagdogra / NJP to Darjeeling',
        description:
          'Scenic winding hill climb past tea terraces into Darjeeling for relaxed Mall Road evening.',
      },
      {
        day: 2,
        title: 'Tiger Hill Sunrise & Darjeeling Tour',
        description:
          'Pre-dawn Kanchenjunga sunrise, Batasia Loop, tea estate tasting, and Japanese Peace Pagoda.',
      },
      {
        day: 3,
        title: 'Teesta River Drive to Gangtok',
        description:
          'Follow the turquoise Teesta river valley up to Sikkim’s clean mountain capital Gangtok.',
      },
      {
        day: 4,
        title: 'Tsomgo Lake & Mountain Excursion',
        description:
          'Alpine drive to shimmering glacial Tsomgo Lake and Baba Mandir with optional snow viewpoints.',
      },
      {
        day: 5,
        title: 'Gangtok Morning & Return Transfer',
        description:
          'Peaceful monastery stop followed by comfortable drive down to Bagdogra Airport or NJP Station.',
      },
    ],
    inclusions: ['Private mountain-ready SUV for all 5 days', 'Experienced Sikkim & Darjeeling chauffeur'],
    exclusions: ['Protected-area permits, ropeway & toy train tickets', 'Meals & stay unless Cab + Hotel is selected'],
    active: true,
  },
];

export const EXTRA_ADVENTURE_ROUTES = [
  {
    id: 'ext-adv-yercaud',
    name: 'Yercaud Hills & Hogenakkal Falls',
    region: 'South India' as const,
    states: 'Tamil Nadu',
    duration: '2 Days',
    recommendedVehicleId: 'sedan' as const,
  },
  {
    id: 'ext-adv-kasol',
    name: 'Kasol, Tosh & Tirthan Valley',
    region: 'North India' as const,
    states: 'Himachal Pradesh',
    duration: '4 Days',
    recommendedVehicleId: 'suv' as const,
  },
  {
    id: 'ext-adv-rajasthan',
    name: 'Jaisalmer Desert & Udaipur Lakes',
    region: 'West India' as const,
    states: 'Rajasthan',
    duration: '5 Days',
    recommendedVehicleId: 'suv' as const,
  },
  {
    id: 'ext-adv-araku',
    name: 'Araku Valley & Borra Caves',
    region: 'East India' as const,
    states: 'Andhra Pradesh',
    duration: '3 Days',
    recommendedVehicleId: 'suv' as const,
  },
];

export const GROUP_PACKAGES: PilgrimagePackage[] = [
  {
    id: 'grp-joint-family-yatra',
    code: 'ST-G01',
    title: 'Joint Family Temple & Holiday Yatra',
    region: 'South India',
    states: '12–25 Passengers',
    duration: 'Flexible · Multi-Day',
    days: 4,
    nights: 3,
    distanceKm: 900,
    pricePerPersonInr: 0,
    vehicleBaseFareInr: 0,
    recommendedVehicleId: 'tempo',
    bestSeason: 'Year-round',
    nextDepartures: ['2027-01-16', '2027-02-07', '2027-02-21'],
    imageUrl: '/src/assets/images/group_family_yatra_1798104759489.jpg',
    imageAlt: 'Happy multi-generational Indian family standing together beside a spotless white Tempo Traveller near a South Indian temple',
    summary:
      'Keep grandparents, parents, and children travelling together comfortably in spacious AC Tempo Travellers or Mini Buses with elder-friendly halts.',
    temples: [
      'Spacious push-back seats with extra legroom',
      'Senior-friendly gentle driving & frequent rest stops',
      'Overhead & rear luggage space for the whole family',
      'Custom temple darshan, wedding, or hill-station plans',
      'Direct doorstep pickup & drop for every household',
    ],
    itinerary: [
      {
        day: 1,
        title: 'Custom Group Pickup & Departure',
        description:
          'Single coordinated departure from your home, station, or airport with spotless AC vehicle ready ahead of schedule.',
      },
      {
        day: 2,
        title: 'Flexible Sightseeing & Darshan Stops',
        description:
          'Travel at your family’s own comfortable pace with verified pure-vegetarian dining stops and clean restroom breaks.',
      },
      {
        day: 3,
        title: 'Relaxed Return Journey',
        description:
          'Zero luggage juggling or splitting into separate cabs—arrive back together refreshed and on time.',
      },
    ],
    inclusions: ['Private AC Tempo Traveller or Mini Bus', 'Patient, family-experienced chauffeur'],
    exclusions: ['Temple tickets, tolls & parking (shared clearly on quote)'],
    active: true,
  },
  {
    id: 'grp-corporate-retreat',
    code: 'ST-G02',
    title: 'Corporate Offsite & Team Retreat',
    region: 'South India',
    states: '12–45 Passengers',
    duration: '1–5 Days Custom',
    days: 3,
    nights: 2,
    distanceKm: 600,
    pricePerPersonInr: 0,
    vehicleBaseFareInr: 0,
    recommendedVehicleId: 'coach',
    bestSeason: 'Year-round',
    nextDepartures: ['2027-01-19', '2027-02-12', '2027-03-05'],
    imageUrl: '/src/assets/images/group_corporate_retreat_1798104760195.jpg',
    imageAlt: 'Indian corporate team arriving together beside a modern white executive mini-coach outside a green hillside resort',
    summary:
      'Punctual executive mini-coaches, Urbania vans, and coordinated fleet shuttles for annual offsites, conferences, and client delegations.',
    temples: [
      'Executive AC push-back seating & phone charging points',
      'Multi-vehicle coordination with central dispatch contact',
      'On-time airport, office campus & resort transfers',
      'Clean PA microphone setup for team announcements',
      'Itemized corporate billing & GST-ready documentation',
    ],
    itinerary: [
      {
        day: 1,
        title: 'Office / Airport Pickup & Resort Transfer',
        description:
          'Coordinated reporting at your office campus or airport terminal with punctual highway transit to your retreat venue.',
      },
      {
        day: 2,
        title: 'Team Outing & Conference Shuttles',
        description:
          'Dedicated standby vehicle support for local team activities, sightseeing drives, or evening gala venues.',
      },
      {
        day: 3,
        title: 'Return Transfer & Drop',
        description:
          'Smooth return aligned to checkout and flight/train departure times.',
      },
    ],
    inclusions: ['Modern AC Urbania / Mini Bus / Luxury Coach', 'Uniformed, courteous professional chauffeur'],
    exclusions: ['Resort stay, entry passes & custom event permits'],
    active: true,
  },
  {
    id: 'grp-college-school-tour',
    code: 'ST-G03',
    title: 'College & School Educational Tour',
    region: 'South India',
    states: '25–45 Passengers',
    duration: '2–7 Days Custom',
    days: 4,
    nights: 3,
    distanceKm: 750,
    pricePerPersonInr: 0,
    vehicleBaseFareInr: 0,
    recommendedVehicleId: 'coach',
    bestSeason: 'Year-round',
    nextDepartures: ['2027-01-24', '2027-02-15', '2027-03-10'],
    imageUrl: '/src/assets/images/group_college_tour_1798104758307.jpg',
    imageAlt: 'Smiling Indian college students walking beside a modern white AC tourist coach at a scenic sunlit mountain viewpoint',
    summary:
      'Safe, GPS-tracked AC tourist coaches with experienced dual-driver options for college excursions, industrial visits, and heritage school tours.',
    temples: [
      'Air-suspension AC coaches (25 / 35 / 45 Seater)',
      'Two-driver safety option for overnight highway runs',
      'First-aid kit, PA microphone & full luggage bays',
      'Trusted for hill stations, heritage sites & IV tours',
      'Regular live trip coordination with faculty coordinators',
    ],
    itinerary: [
      {
        day: 1,
        title: 'Campus Assembly & Departure',
        description:
          'Early campus reporting with thorough vehicle inspection and luggage loading before smooth highway departure.',
      },
      {
        day: 2,
        title: 'Sightseeing / Industrial Visit Schedule',
        description:
          'Well-timed transfers across scheduled monuments, museums, campuses, or hill-station viewpoints.',
      },
      {
        day: 3,
        title: 'Safe Return to Campus',
        description:
          'Strict speed and safety discipline bringing every student and faculty member comfortably back to campus.',
      },
    ],
    inclusions: ['Inspected AC Tourist Coach with PA mic', 'Experienced long-route highway drivers'],
    exclusions: ['Student entry tickets & accommodation unless requested'],
    active: true,
  },
  {
    id: 'grp-wedding-convoy',
    code: 'ST-G04',
    title: 'Wedding Guest & Event Convoy',
    region: 'South India',
    states: '10–100+ Guests',
    duration: 'Event Day / Multi-Day',
    days: 2,
    nights: 1,
    distanceKm: 300,
    pricePerPersonInr: 0,
    vehicleBaseFareInr: 0,
    recommendedVehicleId: 'coach',
    bestSeason: 'Year-round',
    nextDepartures: ['2027-01-22', '2027-02-14', '2027-03-01'],
    imageUrl: '/src/assets/images/group_wedding_convoy_1798104760705.jpg',
    imageAlt: 'Coordinated fleet of spotless white sedans, SUVs, and AC tourist coach lined up at a marigold-decorated Indian wedding venue',
    summary:
      'Seamless guest transportation mixing spotless white sedans, SUVs, Tempo Travellers, and coaches for weddings, receptions, and family celebrations.',
    temples: [
      'Matching pearl-white fleet for bridal & family entry',
      'Dedicated airport & railway station guest pickups',
      'Continuous hotel-to-mandapam shuttle loops',
      'Central vehicle supervisor for stress-free timing',
      'Custom decoration coordination on request',
    ],
    itinerary: [
      {
        day: 1,
        title: 'Guest Arrivals & Hotel Transfers',
        description:
          'Punctual pickups timed to every flight and train arrival, welcoming your relatives smoothly to their hotels.',
      },
      {
        day: 2,
        title: 'Ceremony Shuttles & Return Drops',
        description:
          'Coordinated cars and coaches moving guests effortlessly between hotels, wedding venue, and return stations.',
      },
    ],
    inclusions: ['Custom mix of Sedans, SUVs, Tempos & Coaches', 'Punctual uniformed drivers'],
    exclusions: ['Fresh flower decoration charges if requested'],
    active: true,
  },
];

export const PARTY_PACKAGES: PilgrimagePackage[] = [
  {
    id: 'party-goa-nightlife',
    code: 'ST-P01',
    title: 'Goa Beach Clubs, Baga & Sunset Cruise',
    region: 'West India',
    states: 'North & South Goa',
    duration: '4 Days / 3 Nights',
    days: 4,
    nights: 3,
    distanceKm: 650,
    pricePerPersonInr: 0,
    vehicleBaseFareInr: 0,
    recommendedVehicleId: 'suv',
    bestSeason: 'Oct – Mar',
    nextDepartures: ['2027-01-16', '2027-01-30', '2027-02-13'],
    imageUrl: '/src/assets/images/party_goa_nightlife_1798264600181.jpg',
    imageAlt: 'Lively beach shack lounge in North Goa at twilight glowing with warm string lights along the palm-lined shore',
    summary:
      'Private AC cab or Tempo Traveller for friends heading to North Goa beach clubs, Baga & Tito’s Lane nightlife, Mandovi sunset cruise, Fort Aguada, and Palolem chill-out cafes.',
    temples: [
      'Baga, Calangute & Tito’s Lane Nightlife',
      'Anjuna Curlies, Vagator & Thalassa Sunset Point',
      'Mandovi River Sunset Party Cruise',
      'Fort Aguada, Candolim & Sinquerim Beach',
      'South Goa Palolem, Cola & Agonda Beach Cafes',
    ],
    itinerary: [
      {
        day: 1,
        title: 'Arrival & North Goa Sunset Lounge',
        description:
          'Pickup from Mopa/Dabolim Airport or station. Check-in and evening drop at Candolim, Calangute, and Baga beach shacks.',
      },
      {
        day: 2,
        title: 'Anjuna, Vagator & Club Night',
        description:
          'Daytime beach hopping and Fort Aguada views followed by sunset at Vagator cliffside lounges and late-night club pickup/drop.',
      },
      {
        day: 3,
        title: 'Sunset Cruise & South Goa Vibe',
        description:
          'Mandovi river cruise or relaxed South Goa coastal drive through Palolem, Agonda, and Fontainhas Latin Quarter.',
      },
      {
        day: 4,
        title: 'Souvenir Shopping & Return Drop',
        description:
          'Relaxed brunch stop at Panjim cafes before smooth drop to airport or railway station.',
      },
    ],
    inclusions: [
      'Private AC Sedan, SUV, or Tempo Traveller for your group',
      'Safe late-night club & beach shack pickup/drop',
      'Flexible friends-weekend itinerary & photo stops',
    ],
    exclusions: ['Club entry, cruise tickets & stay unless requested'],
    active: true,
  },
  {
    id: 'party-pondicherry-beach',
    code: 'ST-P02',
    title: 'Pondicherry French Quarter & Beach Weekend',
    region: 'South India',
    states: 'Puducherry · ECR',
    duration: '3 Days / 2 Nights',
    days: 3,
    nights: 2,
    distanceKm: 340,
    pricePerPersonInr: 0,
    vehicleBaseFareInr: 0,
    recommendedVehicleId: 'suv',
    bestSeason: 'Year-round',
    nextDepartures: ['2027-01-17', '2027-01-31', '2027-02-14'],
    imageUrl: '/src/assets/images/party_pondicherry_beach_1798264600440.jpg',
    imageAlt: 'Sunlit yellow French colonial street with pink bougainvillea leading toward the sparkling sea in White Town Pondicherry',
    summary:
      'Easy coastal drive along ECR from Chennai or Bengaluru to White Town French Quarter, rooftop bistros, Serenity & Rock Beach, Paradise Beach boat trip, and Auroville.',
    temples: [
      'White Town French Quarter & Rooftop Cafes',
      'Promenade (Rock Beach) Evening Stroll',
      'Serenity Beach & Auroville Beach Cafes',
      'Paradise Beach (Chunnambar Boat House)',
      'Auroville Matrimandir & Mahabalipuram ECR Stops',
    ],
    itinerary: [
      {
        day: 1,
        title: 'Scenic ECR Drive & White Town Evening',
        description:
          'Pickup from Chennai, Bengaluru, or your home city with Mahabalipuram coffee halt. Explore pastel French Quarter streets, rooftop cafes, and Promenade Beach.',
      },
      {
        day: 2,
        title: 'Paradise Beach, Serenity & Night Hangout',
        description:
          'Morning boat ride point at Chunnambar for Paradise Beach, afternoon chill at Serenity Beach cafes, and lively evening lounge pickup.',
      },
      {
        day: 3,
        title: 'Auroville Morning & Smooth Return',
        description:
          'Peaceful breakfast in Auroville bakery cafes and scenic afternoon drive back home.',
      },
    ],
    inclusions: [
      'Private AC vehicle for all 3 days via scenic ECR highway',
      'Doorstep group pickup from Chennai, Bengaluru, or Tamil Nadu',
      'Flexible late-evening cafe & beach lounge drops',
    ],
    exclusions: ['Boat house tickets, entry passes & stay unless requested'],
    active: true,
  },
  {
    id: 'party-varkala-cliff',
    code: 'ST-P03',
    title: 'Varkala Cliff Beach & Live Music Weekend',
    region: 'South India',
    states: 'Kerala',
    duration: '3 Days / 2 Nights',
    days: 3,
    nights: 2,
    distanceKm: 420,
    pricePerPersonInr: 0,
    vehicleBaseFareInr: 0,
    recommendedVehicleId: 'suv',
    bestSeason: 'Oct – Mar',
    nextDepartures: ['2027-01-23', '2027-02-06', '2027-02-20'],
    imageUrl: '/src/assets/images/party_varkala_cliff_1798264600293.jpg',
    imageAlt: 'Glowing seaside cliffside cafes atop red laterite cliffs overlooking golden sunset waves in Varkala, Kerala',
    summary:
      'Sunset cliffside cafes, live acoustic music, Black Sand Beach, Kappil Lake backwaters, and Jatayu Earth’s Center for a relaxed friends or couples coastal weekend.',
    temples: [
      'Varkala North Cliff Cafes & Sunset Strip',
      'Papanasam & Black Sand Beach',
      'Kappil Beach & Backwater Drive',
      'Munroe Island Sunset Boat Point',
      'Jatayu Earth’s Center Viewpoint',
    ],
    itinerary: [
      {
        day: 1,
        title: 'Arrival & Cliffside Sunset Cafes',
        description:
          'Pickup from Thiruvananthapuram / Kollam / Kochi. Settle in and head to Varkala North Cliff for sunset views and seaside music cafes.',
      },
      {
        day: 2,
        title: 'Kappil Backwaters & Beach Hangout',
        description:
          'Scenic drive along Kappil beach-backwater strip, surfing & chill time at Black Sand Beach, and cozy evening cliffside dining.',
      },
      {
        day: 3,
        title: 'Jatayu Viewpoint & Return Drop',
        description:
          'Relaxed brunch before optional stop at Jatayu Earth’s Center and onward return transfer.',
      },
    ],
    inclusions: [
      'Private AC vehicle for the entire Kerala coastal stretch',
      'Experienced highway & coastal route chauffeur',
      'Custom photo stops & late-evening cafe pickups',
    ],
    exclusions: ['Surfing, boating & stay unless requested'],
    active: true,
  },
  {
    id: 'party-kasol-parvati',
    code: 'ST-P04',
    title: 'Kasol, Tosh & Parvati Valley Hangout',
    region: 'North India',
    states: 'Himachal Pradesh',
    duration: '4 Days / 3 Nights',
    days: 4,
    nights: 3,
    distanceKm: 520,
    pricePerPersonInr: 0,
    vehicleBaseFareInr: 0,
    recommendedVehicleId: 'tempo',
    bestSeason: 'Mar – Jun · Sep – Nov',
    nextDepartures: ['2027-03-13', '2027-04-10', '2027-05-08'],
    imageUrl: '/src/assets/images/party_kasol_parvati_1798264598986.jpg',
    imageAlt: 'Warm string-lit wooden riverside cafe beside the rushing turquoise Parvati River surrounded by misty Himalayan pines',
    summary:
      'Mountain-side music cafes, riverside chilling beside the Parvati River, Tosh village sunsets, Manikaran hot springs, and Chalal forest walk for young groups.',
    temples: [
      'Kasol Riverside Cafes & Market Street',
      'Chalal Forest Trail & Riverbanks',
      'Tosh Village Mountain Sunset Viewpoint',
      'Manikaran Sahib Hot Springs & Gurudwara',
      'Barshaini & Kalga Quiet Pine Stay',
    ],
    itinerary: [
      {
        day: 1,
        title: 'Bhuntar / Chandigarh to Kasol',
        description:
          'Scenic valley drive along the Beas and Parvati rivers arriving at Kasol for riverside cafes and evening bonfire chill.',
      },
      {
        day: 2,
        title: 'Chalal Walk & Manikaran',
        description:
          'Morning walk through pine woods to Chalal followed by Manikaran Sahib visit and evening cafe hopping in Kasol.',
      },
      {
        day: 3,
        title: 'Tosh Village & Mountain Views',
        description:
          'Drive up to Barshaini and explore scenic Tosh village cafes overlooking dramatic Himalayan snow ridges.',
      },
      {
        day: 4,
        title: 'Return Valley Drive',
        description:
          'Relaxed morning coffee beside the river before smooth return drop to Bhuntar Airport or Chandigarh/Delhi.',
      },
    ],
    inclusions: [
      'Hill-certified AC SUV or Tempo Traveller for mountain roads',
      'Experienced Himachal valley driver',
      'Flexible music-cafe & viewpoint photo halts',
    ],
    exclusions: ['Camps, cafe meals & stay unless requested'],
    active: true,
  },
];

export const EXTRA_PARTY_ROUTES = [
  {
    id: 'ext-party-gokarna',
    name: 'Gokarna Beach Party & Om Beach',
    states: 'Karnataka',
    duration: '3 Days',
    recommendedVehicleId: 'suv' as const,
  },
  {
    id: 'ext-party-mumbai-alibaug',
    name: 'Mumbai Nightlife & Alibaug Beach',
    states: 'Maharashtra',
    duration: '2–3 Days',
    recommendedVehicleId: 'suv' as const,
  },
  {
    id: 'ext-party-blr-nandi',
    name: 'Bengaluru Pub Crawl & Nandi Hills',
    states: 'Karnataka',
    duration: '2 Days',
    recommendedVehicleId: 'tempo' as const,
  },
  {
    id: 'ext-party-udaipur-jaipur',
    name: 'Udaipur & Jaipur Celebration Weekend',
    states: 'Rajasthan',
    duration: '3–4 Days',
    recommendedVehicleId: 'suv' as const,
  },
];

