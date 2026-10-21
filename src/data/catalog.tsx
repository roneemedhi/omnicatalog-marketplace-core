import type { ReactNode } from 'react';
import {
  Sofa,
  Armchair,
  Lamp,
  BedDouble,
  Table,
  Layers,
  Frame,
  Shapes,
  LayoutGrid,
} from 'lucide-react';

export type CategoryId =
  | 'all'
  | 'seating'
  | 'lighting'
  | 'bedroom'
  | 'tables'
  | 'rugs'
  | 'decor'
  | 'storage';

export interface Category {
  id: CategoryId;
  label: string;
  blurb: string;
  icon: ReactNode;
}

export interface Brand {
  id: string;
  name: string;
  origin: string;
  ethos: string;
}

export interface Review {
  author: string;
  rating: number;
  date: string;
  text: string;
}

export interface Store {
  name: string;
  brand: string;
  address: string;
  city: string;
  distanceKm: number;
  stock: number;
  openToday: string;
  phone: string;
}

export interface Product {
  id: string;
  name: string;
  brand: string;
  category: CategoryId;
  price: number;
  mrp: number;
  rating: number;
  reviewCount: number;
  reviews: Review[];
  dimensions: string;
  material: string;
  colorway: string;
  weight: string;
  warranty: string;
  delivery: string;
  tags: string[];
  image: string;
  imageAlt: string;
  stores: Store[];
  badges: string[];
}

export const categories: Category[] = [
  { id: 'all', label: 'All Catalog', blurb: 'Every segment, every brand', icon: <LayoutGrid className="h-4 w-4" /> },
  { id: 'seating', label: 'Seating', blurb: 'Sofas, armchairs & sectionals', icon: <Sofa className="h-4 w-4" /> },
  { id: 'lighting', label: 'Lighting', blurb: 'Lamps, sconces & pendants', icon: <Lamp className="h-4 w-4" /> },
  { id: 'bedroom', label: 'Bedroom', blurb: 'Beds, headboards & linens', icon: <BedDouble className="h-4 w-4" /> },
  { id: 'tables', label: 'Tables', blurb: 'Dining, coffee & side tables', icon: <Table className="h-4 w-4" /> },
  { id: 'rugs', label: 'Rugs & Textiles', blurb: 'Handwoven & power-loomed', icon: <Layers className="h-4 w-4" /> },
  { id: 'decor', label: 'Decor', blurb: 'Vases, frames & accents', icon: <Shapes className="h-4 w-4" /> },
  { id: 'storage', label: 'Storage', blurb: 'Shelving, chests & wardrobes', icon: <Armchair className="h-4 w-4" /> },
];

export const brands: Brand[] = [
  { id: 'pepperfry', name: 'Pepperfry', origin: 'Mumbai, IN', ethos: 'Curated Indian-made design' },
  { id: 'homecentre', name: 'Home Centre', origin: 'Dubai, UAE', ethos: 'Contemporary Middle-Eastern living' },
  { id: 'urbanladder', name: 'Urban Ladder', origin: 'Bengaluru, IN', ethos: 'Architect-grade furniture' },
  { id: 'westelm', name: 'West Elm', origin: 'Brooklyn, US', ethos: 'Modern craft, fair trade' },
  { id: 'potterybarn', name: 'Pottery Barn', origin: 'Sausalito, US', ethos: 'Timeless heirloom pieces' },
  { id: 'ikea', name: 'IKEA', origin: 'Älmhult, SE', ethos: 'Democratic Scandinavian design' },
  { id: 'niyamah', name: 'Niyamah', origin: 'Jaipur, IN', ethos: 'Handcrafted rattan & cane' },
  { id: 'ellementry', name: 'Ellementry', origin: 'Delhi, IN', ethos: 'Fusion of form & function' },
];

const img = {
  sofa1: 'https://images.pexels.com/photos/11295890/pexels-photo-11295890.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  sofa2: 'https://images.pexels.com/photos/6580396/pexels-photo-6580396.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  sofa3: 'https://images.pexels.com/photos/8135275/pexels-photo-8135275.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  sofa4: 'https://images.pexels.com/photos/276746/pexels-photo-276746.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  sofa5: 'https://images.pexels.com/photos/6969781/pexels-photo-6969781.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  sofa6: 'https://images.pexels.com/photos/4846097/pexels-photo-4846097.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  lamp1: 'https://images.pexels.com/photos/6952339/pexels-photo-6952339.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  lamp2: 'https://images.pexels.com/photos/5849392/pexels-photo-5849392.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  lamp3: 'https://images.pexels.com/photos/1441596/pexels-photo-1441596.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  lamp4: 'https://images.pexels.com/photos/13806246/pexels-photo-13806246.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  lamp5: 'https://images.pexels.com/photos/6707631/pexels-photo-6707631.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  lamp6: 'https://images.pexels.com/photos/5793642/pexels-photo-5793642.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  table1: 'https://images.pexels.com/photos/7180275/pexels-photo-7180275.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  table2: 'https://images.pexels.com/photos/3935326/pexels-photo-3935326.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  table3: 'https://images.pexels.com/photos/5998031/pexels-photo-5998031.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  table4: 'https://images.pexels.com/photos/3935321/pexels-photo-3935321.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  table5: 'https://images.pexels.com/photos/6908357/pexels-photo-6908357.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  bed1: 'https://images.pexels.com/photos/9252955/pexels-photo-9252955.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  bed2: 'https://images.pexels.com/photos/7168109/pexels-photo-7168109.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  bed3: 'https://images.pexels.com/photos/6123276/pexels-photo-6123276.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  bed4: 'https://images.pexels.com/photos/36740614/pexels-photo-36740614.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  bed5: 'https://images.pexels.com/photos/8135505/pexels-photo-8135505.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  bed6: 'https://images.pexels.com/photos/4271665/pexels-photo-4271665.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  rug1: 'https://images.pexels.com/photos/36819963/pexels-photo-36819963.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  rug2: 'https://images.pexels.com/photos/18624121/pexels-photo-18624121.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  rug3: 'https://images.pexels.com/photos/28379841/pexels-photo-28379841.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  rug4: 'https://images.pexels.com/photos/28379849/pexels-photo-28379849.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
};

const storeBank: Store[] = [
  { name: 'Pepperfry Studio — Bandra', brand: 'Pepperfry', address: 'Linking Road, Bandra West', city: 'Mumbai', distanceKm: 2.4, stock: 4, openToday: '11am–9pm', phone: '+91 22 4004 4400' },
  { name: 'Pepperfry Studio — Koramangala', brand: 'Pepperfry', address: '5th Block, 80 Ft Road', city: 'Bengaluru', distanceKm: 5.1, stock: 2, openToday: '10am–8:30pm', phone: '+91 80 4900 4400' },
  { name: 'Home Centre — Mall of the Emirates', brand: 'Home Centre', address: 'Sheikh Zayed Road', city: 'Dubai', distanceKm: 8.7, stock: 6, openToday: '10am–10pm', phone: '+971 4 341 0000' },
  { name: 'Home Centre — Cyber Hub', brand: 'Home Centre', address: 'DLF Cyber City', city: 'Gurugram', distanceKm: 3.3, stock: 0, openToday: '11am–9pm', phone: '+91 124 456 7800' },
  { name: 'Urban Ladder Experience Store — Indiranagar', brand: 'Urban Ladder', address: '100 Ft Road, Indiranagar', city: 'Bengaluru', distanceKm: 6.8, stock: 3, openToday: '11am–8pm', phone: '+91 80 4685 6000' },
  { name: 'West Elm — Lincoln Park', brand: 'West Elm', address: '1840 N Clybourn Ave', city: 'Chicago', distanceKm: 12.2, stock: 1, openToday: '11am–7pm', phone: '+1 312 574 0700' },
  { name: 'Pottery Barn — Stanford Shopping Center', brand: 'Pottery Barn', address: '660 Stanford Shopping Center', city: 'Palo Alto', distanceKm: 18.5, stock: 5, openToday: '10am–9pm', phone: '+1 650 617 0900' },
  { name: 'IKEA — Whitefield', brand: 'IKEA', address: 'Visvesvaraya Tech Park', city: 'Bengaluru', distanceKm: 14.0, stock: 9, openToday: '10am–9pm', phone: '+91 80 6126 6000' },
  { name: 'Niyamah — Cane Co-op', brand: 'Niyamah', address: 'MI Road, Shop 14', city: 'Jaipur', distanceKm: 22.6, stock: 0, openToday: 'By appointment', phone: '+91 141 238 1122' },
  { name: 'Ellementry — Khan Market', brand: 'Ellementry', address: 'Khan Market, Block C', city: 'Delhi', distanceKm: 4.9, stock: 7, openToday: '11am–8:30pm', phone: '+91 11 4175 0000' },
];

function pickStores(count: number, brandName: string): Store[] {
  const brandMatch = storeBank.filter((s) => s.brand === brandName);
  const others = storeBank.filter((s) => s.brand !== brandName);
  const pool = [...brandMatch, ...others].slice(0, count);
  return pool.map((s, i) => ({
    ...s,
    stock: Math.max(0, s.stock - (i % 3)),
  }));
}

function makeReviews(seed: { author: string; rating: number; text: string }[], count: number): Review[] {
  const dates = ['2026-09-18', '2026-08-02', '2026-07-12', '2026-06-29', '2026-05-14', '2026-04-03'];
  return Array.from({ length: count }, (_, i) => {
    const base = seed[i % seed.length];
    return { ...base, date: dates[i % dates.length] };
  });
}

const reviewSeedA = [
  { author: 'Aarav M.', rating: 5, text: 'Exceeded expectations — the fabric feels premium and delivery was two days early.' },
  { author: 'Priya S.', rating: 4, text: 'Beautiful piece. Assembly took an hour, but the finish is flawless.' },
  { author: 'Daniel R.', rating: 5, text: 'Exactly as photographed. Solid frame, no wobble, worth the price.' },
];
const reviewSeedB = [
  { author: 'Meera K.', rating: 4, text: 'Warm, ambient glow. The dimmer is a nice touch for evenings.' },
  { author: 'Omar F.', rating: 5, text: 'Stunning statement lamp. Compliments from every guest.' },
  { author: 'Sara L.', rating: 3, text: 'Pretty but the cord could be longer. Otherwise lovely.' },
];
const reviewSeedC = [
  { author: 'Rahul V.', rating: 5, text: 'Incredibly comfortable. Fells like a boutique hotel bed.' },
  { author: 'Fatima A.', rating: 4, text: 'Sturdy and well-built. Headboard detailing is gorgeous.' },
  { author: 'Tom H.', rating: 5, text: 'Best purchase of the year. Sleep quality noticeably improved.' },
];
const reviewSeedD = [
  { author: 'Nikhil P.', rating: 4, text: 'Perfect proportions for a compact dining nook.' },
  { author: 'Anjali D.', rating: 5, text: 'The wood grain is stunning. Feels handmade.' },
  { author: 'Carlos M.', rating: 4, text: 'Sturdy, seats six comfortably, easy to wipe down.' },
];
const reviewSeedE = [
  { author: 'Yuki T.', rating: 5, text: 'Colors are vibrant and true to the listing. Feels plush underfoot.' },
  { author: 'Leah B.', rating: 4, text: 'Beautiful pattern, sheds a little initially but settles after a week.' },
  { author: 'Imran Q.', rating: 5, text: 'Transformed the living room. Incredible value for handwoven.' },
];

export const products: Product[] = [
  {
    id: 'p1', name: 'Halden 3-Seater Linen Sofa', brand: 'Pepperfry', category: 'seating',
    price: 42999, mrp: 54999, rating: 4.7, reviewCount: 214,
    reviews: makeReviews(reviewSeedA, 4),
    dimensions: '214 × 92 × 88 cm', material: 'Solid pine + linen weave', colorway: 'Driftwood Grey', weight: '48 kg', warranty: '3 years structural', delivery: '7–10 days, white-glove',
    tags: ['new', 'bestseller'], image: img.sofa1, imageAlt: 'Elegant grey sofa with decorative cushion', badges: ['White-glove delivery', 'Made in India'],
    stores: pickStores(3, 'Pepperfry'),
  },
  {
    id: 'p2', name: 'Saffron Velvet Sectional', brand: 'Home Centre', category: 'seating',
    price: 68999, mrp: 79999, rating: 4.8, reviewCount: 132,
    reviews: makeReviews(reviewSeedA, 3),
    dimensions: '286 × 168 × 84 cm', material: 'Kiln-dried hardwood + velvet', colorway: 'Burnt Saffron', weight: '72 kg', warranty: '5 years structural', delivery: '10–14 days, assembly included',
    tags: ['bestseller'], image: img.sofa2, imageAlt: 'Luxurious living room with velvet sofa', badges: ['Assembly included', 'Upholstery protector kit'],
    stores: pickStores(3, 'Home Centre'),
  },
  {
    id: 'p3', name: 'Linden Beige 2-Seater', brand: 'Urban Ladder', category: 'seating',
    price: 32499, mrp: 39999, rating: 4.6, reviewCount: 98,
    reviews: makeReviews(reviewSeedA, 3),
    dimensions: '182 × 88 × 82 cm', material: 'Engineered wood + boucle', colorway: 'Oat Beige', weight: '39 kg', warranty: '2 years', delivery: '5–8 days',
    tags: ['new'], image: img.sofa3, imageAlt: 'Beige sofa with plush cushions', badges: ['Tool-free assembly'],
    stores: pickStores(3, 'Urban Ladder'),
  },
  {
    id: 'p4', name: 'Sage Garden Lounger', brand: 'West Elm', category: 'seating',
    price: 89999, mrp: 104999, rating: 4.9, reviewCount: 76,
    reviews: makeReviews(reviewSeedA, 3),
    dimensions: '196 × 96 × 90 cm', material: 'FSC-certified teak + linen', colorway: 'Sage Green', weight: '55 kg', warranty: '5 years', delivery: '14–21 days',
    tags: ['fair-trade'], image: img.sofa6, imageAlt: 'Green velour sofa', badges: ['Fair Trade Certified', 'FSC wood'],
    stores: pickStores(3, 'West Elm'),
  },
  {
    id: 'p5', name: 'Mira Articulated Armchair', brand: 'Pottery Barn', category: 'seating',
    price: 24999, mrp: 31999, rating: 4.5, reviewCount: 154,
    reviews: makeReviews(reviewSeedA, 3),
    dimensions: '82 × 78 × 76 cm', material: 'Oak frame + top-grain leather', colorway: 'Saddle Tan', weight: '18 kg', warranty: '3 years', delivery: '8–12 days',
    tags: ['bestseller'], image: img.sofa4, imageAlt: 'Bright living room with elegant furniture', badges: ['Top-grain leather'],
    stores: pickStores(3, 'Pottery Barn'),
  },
  {
    id: 'p6', name: 'Norrköping Reading Chair', brand: 'IKEA', category: 'seating',
    price: 12999, mrp: 16999, rating: 4.4, reviewCount: 312,
    reviews: makeReviews(reviewSeedA, 3),
    dimensions: '78 × 80 × 74 cm', material: 'Pine + cotton blend', colorway: 'Natural', weight: '14 kg', warranty: '10 years', delivery: '3–5 days, flat-pack',
    tags: ['value'], image: img.sofa5, imageAlt: 'Modern living room with settee and poufs', badges: ['Flat-pack', '10-year guarantee'],
    stores: pickStores(3, 'IKEA'),
  },
  {
    id: 'p7', name: 'Solstice Table Lamp', brand: 'Ellementry', category: 'lighting',
    price: 4299, mrp: 5999, rating: 4.6, reviewCount: 88,
    reviews: makeReviews(reviewSeedB, 3),
    dimensions: '38 × 38 × 64 cm', material: 'Ceramic + linen shade', colorway: 'Terracotta', weight: '3.2 kg', warranty: '1 year', delivery: '4–6 days',
    tags: ['new'], image: img.lamp1, imageAlt: 'Minimalist vases and lamp on table', badges: ['Hand-glazed'],
    stores: pickStores(3, 'Ellementry'),
  },
  {
    id: 'p8', name: 'Meridian Floor Lamp', brand: 'West Elm', category: 'lighting',
    price: 12999, mrp: 15999, rating: 4.8, reviewCount: 64,
    reviews: makeReviews(reviewSeedB, 3),
    dimensions: '35 × 35 × 152 cm', material: 'Brass + opal glass', colorway: 'Aged Brass', weight: '5.6 kg', warranty: '2 years', delivery: '7–10 days',
    tags: ['bestseller'], image: img.lamp4, imageAlt: 'Elegant lamp with tall vase', badges: ['Dimmable LED included'],
    stores: pickStores(3, 'West Elm'),
  },
  {
    id: 'p9', name: 'Ember Vintage Table Lamp', brand: 'Home Centre', category: 'lighting',
    price: 3999, mrp: 5499, rating: 4.3, reviewCount: 121,
    reviews: makeReviews(reviewSeedB, 3),
    dimensions: '28 × 28 × 52 cm', material: 'Cast iron + burlap shade', colorway: 'Rust Black', weight: '4.1 kg', warranty: '1 year', delivery: '3–6 days',
    tags: ['value'], image: img.lamp3, imageAlt: 'Rustic interior with vintage lamp', badges: ['Edison bulb included'],
    stores: pickStores(3, 'Home Centre'),
  },
  {
    id: 'p10', name: 'Lumière Pendant Trio', brand: 'Urban Ladder', category: 'lighting',
    price: 18999, mrp: 23999, rating: 4.7, reviewCount: 42,
    reviews: makeReviews(reviewSeedB, 3),
    dimensions: '3 × Ø30 cm each', material: 'Hand-blown glass + brass', colorway: 'Smoke + Brass', weight: '2.4 kg', warranty: '2 years', delivery: '10–14 days',
    tags: ['new'], image: img.lamp5, imageAlt: 'Stylish minimalist lamp with floral arrangement', badges: ['Hand-blown glass', 'Hardwiring kit'],
    stores: pickStores(3, 'Urban Ladder'),
  },
  {
    id: 'p11', name: 'Aalto Bedside Sconce', brand: 'IKEA', category: 'lighting',
    price: 2299, mrp: 2999, rating: 4.5, reviewCount: 203,
    reviews: makeReviews(reviewSeedB, 3),
    dimensions: '14 × 14 × 28 cm', material: 'Aluminium + plastic', colorway: 'White', weight: '0.9 kg', warranty: '2 years', delivery: '2–4 days',
    tags: ['value'], image: img.lamp2, imageAlt: 'Room with lamp and vases', badges: ['Plug-in, no hardwire'],
    stores: pickStores(3, 'IKEA'),
  },
  {
    id: 'p12', name: 'Halo Mirror Sconce', brand: 'Pepperfry', category: 'lighting',
    price: 6499, mrp: 8499, rating: 4.4, reviewCount: 57,
    reviews: makeReviews(reviewSeedB, 3),
    dimensions: '22 × 10 × 42 cm', material: 'Mirror glass + steel', colorway: 'Antique Gold', weight: '1.8 kg', warranty: '1 year', delivery: '5–7 days',
    tags: [], image: img.lamp6, imageAlt: 'Minimalist mirror with vase and lamp', badges: ['Mirror-front design'],
    stores: pickStores(3, 'Pepperfry'),
  },
  {
    id: 'p13', name: 'Aspen Upholstered Queen Bed', brand: 'Pepperfry', category: 'bedroom',
    price: 38999, mrp: 49999, rating: 4.7, reviewCount: 189,
    reviews: makeReviews(reviewSeedC, 3),
    dimensions: '208 × 162 × 112 cm', material: 'Sheesham wood + velvet', colorway: 'Midnight Navy', weight: '64 kg', warranty: '5 years structural', delivery: '8–12 days, assembly included',
    tags: ['bestseller'], image: img.bed1, imageAlt: 'Elegant bedroom with classic bed', badges: ['Assembly included', 'Storage-ready base'],
    stores: pickStores(3, 'Pepperfry'),
  },
  {
    id: 'p14', name: 'Halo Modern Platform Bed', brand: 'Urban Ladder', category: 'bedroom',
    price: 44999, mrp: 56999, rating: 4.8, reviewCount: 73,
    reviews: makeReviews(reviewSeedC, 3),
    dimensions: '210 × 158 × 96 cm', material: 'Acacia wood + boucle', colorway: 'Cloud Ivory', weight: '58 kg', warranty: '5 years', delivery: '10–14 days',
    tags: ['new'], image: img.bed2, imageAlt: 'Modern bedroom with elegant decor', badges: ['Low-profile frame'],
    stores: pickStores(3, 'Urban Ladder'),
  },
  {
    id: 'p15', name: 'Marlow Velvet Headboard', brand: 'Home Centre', category: 'bedroom',
    price: 18999, mrp: 24999, rating: 4.6, reviewCount: 61,
    reviews: makeReviews(reviewSeedC, 3),
    dimensions: '160 × 8 × 120 cm', material: 'Velvet + foam', colorway: 'Forest Emerald', weight: '12 kg', warranty: '2 years', delivery: '6–9 days',
    tags: [], image: img.bed3, imageAlt: 'Inviting bedroom with warm tones', badges: ['Wall-mount hardware'],
    stores: pickStores(3, 'Home Centre'),
  },
  {
    id: 'p16', name: 'Kingsdown Mattress Set', brand: 'Pottery Barn', category: 'bedroom',
    price: 59999, mrp: 74999, rating: 4.9, reviewCount: 104,
    reviews: makeReviews(reviewSeedC, 3),
    dimensions: '200 × 160 × 30 cm', material: 'Pocket springs + latex', colorway: 'Cloud White', weight: '42 kg', warranty: '10 years', delivery: '7–10 days',
    tags: ['bestseller'], image: img.bed4, imageAlt: 'Luxurious headboard with textured pillows', badges: ['100-night trial', '10-year warranty'],
    stores: pickStores(3, 'Pottery Barn'),
  },
  {
    id: 'p17', name: 'Willow Linen Duvet Set', brand: 'West Elm', category: 'bedroom',
    price: 8999, mrp: 11999, rating: 4.5, reviewCount: 167,
    reviews: makeReviews(reviewSeedC, 3),
    dimensions: 'Queen + 2 shams', material: '100% French flax linen', colorway: 'Stone', weight: '2.1 kg', warranty: '1 year', delivery: '3–5 days',
    tags: ['fair-trade'], image: img.bed5, imageAlt: 'Modern bedroom with green bedding', badges: ['Stone-washed', 'OEKO-TEX certified'],
    stores: pickStores(3, 'West Elm'),
  },
  {
    id: 'p18', name: 'Cloud Touch Pillow Pair', brand: 'IKEA', category: 'bedroom',
    price: 1499, mrp: 2299, rating: 4.4, reviewCount: 412,
    reviews: makeReviews(reviewSeedC, 3),
    dimensions: '50 × 80 cm (×2)', material: 'Microfibre cover', colorway: 'Soft White', weight: '0.7 kg', warranty: '1 year', delivery: '2–4 days',
    tags: ['value'], image: img.bed6, imageAlt: 'Velvet pillows on a made bed', badges: ['Machine washable'],
    stores: pickStores(3, 'IKEA'),
  },
  {
    id: 'p19', name: 'Oakridge Dining Set (6)', brand: 'Urban Ladder', category: 'tables',
    price: 52999, mrp: 67999, rating: 4.7, reviewCount: 86,
    reviews: makeReviews(reviewSeedD, 3),
    dimensions: '180 × 90 × 76 cm table', material: 'Solid white oak', colorway: 'Natural Oak', weight: '54 kg', warranty: '5 years', delivery: '10–14 days, assembly included',
    tags: ['bestseller'], image: img.table1, imageAlt: 'Cozy dining setup with wooden table', badges: ['Seats six', 'FSC certified'],
    stores: pickStores(3, 'Urban Ladder'),
  },
  {
    id: 'p20', name: 'Casa Rattan Dining Table', brand: 'Niyamah', category: 'tables',
    price: 34999, mrp: 44999, rating: 4.6, reviewCount: 48,
    reviews: makeReviews(reviewSeedD, 3),
    dimensions: '160 × 90 × 74 cm', material: 'Rattan + mango wood', colorway: 'Honey Cane', weight: '38 kg', warranty: '3 years', delivery: '12–18 days, made-to-order',
    tags: ['new', 'handcrafted'], image: img.table2, imageAlt: 'Sunlit dining room with wicker chairs', badges: ['Handwoven', 'Made-to-order'],
    stores: pickStores(3, 'Niyamah'),
  },
  {
    id: 'p21', name: 'Heritage 8-Seater Dining Table', brand: 'Pepperfry', category: 'tables',
    price: 71999, mrp: 89999, rating: 4.8, reviewCount: 54,
    reviews: makeReviews(reviewSeedD, 3),
    dimensions: '240 × 100 × 76 cm', material: 'Sheesham + veneer', colorway: 'Walnut', weight: '88 kg', warranty: '5 years', delivery: '10–14 days',
    tags: [], image: img.table3, imageAlt: 'Classic dining room with wooden table', badges: ['Extends to 10 seats'],
    stores: pickStores(3, 'Pepperfry'),
  },
  {
    id: 'p22', name: 'Marble + Oak Coffee Table', brand: 'Home Centre', category: 'tables',
    price: 22999, mrp: 28999, rating: 4.5, reviewCount: 92,
    reviews: makeReviews(reviewSeedD, 3),
    dimensions: '120 × 60 × 42 cm', material: 'Carrara marble + oak', colorway: 'Ivory + Oak', weight: '34 kg', warranty: '2 years', delivery: '6–9 days',
    tags: ['new'], image: img.table4, imageAlt: 'Spacious dining room with wooden furniture', badges: ['Sealed marble top'],
    stores: pickStores(3, 'Home Centre'),
  },
  {
    id: 'p23', name: 'Nesting Side Table Set', brand: 'IKEA', category: 'tables',
    price: 4999, mrp: 6499, rating: 4.3, reviewCount: 278,
    reviews: makeReviews(reviewSeedD, 3),
    dimensions: '3 tables, Ø45–55 cm', material: 'Bamboo + metal', colorway: 'Natural + Black', weight: '6.4 kg', warranty: '2 years', delivery: '2–4 days',
    tags: ['value'], image: img.table5, imageAlt: 'Wooden table near living room', badges: ['Nests for storage'],
    stores: pickStores(3, 'IKEA'),
  },
  {
    id: 'p24', name: 'Tigris Handwoven Area Rug', brand: 'Home Centre', category: 'rugs',
    price: 15999, mrp: 21999, rating: 4.7, reviewCount: 113,
    reviews: makeReviews(reviewSeedE, 3),
    dimensions: '240 × 170 cm', material: 'Handwoven wool', colorway: 'Persian Ochre', weight: '9.2 kg', warranty: '2 years', delivery: '5–8 days',
    tags: ['bestseller'], image: img.rug1, imageAlt: 'Handwoven rug with geometric patterns', badges: ['Handwoven', 'Natural wool'],
    stores: pickStores(3, 'Home Centre'),
  },
  {
    id: 'p25', name: 'Bazaar Heritage Runner', brand: 'Pepperfry', category: 'rugs',
    price: 8999, mrp: 12999, rating: 4.5, reviewCount: 89,
    reviews: makeReviews(reviewSeedE, 3),
    dimensions: '300 × 80 cm', material: 'Cotton flatweave', colorway: 'Madder Red', weight: '4.1 kg', warranty: '1 year', delivery: '4–6 days',
    tags: ['value'], image: img.rug2, imageAlt: 'Rolled carpets in a bazaar', badges: ['Reversible', 'Machine washable'],
    stores: pickStores(3, 'Pepperfry'),
  },
  {
    id: 'p26', name: 'Mist Shag Rug', brand: 'Urban Ladder', category: 'rugs',
    price: 12999, mrp: 16999, rating: 4.6, reviewCount: 71,
    reviews: makeReviews(reviewSeedE, 3),
    dimensions: '200 × 140 cm', material: 'Microfibre shag', colorway: 'Teal Mist', weight: '7.8 kg', warranty: '2 years', delivery: '5–7 days',
    tags: ['new'], image: img.rug3, imageAlt: 'Textured carpet with teal detail', badges: ['Non-slip backing'],
    stores: pickStores(3, 'Urban Ladder'),
  },
  {
    id: 'p27', name: 'Olive Leaf Flatweave', brand: 'West Elm', category: 'rugs',
    price: 21999, mrp: 28999, rating: 4.8, reviewCount: 46,
    reviews: makeReviews(reviewSeedE, 3),
    dimensions: '270 × 180 cm', material: 'Jute + cotton', colorway: 'Olive + Sand', weight: '11 kg', warranty: '2 years', delivery: '8–12 days',
    tags: ['fair-trade'], image: img.rug4, imageAlt: 'Beige carpet with leaf design', badges: ['Fair Trade', 'Biodegradable'],
    stores: pickStores(3, 'West Elm'),
  },
  {
    id: 'p28', name: 'Terra Ceramic Vase Trio', brand: 'Ellementry', category: 'decor',
    price: 3499, mrp: 4999, rating: 4.6, reviewCount: 156,
    reviews: makeReviews(reviewSeedB, 3),
    dimensions: '18 / 24 / 30 cm tall', material: 'Hand-glazed stoneware', colorway: 'Terracotta set', weight: '2.6 kg', warranty: '1 year', delivery: '3–5 days',
    tags: ['bestseller'], image: img.lamp1, imageAlt: 'Minimalist vases on table', badges: ['Hand-glazed', 'Food-safe'],
    stores: pickStores(3, 'Ellementry'),
  },
  {
    id: 'p29', name: 'Folio Walnut Frame Set', brand: 'Pottery Barn', category: 'decor',
    price: 2799, mrp: 3999, rating: 4.4, reviewCount: 134,
    reviews: makeReviews(reviewSeedB, 3),
    dimensions: 'Set of 3, A4 each', material: 'Solid walnut + glass', colorway: 'Natural Walnut', weight: '1.4 kg', warranty: '1 year', delivery: '4–6 days',
    tags: [], image: img.lamp6, imageAlt: 'Mirror with decorative vase and lamp', badges: ['Wall + table display'],
    stores: pickStores(3, 'Pottery Barn'),
  },
  {
    id: 'p30', name: 'Verdant Live Plant Planter', brand: 'IKEA', category: 'decor',
    price: 1299, mrp: 1799, rating: 4.3, reviewCount: 321,
    reviews: makeReviews(reviewSeedB, 3),
    dimensions: 'Ø18 × 22 cm', material: 'Stoneware + live plant', colorway: 'Matte White', weight: '1.1 kg', warranty: '30 days plant', delivery: '2–4 days',
    tags: ['value'], image: img.lamp5, imageAlt: 'Floral arrangement with lamp', badges: ['Plant included'],
    stores: pickStores(3, 'IKEA'),
  },
  {
    id: 'p31', name: 'Mira 4-Door Wardrobe', brand: 'Pepperfry', category: 'storage',
    price: 46999, mrp: 59999, rating: 4.6, reviewCount: 78,
    reviews: makeReviews(reviewSeedA, 3),
    dimensions: '200 × 180 × 60 cm', material: 'MDF + acrylic lacquer', colorway: 'Wenge', weight: '94 kg', warranty: '5 years', delivery: '10–14 days, assembly included',
    tags: ['bestseller'], image: img.sofa5, imageAlt: 'Modern room with settee and bookcase', badges: ['Soft-close doors', 'Interior lighting'],
    stores: pickStores(3, 'Pepperfry'),
  },
  {
    id: 'p32', name: 'Stackable Cane Shelf Unit', brand: 'Niyamah', category: 'storage',
    price: 18999, mrp: 24999, rating: 4.5, reviewCount: 39,
    reviews: makeReviews(reviewSeedA, 3),
    dimensions: '180 × 80 × 35 cm', material: 'Rattan + wood frame', colorway: 'Natural Cane', weight: '22 kg', warranty: '3 years', delivery: '12–18 days',
    tags: ['handcrafted'], image: img.table2, imageAlt: 'Dining room with shelves', badges: ['Handwoven', 'Stackable'],
    stores: pickStores(3, 'Niyamah'),
  },
];

export function formatPrice(n: number): string {
  return '₹' + n.toLocaleString('en-IN');
}
