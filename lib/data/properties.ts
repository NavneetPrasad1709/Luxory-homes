export type PropertyType = 'House' | 'Apartment' | 'Residential' | 'Villa';
export type PropertyStatus = 'For Sale' | 'For Rent' | 'Sold';

export interface Property {
  id: number;
  ref: string;
  slug: string;
  title: string;
  price: number;
  address: string;
  city: string;
  state: string;
  coords: string;
  beds: number;
  baths: number;
  sqft: number;
  type: PropertyType;
  status: PropertyStatus;
  image: string;
  gallery: string[];
  featured: boolean;
  yearBuilt: number;
  garage: number;
  lot: string;
  description: string;
  features: string[];
  map: { x: number; y: number };
}

export const properties: Property[] = [
  {
    id: 1,
    ref: 'EG.01',
    slug: 'the-pinnacle-at-highland-park',
    title: 'The Pinnacle at Highland Park',
    price: 3507500,
    address: '123 Maple Street',
    city: 'Highland Park',
    state: 'New York',
    coords: '40.8021° N, 73.9712° W',
    beds: 5,
    baths: 4,
    sqft: 4820,
    type: 'House',
    status: 'For Sale',
    image: '/images/villa-coast.jpg',
    gallery: ['/images/villa-coast.jpg', '/images/int-living.jpg', '/images/int-suite.jpg', '/images/int-bed.jpg'],
    featured: true,
    yearBuilt: 2022,
    garage: 2,
    lot: '0.62 acre',
    description:
      'A study in restraint and light, The Pinnacle pairs board-formed concrete with floor-to-ceiling glazing. Volumes step toward a mirror-edge pool while a double-height living core opens fully to the garden, effortless in every season.',
    features: [
      'Infinity-edge heated pool',
      'Chef’s kitchen with stone island',
      'Primary suite with private terrace',
      'Smart climate & lighting',
      'Floor-to-ceiling glazing',
      'Landscaped wellness garden',
    ],
    map: { x: 26, y: 34 },
  },
  {
    id: 2,
    ref: 'EG.02',
    slug: 'azure-bay-residence',
    title: 'Azure Bay Residence',
    price: 4490890,
    address: '789 Forest Lane',
    city: 'Denver',
    state: 'Colorado',
    coords: '39.7392° N, 104.9903° W',
    beds: 5,
    baths: 5,
    sqft: 5310,
    type: 'Villa',
    status: 'For Sale',
    image: '/images/villa-pool.jpg',
    gallery: ['/images/villa-pool.jpg', '/images/int-living.jpg', '/images/int-loft.jpg', '/images/int-suite.jpg'],
    featured: true,
    yearBuilt: 2021,
    garage: 3,
    lot: '0.81 acre',
    description:
      'Azure Bay is a horizontal composition of warm timber soffits and crisp white planes, choreographed around a resort-grade pool deck. Each principal room reads straight through to the water.',
    features: ['Resort-style pool & sun deck', 'Timber-lined outdoor room', 'Wine cellar & tasting bar', 'Home cinema', 'Three-car gallery garage', 'Outdoor kitchen'],
    map: { x: 62, y: 28 },
  },
  {
    id: 3,
    ref: 'EG.03',
    slug: 'cedar-ridge-retreat',
    title: 'Cedar Ridge Retreat',
    price: 4567450,
    address: '123 Serenity Drive',
    city: 'Austin',
    state: 'Texas',
    coords: '30.2672° N, 97.7431° W',
    beds: 5,
    baths: 4,
    sqft: 4180,
    type: 'House',
    status: 'For Sale',
    image: '/images/estate-dusk.jpg',
    gallery: ['/images/estate-dusk.jpg', '/images/int-suite.jpg', '/images/int-bed.jpg', '/images/estate-stair.jpg'],
    featured: true,
    yearBuilt: 2019,
    garage: 2,
    lot: '1.20 acre',
    description:
      'Set into a wooded ridge, Cedar Ridge glows at dusk through gabled glass and cedar cladding. A romantic, hand-crafted retreat, with fireplaces, exposed timber, and a garden that dissolves into the treeline.',
    features: ['Cathedral timber ceilings', 'Two stone fireplaces', 'Wraparound forest garden', 'Library mezzanine', 'Spa bathroom', 'Detached studio'],
    map: { x: 44, y: 58 },
  },
  {
    id: 4,
    ref: 'EG.04',
    slug: 'the-monterey-modern',
    title: 'The Monterey Modern',
    price: 2895000,
    address: '58 Crescent Avenue',
    city: 'Monterey',
    state: 'California',
    coords: '36.6002° N, 121.8947° W',
    beds: 4,
    baths: 3,
    sqft: 3640,
    type: 'Villa',
    status: 'For Sale',
    image: '/images/villa-modern.jpg',
    gallery: ['/images/villa-modern.jpg', '/images/int-living.jpg', '/images/int-loft.jpg', '/images/int-bed.jpg'],
    featured: true,
    yearBuilt: 2023,
    garage: 2,
    lot: '0.48 acre',
    description:
      'Sculptural and serene, The Monterey Modern balances pale stone, glass balustrades, and a curved infinity pool. Interiors are bright and gallery-like, finished for those who collect light as much as art.',
    features: ['Curved infinity pool', 'Gallery-grade interiors', 'Rooftop sky lounge', 'Glass-walled stair', 'Heated stone floors', 'EV-ready garage'],
    map: { x: 18, y: 66 },
  },
  {
    id: 5,
    ref: 'EG.05',
    slug: 'linden-timber-house',
    title: 'Linden Timber House',
    price: 2150000,
    address: '442 Birchwood Road',
    city: 'Portland',
    state: 'Oregon',
    coords: '45.5152° N, 122.6784° W',
    beds: 4,
    baths: 3,
    sqft: 3120,
    type: 'House',
    status: 'For Sale',
    image: '/images/estate-hero.jpg',
    gallery: ['/images/estate-hero.jpg', '/images/int-suite.jpg', '/images/int-bed.jpg', '/images/estate-stair.jpg'],
    featured: false,
    yearBuilt: 2020,
    garage: 2,
    lot: '0.35 acre',
    description:
      'A confident play of warm timber volumes against charcoal steel, Linden is the modern family house perfected, with generous courtyards, a private entry garden, and a calm material palette that ages beautifully.',
    features: ['Floating timber volume', 'Private entry courtyard', 'Double-height foyer', 'Mud & utility wing', 'Native garden beds', 'Workshop garage'],
    map: { x: 72, y: 52 },
  },
  {
    id: 6,
    ref: 'EG.06',
    slug: 'coastline-villa-no-7',
    title: 'Coastline Villa No. 7',
    price: 3890000,
    address: '7 Harbour View Terrace',
    city: 'Santa Barbara',
    state: 'California',
    coords: '34.4208° N, 119.6982° W',
    beds: 5,
    baths: 4,
    sqft: 4460,
    type: 'Villa',
    status: 'For Sale',
    image: '/images/villa-queens.jpg',
    gallery: ['/images/villa-queens.jpg', '/images/int-living.jpg', '/images/int-loft.jpg', '/images/int-bed.jpg'],
    featured: true,
    yearBuilt: 2022,
    garage: 2,
    lot: '0.54 acre',
    description:
      'Coastline Villa No. 7 frames the horizon through a single uninterrupted glass wall. Indoor and pool-side living merge across a travertine deck, with mature planting wrapping the home in privacy.',
    features: ['Ocean-facing glass wall', 'Travertine pool deck', 'Outdoor lounge & firepit', 'Spa & sauna', 'Mature privacy planting', 'Guest cabana'],
    map: { x: 36, y: 44 },
  },
  {
    id: 7,
    ref: 'EG.07',
    slug: 'serenity-crest-estate',
    title: 'Serenity Crest Estate',
    price: 4950000,
    address: '1 Crest Hollow',
    city: 'Aspen',
    state: 'Colorado',
    coords: '39.1911° N, 106.8175° W',
    beds: 6,
    baths: 6,
    sqft: 6210,
    type: 'Residential',
    status: 'For Sale',
    image: '/images/legacy-main.webp',
    gallery: ['/images/legacy-main.webp', '/images/int-suite.jpg', '/images/int-living.jpg', '/images/int-bed.jpg'],
    featured: true,
    yearBuilt: 2023,
    garage: 4,
    lot: '1.05 acre',
    description:
      'The flagship of our collection, Serenity Crest is a multi-volume estate wrapped in white render and warm stone. Two living pavilions flank a central pool court, a private resort engineered for entertaining at scale.',
    features: ['Twin living pavilions', 'Central pool court', 'Catering kitchen', 'Wellness suite & gym', 'Four-car gallery', 'Staff quarters'],
    map: { x: 54, y: 18 },
  },
  {
    id: 8,
    ref: 'EG.08',
    slug: 'palmview-garden-house',
    title: 'Palmview Garden House',
    price: 1850000,
    address: '215 Palmview Drive',
    city: 'Miami',
    state: 'Florida',
    coords: '25.7617° N, 80.1918° W',
    beds: 4,
    baths: 3,
    sqft: 2980,
    type: 'House',
    status: 'For Rent',
    image: '/images/villa-cape.jpg',
    gallery: ['/images/villa-cape.jpg', '/images/int-bed.jpg', '/images/int-living.jpg', '/images/int-loft.jpg'],
    featured: false,
    yearBuilt: 2018,
    garage: 2,
    lot: '0.40 acre',
    description:
      'Palmview is relaxed coastal living, a bright shingled home wrapped by mature gardens, with a generous lap pool and a wraparound veranda made for slow mornings and long evenings.',
    features: ['Tropical lap pool', 'Wraparound veranda', 'Open-plan great room', 'Outdoor shower', 'Mature garden', 'Covered carport'],
    map: { x: 82, y: 70 },
  },
  {
    id: 9,
    ref: 'EG.09',
    slug: 'the-atrium-loft',
    title: 'The Atrium Loft',
    price: 1245000,
    address: '90 Gallery Street, Unit 12',
    city: 'Seattle',
    state: 'Washington',
    coords: '47.6062° N, 122.3321° W',
    beds: 3,
    baths: 2,
    sqft: 1980,
    type: 'Apartment',
    status: 'For Sale',
    image: '/images/int-living.jpg',
    gallery: ['/images/int-living.jpg', '/images/int-loft.jpg', '/images/int-suite.jpg', '/images/villa-modern.jpg'],
    featured: false,
    yearBuilt: 2021,
    garage: 1,
    lot: 'Apartment',
    description:
      'A light-flooded loft for the design-minded, with engineered oak floors, a sculptural island kitchen, and a feature timber wall that anchors the open living volume. Turn-key and impeccably finished.',
    features: ['Double-height living', 'Island kitchen', 'Feature timber wall', 'Engineered oak floors', 'Secure parking', 'Concierge building'],
    map: { x: 64, y: 62 },
  },
  {
    id: 10,
    ref: 'EG.10',
    slug: 'brookstone-penthouse',
    title: 'Brookstone Penthouse',
    price: 1690000,
    address: '5 Brookstone Tower, PH-2',
    city: 'Chicago',
    state: 'Illinois',
    coords: '41.8781° N, 87.6298° W',
    beds: 3,
    baths: 3,
    sqft: 2240,
    type: 'Apartment',
    status: 'For Sale',
    image: '/images/int-suite.jpg',
    gallery: ['/images/int-suite.jpg', '/images/int-bed.jpg', '/images/int-living.jpg', '/images/estate-stair.jpg'],
    featured: false,
    yearBuilt: 2022,
    garage: 2,
    lot: 'Penthouse',
    description:
      'A composed penthouse with a brass-lit primary suite and skyline outlook. Considered, calm, and ready to move in, with city living distilled to its best.',
    features: ['Primary suite outlook', 'Skyline views', 'Stone & oak palette', 'Spa bathrooms', 'Two secure bays', 'Residents’ lounge'],
    map: { x: 48, y: 78 },
  },
];

export const propertyTypes: PropertyType[] = ['House', 'Apartment', 'Residential', 'Villa'];
export const cities = Array.from(new Set(properties.map((p) => p.city))).sort();

export function getFeaturedProperties(limit = 6): Property[] {
  return properties.filter((p) => p.featured).slice(0, limit);
}
export function getPropertyBySlug(slug: string): Property | undefined {
  return properties.find((p) => p.slug === slug);
}
export function getRelatedProperties(slug: string, limit = 3): Property[] {
  const current = getPropertyBySlug(slug);
  return properties
    .filter((p) => p.slug !== slug && (!current || p.type === current.type))
    .concat(properties.filter((p) => p.slug !== slug))
    .filter((p, i, arr) => arr.findIndex((x) => x.id === p.id) === i)
    .slice(0, limit);
}
export function formatPrice(price: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(price);
}
