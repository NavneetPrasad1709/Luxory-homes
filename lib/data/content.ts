export const navLinks = [
  { label: 'Home', href: '/' },
  { label: 'Studio', href: '/#studio' },
  { label: 'Services', href: '/#services' },
  { label: 'Residences', href: '/properties' },
  { label: 'Contact', href: '/#contact' },
];

// Small wordmarks for the "trusted by" strip (original, fictional partners).
export const partners = ['NORTHWIND', 'MERIDIAN', 'ATLAS & CO', 'BRUTON', 'STÅLHAUS', 'KESTREL'];

// Tagline shown in the dark partner band beneath the hero.
export const bandTagline = 'Where architecture meets innovation and craftsmanship';

// Founder identity used in the Awards section.
export const founder = {
  name: 'S. M. Ashraf Uddin',
  note: 'Building gorgeous spaces that combine excellence, purpose, and a quiet sense of permanence.',
};

export interface Stat {
  value: number;
  suffix: string;
  label: string;
}
export const stats: Stat[] = [
  { value: 15, suffix: '', label: 'Years of practice' },
  { value: 240, suffix: '+', label: 'Projects delivered' },
  { value: 100, suffix: '%', label: 'Client satisfaction' },
];

export interface Service {
  no: string;
  title: string;
  body: string;
  tags: string[];
  image: string;
}
export const services: Service[] = [
  { no: '01', title: 'Acquisition & Advisory', body: 'We learn how you live, then source and negotiate the right residence with data-backed advice at every step.', tags: ['Real Estate', 'Advisory'], image: '/images/villa-coast.jpg' },
  { no: '02', title: 'Architecture & Design', body: 'From first sketch to final detail, we shape buildings that hold light, age gracefully, and outlast the trends.', tags: ['Architecture', 'Concept'], image: '/images/estate-dusk.jpg' },
  { no: '03', title: 'Interiors & Styling', body: 'Considered interiors that make every square foot earn its place, finished with materials chosen to last.', tags: ['Interiors', 'Styling'], image: '/images/int-living.jpg' },
  { no: '04', title: 'Development & Management', body: 'End to end delivery and care, so the path from concept to keys stays calm, transparent, and on time.', tags: ['Development', 'Care'], image: '/images/estate-aerial.jpg' },
];

export interface Award {
  title: string;
  org: string;
  year: string;
  field: string;
}
export const awards: Award[] = [
  { title: 'Residential Design Index', org: 'Home Annual', year: '2025', field: 'Architecture' },
  { title: 'Sustainability Mark, Gold', org: 'Living Standard', year: '2024', field: 'Ecology' },
  { title: 'Interior of the Year', org: 'Studio Review', year: '2023', field: 'Interiors' },
  { title: 'Best Concept Home', org: 'Design Festival', year: '2022', field: 'Concept' },
];

export interface Faq {
  q: string;
  a: string;
}
export const faqs: Faq[] = [
  { q: 'What types of properties do you represent?', a: 'Architectural houses, villas, residential estates, and a small number of design-led apartments. Every listing is selected for light, materials, and longevity rather than square footage alone.' },
  { q: 'How do I know if a property is a good investment?', a: 'Our advisors assess location trends, comparable sales, rental yield, and long-term growth, then walk you through a clear, data-backed breakdown so you invest with confidence.' },
  { q: 'Do I need to hire a real estate agent?', a: 'It is not mandatory, but a dedicated EverGreen advisor negotiates on your behalf, handles the paperwork, and surfaces off-market residences, typically saving you both time and money.' },
  { q: 'What is the process for buying a property?', a: 'A discovery call to understand your goals, curated viewings, offer and negotiation, due diligence and financing, then a smooth close with your advisor guiding every step.' },
  { q: 'Can I tour a property before purchasing?', a: 'Always. We arrange private in-person showings as well as live virtual walkthroughs, so you experience every detail of a home before any commitment.' },
];

export interface Testimonial {
  quote: string;
  name: string;
  role: string;
  image: string;
  rating: number;
}
export const testimonials: Testimonial[] = [
  { quote: 'Working with this studio was a turning point. They understood our vision and found a property that quietly exceeded every expectation.', name: 'David Lane', role: 'Founder, Northwind', image: '/images/client-1.jpg', rating: 5 },
  { quote: 'From the first viewing to closing day, everything felt calm and considered. The attention to detail and honest advice were exactly what we needed.', name: 'Amelia Carter', role: 'Product Lead, Atlas', image: '/images/client-2.jpg', rating: 5 },
  { quote: 'A home that matched not just our budget, but our whole way of living. Genuinely the most seamless property experience we have had.', name: 'Daniel Brooks', role: 'Architect, BRK Works', image: '/images/client-3.jpg', rating: 5 },
];

export interface Post {
  title: string;
  category: string;
  date: string;
  image: string;
  excerpt: string;
}
export const posts: Post[] = [
  { title: 'Five quiet moves that make a small home feel vast', category: 'Architecture', date: 'Mar 2026', image: '/images/int-living.jpg', excerpt: 'Light, sightlines, and restraint do more for a compact home than any extension ever could.' },
  { title: 'How natural light shapes the way we actually live', category: 'Wellbeing', date: 'Feb 2026', image: '/images/estate-stair.jpg', excerpt: 'Orientation is the most underrated decision in a home. Here is how we approach it.' },
  { title: 'The making of Cedar Ridge, from ridge to keys', category: 'Studio', date: 'Jan 2026', image: '/images/estate-dusk.jpg', excerpt: 'A look behind a year of design, craft, and patience on a wooded site.' },
];

export const marqueeWords = ['Architecture', 'Interiors', 'Real Estate', 'Development'];

export const reviewAvatars = ['/images/client-1.jpg', '/images/client-2.jpg', '/images/client-3.jpg', '/images/client-4.jpg'];

export const footerLinks: { title: string; links: { label: string; href: string }[] }[] = [
  { title: 'Quick links', links: [{ label: 'Home', href: '/' }, { label: 'Studio', href: '/#studio' }, { label: 'Services', href: '/#services' }, { label: 'Residences', href: '/properties' }] },
  { title: 'More', links: [{ label: 'Awards', href: '/#awards' }, { label: 'Journal', href: '/#journal' }, { label: 'FAQ', href: '/#faq' }, { label: 'Contact', href: '/#contact' }] },
];

export const company = {
  name: 'EverGreen',
  tagline: 'Architecture and real estate, since 2011.',
  address: '375 Greenfield Avenue, New York, NY 12104',
  phone: '+1 839 849 8483',
  email: 'studio@evergreen.estate',
  socials: ['Instagram', 'LinkedIn', 'Facebook'],
};
