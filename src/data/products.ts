import kettleImg from '../assets/images/product_electric_kettle_1798283530495.jpg';
import toasterImg from '../assets/images/product_steel_toaster_1798283530799.jpg';
import blenderImg from '../assets/images/product_steel_blender_1798283531442.jpg';
import grinderImg from '../assets/images/product_steel_coffee_grinder_1798283553088.jpg';
import saucepanImg from '../assets/images/product_triply_cookware_1798283531509.jpg';
import cookwareSetImg from '../assets/images/product_steel_cookware_set_1798283553073.jpg';
import tiffinImg from '../assets/images/product_tiffin_lunchbox_1798283531596.jpg';
import utensilSetImg from '../assets/images/product_cutlery_utensils_1798283532029.jpg';
import pivotDoorImg from '../assets/images/product_steel_entry_door_1798283551003.jpg';
import glassDoorImg from '../assets/images/product_steel_glass_door_1798283552378.jpg';
import doubleDoorImg from '../assets/images/product_steel_french_door_1798283552734.jpg';
import gatePanelImg from '../assets/images/product_steel_gate_panel_1798283552434.jpg';

export type FinishId = 'sage' | 'basalt' | 'glacier';

export type CategoryId =
  | 'all'
  | 'drinkware'
  | 'utensils'
  | 'electric'
  | 'doors';

export interface ProductVariant {
  label: string;
  price: number;
  weight?: string;
  dimensions?: string;
  power?: string;
}

export interface ProductSpec {
  label: string;
  value: string;
}

export interface Product {
  id: string;
  sku: string;
  name: string;
  category: Exclude<CategoryId, 'all'>;
  categoryLabel: string;
  shortDesc: string;
  description: string;
  material: string;
  image: string;
  imageAlt: string;
  isFlaskCutout?: boolean;
  rating: number;
  reviewCount: number;
  badge?: string;
  inStock: boolean;
  leadTime: string;
  warranty: string;
  finishes: FinishId[];
  defaultVariantIndex: number;
  variants: ProductVariant[];
  specs: ProductSpec[];
  isFreight?: boolean;
}

export interface BagItem {
  productId: string;
  sku: string;
  name: string;
  categoryLabel: string;
  image: string;
  finish: FinishId;
  size: string;
  price: number;
  qty: number;
  isFlaskCutout?: boolean;
  isFreight?: boolean;
}

export interface SavedOrder {
  orderRef: string;
  createdAt: string;
  customerName: string;
  email: string;
  city: string;
  address: string;
  paymentMethod: string;
  deliveryMethod: string;
  subtotal: number;
  discount: number;
  shipping: number;
  total: number;
  items: BagItem[];
}

export const FINISH_META: Record<
  FinishId,
  { name: string; dot: string; coat: string }
> = {
  sage: { name: 'Alpine Sage', dot: '#48634B', coat: 'Matte Powder Coat' },
  basalt: { name: 'Basalt Black', dot: '#222624', coat: 'Anodized Matte Coat' },
  glacier: {
    name: 'Glacier Silver',
    dot: '#B4BDB8',
    coat: 'Satin Brushed Steel',
  },
};

export const CATEGORY_TABS: { id: CategoryId; label: string }[] = [
  { id: 'all', label: 'All Products' },
  { id: 'drinkware', label: 'Drinkware' },
  { id: 'utensils', label: 'Utensils & Cookware' },
  { id: 'electric', label: 'Electric' },
  { id: 'doors', label: 'Steel Doors' },
];

export const PROMO_CODES: Record<
  string,
  { pct: number; minSubtotal: number; label: string }
> = {
  MIA10: { pct: 10, minSubtotal: 0, label: '10% off your order' },
  STEEL15: { pct: 15, minSubtotal: 200, label: '15% off orders over $200' },
};

export const FREE_SHIPPING_THRESHOLD = 75;
export const FLAT_SHIPPING_FEE = 8;
export const EXPRESS_SHIPPING_FEE = 18;
export const FREIGHT_DELIVERY_FEE = 140;

export const FLASK_CUTOUT_IMG =
  'https://www.gstatic.com/aistudio/starter-apps/flask-applet/flask-order-cutout.webp';

export const PRODUCTS: Product[] = [
  // ── Drinkware ─────────────────────────────────────────────
  {
    id: 'alpine-vacuum-flask',
    sku: 'MS-DRK-101',
    name: 'Alpine Vacuum Flask',
    category: 'drinkware',
    categoryLabel: 'Drinkware',
    shortDesc: 'Double-wall 18/8 insulated bottle with machined leakproof lid.',
    description:
      'Engineered for ridge hikes and daily carry, our flagship vacuum-sealed bottle maintains ice-cold water for 24 hours and piping hot drinks for 12 hours with zero exterior condensation.',
    material: '18/8 Stainless Steel',
    image:
      'https://www.gstatic.com/aistudio/starter-apps/flask-applet/flask-showcase-studio.webp',
    imageAlt: 'MIA STEEL Alpine Vacuum Flask on dark architectural slate',
    isFlaskCutout: true,
    rating: 4.9,
    reviewCount: 418,
    badge: 'Flagship',
    inStock: true,
    leadTime: 'Ships in 24 hrs',
    warranty: 'Lifetime steel warranty',
    finishes: ['sage', 'basalt', 'glacier'],
    defaultVariantIndex: 1,
    variants: [
      { label: '750 ml', price: 42, weight: '440 g', dimensions: '254 × Ø82 mm' },
      { label: '950 ml', price: 48, weight: '520 g', dimensions: '278 × Ø88 mm' },
      { label: '1.2 L', price: 54, weight: '610 g', dimensions: '302 × Ø94 mm' },
    ],
    specs: [
      { label: 'Steel Grade', value: '18/8 (304) Food-Grade' },
      { label: 'Cold / Hot Retention', value: '24h cold · 12h hot' },
      { label: 'Interior', value: 'Electropolished, BPA-free' },
      { label: 'Cap', value: 'Dual-threaded leakproof chug lid' },
    ],
  },
  {
    id: 'river-insulated-tumbler',
    sku: 'MS-DRK-102',
    name: 'River Insulated Tumbler',
    category: 'drinkware',
    categoryLabel: 'Drinkware',
    shortDesc: 'Sweat-free outdoor tumbler built for hot pour-overs and cold brew.',
    description:
      'Wide-mouth stainless steel tumbler with tapered base for cup holders and pack pockets. Powder-coated for confident wet-hand grip from early camp mornings to commutes.',
    material: '18/8 Stainless Steel',
    image:
      'https://www.gstatic.com/aistudio/starter-apps/flask-applet/flask-showcase-river.webp',
    imageAlt: 'MIA STEEL River Insulated Tumbler beside a mountain river',
    rating: 4.8,
    reviewCount: 192,
    inStock: true,
    leadTime: 'Ships in 24 hrs',
    warranty: 'Lifetime steel warranty',
    finishes: ['sage', 'basalt', 'glacier'],
    defaultVariantIndex: 0,
    variants: [
      { label: '470 ml', price: 36, weight: '310 g', dimensions: '172 × Ø82 mm' },
      { label: '600 ml', price: 44, weight: '365 g', dimensions: '198 × Ø84 mm' },
    ],
    specs: [
      { label: 'Steel Grade', value: '18/8 Double-Wall Vacuum' },
      { label: 'Retention', value: '16h cold · 8h hot' },
      { label: 'Base', value: 'Silicone anti-slip coaster ring' },
      { label: 'Dishwasher Safe', value: 'Yes (top rack lid)' },
    ],
  },
  {
    id: 'summit-hot-thermos',
    sku: 'MS-DRK-103',
    name: 'Summit Hot Thermos',
    category: 'drinkware',
    categoryLabel: 'Drinkware',
    shortDesc: 'Expedition high-volume thermos with twist-pour steel cup lid.',
    description:
      'Built for cold-weather climbs and long site days. Copper-lined vacuum insulation preserves boiling water temperature up to 18 hours with an insulated outer drinking cup.',
    material: 'Copper-Lined 18/8 Steel',
    image:
      'https://www.gstatic.com/aistudio/starter-apps/flask-applet/flask-thermal-hot.webp',
    imageAlt: 'MIA STEEL Summit Hot Thermos in alpine sunrise light',
    rating: 4.9,
    reviewCount: 127,
    inStock: true,
    leadTime: 'Ships in 24 hrs',
    warranty: 'Lifetime steel warranty',
    finishes: ['sage', 'basalt', 'glacier'],
    defaultVariantIndex: 0,
    variants: [
      { label: '1.0 L', price: 58, weight: '620 g', dimensions: '295 × Ø90 mm' },
      { label: '1.5 L', price: 68, weight: '790 g', dimensions: '338 × Ø102 mm' },
    ],
    specs: [
      { label: 'Insulation', value: 'Copper-lined triple shield' },
      { label: 'Hot Retention', value: '18h at 70°C+' },
      { label: 'Stopper', value: '360° twist-pour valve' },
      { label: 'Finish', value: 'Impact-resistant powder coat' },
    ],
  },

  // ── Utensils & Cookware ───────────────────────────────────
  {
    id: 'tri-ply-saucepan',
    sku: 'MS-UTN-201',
    name: 'Tri-Ply Steel Saucepan',
    category: 'utensils',
    categoryLabel: 'Utensils & Cookware',
    shortDesc: 'Bonded 3-layer stainless saucepan with riveted stay-cool handle.',
    description:
      'Heavy-gauge 18/8 stainless steel wrapped around a responsive aluminum core for fast, even heating across induction, gas, and ceramic stovetops. Oven-safe to 260°C.',
    material: 'Tri-Ply Bonded 18/8 Steel',
    image: saucepanImg,
    imageAlt: 'Brushed stainless steel tri-ply saucepan with fitted steel lid',
    rating: 4.9,
    reviewCount: 164,
    badge: 'Best Seller',
    inStock: true,
    leadTime: 'Ships in 1–2 days',
    warranty: '10-year cookware warranty',
    finishes: ['glacier', 'basalt'],
    defaultVariantIndex: 1,
    variants: [
      { label: '1.8 L · 16 cm', price: 98, weight: '1.1 kg', dimensions: '160 × 95 mm' },
      { label: '2.8 L · 20 cm', price: 118, weight: '1.4 kg', dimensions: '200 × 105 mm' },
      { label: '3.8 L · 22 cm', price: 134, weight: '1.7 kg', dimensions: '220 × 118 mm' },
    ],
    specs: [
      { label: 'Construction', value: '3-Ply (304 / Aluminum / 430)' },
      { label: 'Stovetop', value: 'Induction, Gas, Electric, Ceramic' },
      { label: 'Oven Safe', value: 'Up to 260°C with steel lid' },
      { label: 'Edge', value: 'Rolled drip-free pouring rim' },
    ],
  },
  {
    id: 'chef-cookware-set',
    sku: 'MS-UTN-202',
    name: 'Chef 3-Piece Cookware Set',
    category: 'utensils',
    categoryLabel: 'Utensils & Cookware',
    shortDesc: 'Essential skillet, lidded stockpot, and etched mixing bowl trio.',
    description:
      'A disciplined stainless kitchen foundation crafted from thick brushed 18/8 steel. Flared rims, heavy rivets, and laser-etched interior volume marks built for decades of daily cooking.',
    material: 'Heavy-Gauge 18/8 Steel',
    image: cookwareSetImg,
    imageAlt: 'Three-piece brushed stainless steel skillet, bowl, and stockpot set',
    rating: 4.9,
    reviewCount: 93,
    badge: 'Value Set',
    inStock: true,
    leadTime: 'Ships in 2–3 days',
    warranty: '10-year cookware warranty',
    finishes: ['glacier'],
    defaultVariantIndex: 0,
    variants: [
      { label: '3-Piece Core', price: 248, weight: '4.6 kg', dimensions: '24 cm Pan · 5.5 L Pot · 3 L Bowl' },
      { label: '5-Piece Studio', price: 288, weight: '6.2 kg', dimensions: 'Adds 20 cm Sauté + Colander' },
    ],
    specs: [
      { label: 'Wall Thickness', value: '2.6 mm tri-ply base' },
      { label: 'Cooktop Ready', value: 'Induction magnetic base' },
      { label: 'Surface', value: 'Satin brushed low-scuff finish' },
      { label: 'Care', value: 'Dishwasher safe' },
    ],
  },
  {
    id: 'insulated-tiffin-carrier',
    sku: 'MS-UTN-203',
    name: 'Insulated Tiffin Carrier',
    category: 'utensils',
    categoryLabel: 'Utensils & Cookware',
    shortDesc: 'Two-tier vacuum steel food carrier with leak-seal clasps.',
    description:
      'Keep meals hot or crisp for up to 6 hours without plastic containers. Brushed stainless cylinders lock tight with precision tension latches and an alpine sage woven carry strap.',
    material: '18/8 Stainless Steel',
    image: tiffinImg,
    imageAlt: 'Two-tier stainless steel insulated tiffin lunchbox with alpine sage lid',
    rating: 4.8,
    reviewCount: 141,
    inStock: true,
    leadTime: 'Ships in 24 hrs',
    warranty: '10-year steel warranty',
    finishes: ['sage', 'glacier', 'basalt'],
    defaultVariantIndex: 0,
    variants: [
      { label: '2-Tier · 1.2 L', price: 64, weight: '720 g', dimensions: '165 × Ø132 mm' },
      { label: '3-Tier · 1.8 L', price: 84, weight: '960 g', dimensions: '220 × Ø132 mm' },
    ],
    specs: [
      { label: 'Thermal Hold', value: '6h hot · 8h cold' },
      { label: 'Sealing', value: 'Food-grade silicone gasket per tier' },
      { label: 'Clasps', value: 'Machined spring-lock steel latches' },
      { label: 'Free From', value: 'BPA, BPS, phthalates' },
    ],
  },
  {
    id: 'forged-utensil-set',
    sku: 'MS-UTN-204',
    name: 'Forged 7-Piece Utensil Set',
    category: 'utensils',
    categoryLabel: 'Utensils & Cookware',
    shortDesc: 'Full-tang ladle, spatula, tongs, whisk, server, spoon, and fork.',
    description:
      'Balanced, single-piece forged 18/8 steel kitchen tools with satin-brushed ergonomic handles that resist bending, warping, and rust in commercial or home kitchens.',
    material: 'Forged 18/8 Steel',
    image: utensilSetImg,
    imageAlt: 'Seven forged brushed stainless steel kitchen utensils arranged flat',
    rating: 4.9,
    reviewCount: 215,
    inStock: true,
    leadTime: 'Ships in 24 hrs',
    warranty: '10-year steel warranty',
    finishes: ['glacier', 'basalt'],
    defaultVariantIndex: 0,
    variants: [
      { label: '7-Piece Kitchen', price: 82, weight: '890 g', dimensions: '26–33 cm lengths' },
      { label: '12-Piece Pro', price: 96, weight: '1.4 kg', dimensions: 'Adds 4 steak knives + stand' },
    ],
    specs: [
      { label: 'Construction', value: 'Full-tang weighted handles' },
      { label: 'Finish', value: 'Bead-blasted matte satin' },
      { label: 'Heat Rating', value: 'Safe to 400°C' },
      { label: 'Storage', value: 'Integrated end hang notches' },
    ],
  },

  // ── Electric Appliances ───────────────────────────────────
  {
    id: 'gooseneck-electric-kettle',
    sku: 'MS-ELC-301',
    name: 'Gooseneck Electric Kettle',
    category: 'electric',
    categoryLabel: 'Electric',
    shortDesc: 'Precision-pour stainless kettle with ±1°C variable warming base.',
    description:
      'Designed for balanced pour-over coffee and loose-leaf tea. A 1200W concealed heating element brings water to target temperature quickly, while the counterbalanced handle delivers laminar flow.',
    material: '304 Steel · Matte Base',
    image: kettleImg,
    imageAlt: 'Brushed stainless steel electric gooseneck kettle on minimalist base',
    rating: 4.9,
    reviewCount: 289,
    badge: 'New Release',
    inStock: true,
    leadTime: 'Ships in 1–2 days',
    warranty: '2-year electric warranty',
    finishes: ['glacier', 'basalt', 'sage'],
    defaultVariantIndex: 0,
    variants: [
      { label: '0.9 L · 1200W', price: 129, power: '1200 W · 110–240 V', dimensions: '240 × 175 × 205 mm' },
      { label: '1.2 L · 1500W', price: 149, power: '1500 W · 110–240 V', dimensions: '258 × 185 × 228 mm' },
    ],
    specs: [
      { label: 'Temp Range', value: '40°C – 100°C (±1°C PID)' },
      { label: 'Keep Warm', value: '60-minute hold function' },
      { label: 'Interior', value: '100% plastic-free stainless' },
      { label: 'Safety', value: 'Auto boil-dry shutoff' },
    ],
  },
  {
    id: 'brushed-steel-toaster',
    sku: 'MS-ELC-302',
    name: 'Brushed 2-Slice Toaster',
    category: 'electric',
    categoryLabel: 'Electric',
    shortDesc: 'Architectural stainless toaster with 6-stage dial and sage lever.',
    description:
      'Heavy brushed 18/8 housing engineered to eliminate flex and uneven heating. Extra-wide self-centering slots handle thick sourdough loaves, with dedicated defrost and reheat modes.',
    material: 'Brushed 18/8 Steel',
    image: toasterImg,
    imageAlt: 'Brushed stainless steel 2-slice electric toaster with sage dial',
    rating: 4.8,
    reviewCount: 152,
    inStock: true,
    leadTime: 'Ships in 1–2 days',
    warranty: '2-year electric warranty',
    finishes: ['sage', 'glacier', 'basalt'],
    defaultVariantIndex: 0,
    variants: [
      { label: '2-Slice · 950W', price: 114, power: '950 W · 110–240 V', dimensions: '278 × 182 × 198 mm' },
      { label: '4-Slice · 1600W', price: 129, power: '1600 W · 110–240 V', dimensions: '304 × 292 × 198 mm' },
    ],
    specs: [
      { label: 'Slot Width', value: '38 mm extra-wide self-centering' },
      { label: 'Controls', value: '6-level shade dial, Defrost, Reheat' },
      { label: 'Crumb Tray', value: 'Removable brushed steel tray' },
      { label: 'Cord Wrap', value: 'Concealed under-base channel' },
    ],
  },
  {
    id: 'pro-countertop-blender',
    sku: 'MS-ELC-303',
    name: 'Pro Countertop Blender',
    category: 'electric',
    categoryLabel: 'Electric',
    shortDesc: 'High-torque stainless motor base with thick borosilicate jar.',
    description:
      'Crushes ice, nuts, and whole produce with a 1400W brushless motor housed in a damped brushed steel chassis. Features hardened Japanese steel 6-wing blades and stepless rotary control.',
    material: '304 Steel · Borosilicate Glass',
    image: blenderImg,
    imageAlt: 'Stainless steel countertop electric blender with glass pitcher',
    rating: 4.9,
    reviewCount: 118,
    inStock: true,
    leadTime: 'Ships in 2–3 days',
    warranty: '2-year electric warranty',
    finishes: ['basalt', 'glacier'],
    defaultVariantIndex: 0,
    variants: [
      { label: '1.5 L · 1200W', price: 168, power: '1200 W · 22,000 RPM', dimensions: '175 × 175 × 410 mm' },
      { label: '2.0 L · 1400W', price: 198, power: '1400 W · 26,000 RPM', dimensions: '190 × 190 × 438 mm' },
    ],
    specs: [
      { label: 'Motor Base', value: 'Machined steel acoustic damper' },
      { label: 'Blades', value: '6-point hardened stainless steel' },
      { label: 'Jar', value: 'Thermal-shock borosilicate glass' },
      { label: 'Noise', value: '68 dB at mid speed' },
    ],
  },
  {
    id: 'electric-burr-grinder',
    sku: 'MS-ELC-304',
    name: 'Electric Burr Grinder',
    category: 'electric',
    categoryLabel: 'Electric',
    shortDesc: '40-step stainless conical burr grinder for espresso to cold brew.',
    description:
      'Low-retention vertical chute and CNC-machined 40 mm stainless burrs ensure uniform particle sizing with minimal static. Knurled aluminum dial locks cleanly across 40 precision settings.',
    material: 'Brushed Steel · Anodized Dial',
    image: grinderImg,
    imageAlt: 'Brushed stainless steel electric burr coffee grinder with matte dial',
    rating: 4.9,
    reviewCount: 204,
    inStock: true,
    leadTime: 'Ships in 1–2 days',
    warranty: '2-year electric warranty',
    finishes: ['basalt', 'glacier'],
    defaultVariantIndex: 0,
    variants: [
      { label: '40 mm Conical', price: 148, power: '180 W · Low RPM', dimensions: '128 × 178 × 292 mm' },
      { label: '55 mm Flat Burr', price: 172, power: '260 W · High Torque', dimensions: '142 × 192 × 318 mm' },
    ],
    specs: [
      { label: 'Grind Steps', value: '40 calibrated micro-clicks' },
      { label: 'Retention', value: '< 0.2 g anti-static chute' },
      { label: 'Catch Cup', value: 'Magnetic matte stainless dosing cup' },
      { label: 'Hopper', value: '100 g single-dose sealed lid' },
    ],
  },

  // ── Steel Design Doors ────────────────────────────────────
  {
    id: 'fluted-pivot-entry-door',
    sku: 'MS-DOR-401',
    name: 'Fluted Pivot Entry Door',
    category: 'doors',
    categoryLabel: 'Steel Doors',
    shortDesc: 'Architectural ribbed 304 steel & matte basalt pivot entrance door.',
    description:
      'Statement residential entrance engineered with vertical brushed stainless fluting, thermally broken steel core, concealed hydraulic pivot hinge, and multi-point deadbolt security.',
    material: '304 Marine-Grade Steel',
    image: pivotDoorImg,
    imageAlt: 'Modern fluted stainless steel and matte basalt black pivot entry door',
    rating: 5.0,
    reviewCount: 38,
    badge: 'Architectural',
    inStock: true,
    leadTime: 'Made to order · 10–14 days',
    warranty: '15-year structural warranty',
    finishes: ['basalt', 'glacier', 'sage'],
    defaultVariantIndex: 0,
    isFreight: true,
    variants: [
      { label: '1000 × 2200 mm', price: 1890, weight: '142 kg', dimensions: '1000 × 2200 × 70 mm' },
      { label: '1200 × 2400 mm', price: 2190, weight: '174 kg', dimensions: '1200 × 2400 × 75 mm' },
      { label: '1400 × 2600 mm', price: 2450, weight: '205 kg', dimensions: '1400 × 2600 × 80 mm' },
    ],
    specs: [
      { label: 'Core', value: 'Rockwool acoustic + thermal break' },
      { label: 'Hardware', value: 'Concealed 360° pivot + 5-point lock' },
      { label: 'Steel Thickness', value: '2.0 mm exterior fluted skin' },
      { label: 'Weather Rating', value: 'IP65 perimeter EPDM seals' },
    ],
  },
  {
    id: 'fluted-glass-interior-door',
    sku: 'MS-DOR-402',
    name: 'Fluted Glass Interior Door',
    category: 'doors',
    categoryLabel: 'Steel Doors',
    shortDesc: 'Slim-profile stainless frame door with vertical reeded glass.',
    description:
      'Brings calm daylight between offices, kitchens, and hallways while preserving visual privacy. Welded slimline 304 steel stile with tempered laminated fluted architectural glass.',
    material: 'Brushed Steel · Fluted Glass',
    image: glassDoorImg,
    imageAlt: 'Slim brushed stainless steel frame interior door with fluted glass',
    rating: 4.9,
    reviewCount: 64,
    inStock: true,
    leadTime: 'Ships in 7–10 days',
    warranty: '10-year frame warranty',
    finishes: ['glacier', 'basalt'],
    defaultVariantIndex: 0,
    isFreight: true,
    variants: [
      { label: '800 × 2100 mm', price: 940, weight: '54 kg', dimensions: '800 × 2100 × 38 mm' },
      { label: '900 × 2200 mm', price: 1080, weight: '62 kg', dimensions: '900 × 2200 × 38 mm' },
      { label: '1000 × 2400 mm', price: 1220, weight: '72 kg', dimensions: '1000 × 2400 × 40 mm' },
    ],
    specs: [
      { label: 'Glass', value: '10 mm tempered fluted safety glass' },
      { label: 'Profile', value: '24 mm ultra-slim welded steel' },
      { label: 'Acoustic Rating', value: '32 dB sound attenuation' },
      { label: 'Includes', value: 'Frame, magnetic latch & lever handle' },
    ],
  },
  {
    id: 'double-security-entry-door',
    sku: 'MS-DOR-403',
    name: 'Double Security Entry Door',
    category: 'doors',
    categoryLabel: 'Steel Doors',
    shortDesc: 'Double-leaf brushed steel facade door with sage anodized inlay.',
    description:
      'Heavy-duty architectural double entrance combining laser-true geometric panel geometry, alpine sage anodized trim lines, reinforced internal steel ribs, and recessed pull bars.',
    material: '316 Exterior Stainless Steel',
    image: doubleDoorImg,
    imageAlt: 'Double-leaf brushed stainless steel security entry door with sage inlay',
    rating: 5.0,
    reviewCount: 29,
    badge: 'Flagship Door',
    inStock: true,
    leadTime: 'Made to order · 14–18 days',
    warranty: '15-year structural warranty',
    finishes: ['sage', 'glacier', 'basalt'],
    defaultVariantIndex: 0,
    isFreight: true,
    variants: [
      { label: '1600 × 2200 mm', price: 2650, weight: '220 kg', dimensions: '1600 × 2200 × 75 mm' },
      { label: '1800 × 2400 mm', price: 2920, weight: '258 kg', dimensions: '1800 × 2400 × 80 mm' },
      { label: '2000 × 2400 mm', price: 3190, weight: '286 kg', dimensions: '2000 × 2400 × 80 mm' },
    ],
    specs: [
      { label: 'Steel Grade', value: '316 coastal corrosion-resistant' },
      { label: 'Security', value: 'Class 4 reinforced multi-bolt' },
      { label: 'Inlay Trim', value: 'Anodized alpine sage reveal lines' },
      { label: 'Installation', value: 'Pre-hung frame with anchor lugs' },
    ],
  },
  {
    id: 'slatted-courtyard-gate',
    sku: 'MS-DOR-404',
    name: 'Slatted Courtyard Steel Gate',
    category: 'doors',
    categoryLabel: 'Steel Doors',
    shortDesc: 'Horizontal powder-coated alpine sage slats with brushed steel ribs.',
    description:
      'Architectural outdoor gate designed for villa courtyards and side entries. Hot-dip galvanized stainless frame finished in UV-stable matte powder coat with heavy-duty stainless hinges.',
    material: '304 Steel · UV Powder Coat',
    image: gatePanelImg,
    imageAlt: 'Horizontal slatted alpine sage and brushed stainless steel courtyard gate',
    rating: 4.9,
    reviewCount: 47,
    inStock: true,
    leadTime: 'Made to order · 10–14 days',
    warranty: '15-year exterior warranty',
    finishes: ['sage', 'basalt', 'glacier'],
    defaultVariantIndex: 0,
    isFreight: true,
    variants: [
      { label: '1200 × 1800 mm', price: 1420, weight: '84 kg', dimensions: '1200 × 1800 × 50 mm' },
      { label: '1500 × 1800 mm', price: 1640, weight: '98 kg', dimensions: '1500 × 1800 × 50 mm' },
      { label: '1800 × 2000 mm', price: 1860, weight: '122 kg', dimensions: '1800 × 2000 × 55 mm' },
    ],
    specs: [
      { label: 'Coating', value: 'Exterior architectural UV matte coat' },
      { label: 'Hinges', value: 'Adjustable heavy-load 304 steel' },
      { label: 'Lock Box', value: 'Mortise lock + lever included' },
      { label: 'Automation', value: 'Ready for smart electric strike' },
    ],
  },
];

export const STEEL_DOOR_PRODUCTS = PRODUCTS.filter((p) => p.category === 'doors');

export function formatMoney(amount: number): string {
  return `$${amount.toLocaleString('en-US', {
    minimumFractionDigits: amount % 1 === 0 ? 0 : 2,
    maximumFractionDigits: 2,
  })}`;
}
