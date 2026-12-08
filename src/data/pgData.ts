export type LocationId = 'Velachery' | 'Tharamani' | 'Barathinagar';

export type RoomTypeOption =
  | '2 Sharing – ₹7,000 / Month'
  | '3 Sharing (AC) – ₹8,000 / Month'
  | '3 Sharing – ₹6,500 / Month'
  | '4 Sharing – ₹6,000 / Month'
  | 'Without Food – ₹4,500 / Month';

export type FoodPreferenceOption =
  | 'With South Indian Food (3 Times)'
  | 'Without Food';

export type GalleryCategory =
  | 'Bedrooms'
  | 'Room Interiors'
  | 'Food & Dining'
  | 'Common Areas'
  | 'PG Facilities';

export interface PGLocation {
  id: LocationId;
  name: string;
  shortLabel: string;
  neighborhoodTag: string;
  description: string;
  highlights: string[];
  image: string;
  mapsUrl: string;
}

export interface RoomPlan {
  id: string;
  name: string;
  optionValue: RoomTypeOption;
  price: string;
  period: string;
  sharingBadge: string;
  includesFood: boolean;
  isAC: boolean;
  featured?: boolean;
  description: string;
  features: string[];
  image: string;
}

export interface AmenityItem {
  id: string;
  title: string;
  description: string;
  iconName:
    | 'UtensilsCrossed'
    | 'Wifi'
    | 'WashingMachine'
    | 'Bike'
    | 'ShieldCheck'
    | 'Droplets'
    | 'Sparkles';
  highlight: string;
}

export interface GalleryImage {
  id: string;
  title: string;
  caption: string;
  category: GalleryCategory;
  src: string;
  alt: string;
}

export const BUSINESS_INFO = {
  brandName: "DJ MEN'S PG",
  tagline: 'Luxury, Comfort & Affordable Living for Men',
  ownerName: 'Arun Kumar',
  phoneDisplay: '+91 90803 19242',
  phoneHref: 'tel:+919080319242',
  whatsappNumber: '919080319242',
  googleReviewsUrl: 'https://www.google.com/search?q=DJ+Men%27s+PG+Chennai+reviews',
  city: 'Chennai',
  locationsSummary: 'Velachery, Tharamani and Barathinagar, Chennai',
  copyrightYear: 2026,
} as const;

export const NAV_LINKS = [
  { label: 'Home', href: '#home', isCall: false },
  { label: 'Locations', href: '#locations', isCall: false },
  { label: 'Room & Price', href: '#rooms', isCall: false },
  { label: 'Contact Call', href: BUSINESS_INFO.phoneHref, isCall: true },
] as const;

export const FOOTER_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About Us', href: '#about' },
  { label: 'Locations', href: '#locations' },
  { label: 'Room & Price', href: '#rooms' },
  { label: 'Amenities', href: '#amenities' },
  { label: 'Contact Us', href: '#contact' },
] as const;

/**
 * Exact Google Maps URLs provided for each DJ MEN'S PG branch.
 * Do not modify or interchange these URLs.
 */
export const LOCATIONS: PGLocation[] = [
  {
    id: 'Velachery',
    name: "DJ Men's PG – Velachery",
    shortLabel: 'Velachery',
    neighborhoodTag: 'Prime Residential & Transit Hub',
    description:
      'Well-connected men’s accommodation in Velachery with easy access to IT corridors, bus stops, MRTS station, colleges, and daily essentials.',
    highlights: [
      'Close to Velachery Main Road & IT Parks',
      '3 Times Homely South Indian Meals',
      '24/7 CCTV & Dedicated Bike Parking',
    ],
    image: '/images/hero-bedroom.jpg',
    mapsUrl:
      "https://www.google.com/maps/place/DJ+Men's+PG+Velachery/@12.9809259,80.2274545,16.47z/data=!4m10!1m2!2m1!1sdj+mens+pg+taramani!3m6!1s0x3a525d40645a7cdf:0xa6454088f5bf6bc2!8m2!3d12.9809808!4d80.2352667!15sChNkaiBtZW5zIHBnIHRhcmFtYW5pWhUiE2RqIG1lbnMgcGcgdGFyYW1hbmmSARFzdHVkZW50X2Rvcm1pdG9yeZoBRENpOURRVWxSUVVOdlpFTm9kSGxqUmpsdlQyeEpNMDV1V2pCWFNGbzBWRVZrUzJWRlZrTlZiVEZoWWtaa1MxRnNSUkFC4AEA-gEECAAQMw!16s%2Fg%2F11lzx0vp5p",
  },
  {
    id: 'Tharamani',
    name: "DJ Men's PG – Tharamani",
    shortLabel: 'Tharamani',
    neighborhoodTag: 'Near OMR & Tech Campuses',
    description:
      'Ideal stay for IT professionals and students in Tharamani, offering clean furnished rooms, high-speed Wi-Fi, and peaceful surroundings near OMR.',
    highlights: [
      'Minutes from Tidel Park & OMR Tech Corridor',
      'AC & Non-AC Sharing Rooms Available',
      'Free Washing Machine & Housekeeping',
    ],
    image: '/images/building-exterior.jpg',
    mapsUrl:
      "https://www.google.com/maps/place/DJ+Men's+PG+Tharamani/@12.9804269,80.2317946,16z/data=!4m10!1m2!2m1!1sdj+mens+pg+taramani!3m6!1s0x3a525df034eaaf6d:0xb52e9b2457bfc56c!8m2!3d12.9798732!4d80.2399341!15sChNkaiBtZW5zIHBnIHRhcmFtYW5pWhUiE2RqIG1lbnMgcGcgdGFyYW1hbmmSAQtib3lzX2hvc3RlbJoBRENpOURRVWxSUVVOdlpFTm9kSGxqUmpsdlQycE9UMWd5YkZOYU0wWk1UVE5CTldRd1p6Sk9XRkozWWxaWmVFMHhSUkFC4AEA-gEFCKIBEEM!16s%2Fg%2F11mt0y8rmd",
  },
  {
    id: 'Barathinagar',
    name: "DJ Men's PG – Barathinagar",
    shortLabel: 'Barathinagar',
    neighborhoodTag: 'Calm & Convenient Neighborhood',
    description:
      'Comfortable and budget-friendly men’s PG in Barathinagar designed for calm daily living, hygienic dining, and fast commutes across South Chennai.',
    highlights: [
      'Quiet Residential Access near Tharamani Link',
      'Purified RO Drinking Water & Fresh Food',
      'Safe Gated Entry with 24/7 Surveillance',
    ],
    image: '/images/room-3sharing-ac.jpg',
    mapsUrl:
      "https://www.google.com/maps/place/DJ+Men's+PG+tharamani/@12.9809461,80.2244277,16z/data=!4m10!1m2!2m1!1sdj+mens+pg+taramani!3m6!1s0x3a525de88773c2e5:0xa0b19779e003899e!8m2!3d12.9809461!4d80.2339549!15sChNkaiBtZW5zIHBnIHRhcmFtYW5pWhUiE2RqIG1lbnMgcGcgdGFyYW1hbmmSAQtib3lzX2hvc3RlbJoBRENpOURRVWxSUVVOdlpFTm9kSGxqUmpsdlQyNWFibUZZY0VkV2FrSlJUakkxVldGSVFsZFBTR3QwVjFkMFYxRlhZeEFC4AEA-gEECAAQGg!16s%2Fg%2F11x8h00qws",
  },
];

export const ROOM_PLANS: RoomPlan[] = [
  {
    id: '2-sharing',
    name: '2 Sharing',
    optionValue: '2 Sharing – ₹7,000 / Month',
    price: '₹7,000',
    period: '/ Month',
    sharingBadge: 'Twin Comfort',
    includesFood: true,
    isAC: false,
    featured: true,
    description:
      'Spacious twin-sharing room for residents seeking extra privacy, personal workspace, and a relaxed atmosphere.',
    features: [
      '3 Times South Indian Meals Included',
      'Personal Bed, Mattress & Lockable Wardrobe',
      'Free High-Speed Wi-Fi & Housekeeping',
      'Free Washing Machine & Bike Parking',
    ],
    image: '/images/hero-bedroom.jpg',
  },
  {
    id: '3-sharing-ac',
    name: '3 Sharing (AC)',
    optionValue: '3 Sharing (AC) – ₹8,000 / Month',
    price: '₹8,000',
    period: '/ Month',
    sharingBadge: 'Air Conditioned',
    includesFood: true,
    isAC: true,
    featured: true,
    description:
      'Climate-controlled 3-sharing room ideal for Chennai summers, combining cool comfort with modern furnishings.',
    features: [
      'Split Air Conditioning Included',
      '3 Times South Indian Meals Included',
      'High-Speed Wi-Fi & Daily Housekeeping',
      'Purified Drinking Water & 24/7 CCTV',
    ],
    image: '/images/room-3sharing-ac.jpg',
  },
  {
    id: '3-sharing',
    name: '3 Sharing',
    optionValue: '3 Sharing – ₹6,500 / Month',
    price: '₹6,500',
    period: '/ Month',
    sharingBadge: 'Popular Choice',
    includesFood: true,
    isAC: false,
    description:
      'Balanced comfort and value with airy ventilation, individual storage, and full access to all PG facilities.',
    features: [
      '3 Times South Indian Meals Included',
      'Well-Ventilated Room with Ceiling Fans',
      'Free High-Speed Wi-Fi & Laundry Access',
      '24/7 Security & Safe Bike Parking',
    ],
    image: '/images/interior-study.jpg',
  },
  {
    id: '4-sharing',
    name: '4 Sharing',
    optionValue: '4 Sharing – ₹6,000 / Month',
    price: '₹6,000',
    period: '/ Month',
    sharingBadge: 'Value Stay',
    includesFood: true,
    isAC: false,
    description:
      'Clean, well-organized 4-sharing room tailored for students and young professionals looking for affordable comfort.',
    features: [
      '3 Times South Indian Meals Included',
      'Dedicated Bed & Personal Storage Cupboard',
      'Free High-Speed Wi-Fi & Housekeeping',
      'RO Drinking Water & Washing Machine',
    ],
    image: '/images/room-4sharing.jpg',
  },
  {
    id: 'without-food',
    name: 'Without Food',
    optionValue: 'Without Food – ₹4,500 / Month',
    price: '₹4,500',
    period: '/ Month',
    sharingBadge: 'Room Only',
    includesFood: false,
    isAC: false,
    description:
      'Flexible stay-only plan for men who prefer dining out or managing their own meals while enjoying full PG amenities.',
    features: [
      'Clean Furnished Accommodation',
      'Free High-Speed Wi-Fi & Washing Machine',
      'Purified Drinking Water & Bike Parking',
      '24/7 CCTV Security & Housekeeping',
    ],
    image: '/images/dining-lounge.jpg',
  },
];

export const ADDITIONAL_CHARGES = [
  {
    label: 'Advance',
    value: '₹3,000',
    note: 'For All Rooms',
  },
  {
    label: 'EB Bill',
    value: '₹13 Per Unit',
    note: 'Separate (As per usage)',
  },
] as const;

export const AMENITIES: AmenityItem[] = [
  {
    id: 'meals',
    title: '3 Times Delicious South Indian Meals',
    description:
      'Fresh, hygienic, home-style South Indian breakfast, lunch, and dinner prepared daily with care.',
    iconName: 'UtensilsCrossed',
    highlight: 'Breakfast • Lunch • Dinner',
  },
  {
    id: 'wifi',
    title: 'Free High-Speed Wi-Fi',
    description:
      'Reliable high-speed broadband connectivity across rooms and common spaces for remote work and study.',
    iconName: 'Wifi',
    highlight: 'Work & Study Ready',
  },
  {
    id: 'laundry',
    title: 'Free Washing Machine',
    description:
      'Dedicated automatic washing machines available at no extra charge for effortless weekly laundry.',
    iconName: 'WashingMachine',
    highlight: 'Zero Extra Laundry Fee',
  },
  {
    id: 'parking',
    title: 'Safe Bike Parking',
    description:
      'Designated, secure two-wheeler parking area inside the premises for peace of mind day and night.',
    iconName: 'Bike',
    highlight: 'Covered & Monitored',
  },
  {
    id: 'cctv',
    title: '24/7 CCTV & Security',
    description:
      'Round-the-clock CCTV surveillance across entrances, corridors, and parking zones for resident safety.',
    iconName: 'ShieldCheck',
    highlight: 'Always Protected',
  },
  {
    id: 'water',
    title: 'Purified Drinking Water',
    description:
      'Clean RO-purified drinking water available 24 hours a day on the premises for healthy everyday living.',
    iconName: 'Droplets',
    highlight: 'RO Purified 24/7',
  },
  {
    id: 'housekeeping',
    title: 'Housekeeping',
    description:
      'Regular cleaning and upkeep of rooms, restrooms, and shared lounges to maintain hotel-like hygiene.',
    iconName: 'Sparkles',
    highlight: 'Clean & Hygienic',
  },
];

export const ADMISSION_DOCUMENTS = [
  {
    title: 'Aadhaar Card ID Proof',
    detail: 'Original for verification & one clear photocopy for PG admission records.',
  },
  {
    title: '1 Passport Size Photo',
    detail: 'Recent passport-size photograph required at the time of check-in registration.',
  },
] as const;

/**
 * Gallery configuration.
 * To update with actual DJ MEN'S PG photographs later, place image files in `public/images/`
 * and update or append items in this array (or load dynamically via Supabase `gallery_images`).
 */
export const GALLERY_CATEGORIES: ('All' | GalleryCategory)[] = [
  'All',
  'Bedrooms',
  'Room Interiors',
  'Food & Dining',
  'Common Areas',
  'PG Facilities',
];

export const GALLERY_IMAGES: GalleryImage[] = [
  {
    id: 'gal-1',
    title: 'Twin Comfort Bedroom',
    caption: 'Spacious 2-sharing bedroom with crisp bedding, AC, and natural window light.',
    category: 'Bedrooms',
    src: '/images/hero-bedroom.jpg',
    alt: "DJ MEN'S PG modern 2-sharing bedroom with twin beds",
  },
  {
    id: 'gal-2',
    title: '3-Sharing AC Room',
    caption: 'Cool, airy 3-sharing air-conditioned room with personal wooden wardrobes.',
    category: 'Bedrooms',
    src: '/images/room-3sharing-ac.jpg',
    alt: "DJ MEN'S PG 3-sharing AC bedroom in Chennai",
  },
  {
    id: 'gal-3',
    title: '4-Sharing Value Room',
    caption: 'Organized 4-sharing layout with ample ventilation and individual storage.',
    category: 'Bedrooms',
    src: '/images/room-4sharing.jpg',
    alt: "DJ MEN'S PG clean 4-sharing bedroom",
  },
  {
    id: 'gal-4',
    title: 'Study Desk & Wardrobe Corner',
    caption: 'Dedicated study setup and lockable wooden cupboards designed for professionals and students.',
    category: 'Room Interiors',
    src: '/images/interior-study.jpg',
    alt: "DJ MEN'S PG room interior study desk and wardrobe",
  },
  {
    id: 'gal-5',
    title: 'Authentic South Indian Meals',
    caption: 'Fresh, home-style South Indian breakfast, lunch, and dinner served three times daily.',
    category: 'Food & Dining',
    src: '/images/south-indian-food.jpg',
    alt: "Delicious South Indian meals at DJ MEN'S PG",
  },
  {
    id: 'gal-6',
    title: 'Modern Dining & Lounge Space',
    caption: 'Spotless communal dining hall and lounge designed for comfortable meals and relaxation.',
    category: 'Common Areas',
    src: '/images/dining-lounge.jpg',
    alt: "DJ MEN'S PG dining hall and common lounge area",
  },
  {
    id: 'gal-7',
    title: 'Building Exterior & Bike Parking',
    caption: 'Clean gated property with safe covered bike parking and well-lit entrance.',
    category: 'PG Facilities',
    src: '/images/building-exterior.jpg',
    alt: "DJ MEN'S PG building exterior and bike parking",
  },
  {
    id: 'gal-8',
    title: 'Laundry, RO Water & CCTV Corridor',
    caption: 'Free front-load washing machines, 24/7 purified drinking water, and CCTV-monitored hallways.',
    category: 'PG Facilities',
    src: '/images/facilities-utility.jpg',
    alt: "DJ MEN'S PG washing machines, RO water dispenser, and CCTV security",
  },
];
