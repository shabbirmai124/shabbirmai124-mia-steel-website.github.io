import kettleImg from '../assets/images/product_espresso_machine_1798284372294.jpg';
import toasterImg from '../assets/images/product_air_fryer_1798285070342.jpg';
import blenderImg from '../assets/images/product_air_fryer_1798285070342.jpg';
import grinderImg from '../assets/images/product_espresso_machine_1798284372294.jpg';
import saucepanImg from '../assets/images/product_damascus_knife_1798285068707.jpg';
import cookwareSetImg from '../assets/images/product_damascus_knife_1798285068707.jpg';
import tiffinImg from '../assets/images/product_coffee_tumbler_20oz_1798284252749.jpg';
import utensilSetImg from '../assets/images/product_damascus_knife_1798285068707.jpg';
import pivotDoorImg from '../assets/images/product_smart_safe_1798285069903.jpg';
import glassDoorImg from '../assets/images/product_smart_safe_1798285069903.jpg';
import doubleDoorImg from '../assets/images/product_smart_safe_1798285069903.jpg';
import gatePanelImg from '../assets/images/product_smart_safe_1798285069903.jpg';
import hoodieBlanketImg from '../assets/images/product_wearable_hoodie_blanket_1798283825362.jpg';
import merinoThrowImg from '../assets/images/product_merino_cashmere_throw_1798283827144.jpg';
import weightedBlanketImg from '../assets/images/product_weighted_recovery_blanket_1798283828401.jpg';
import campBlanketImg from '../assets/images/product_sherpa_camp_blanket_1798283826969.jpg';
import compressionTeeImg from '../assets/images/product_compression_tee_1798284015233.jpg';
import sculptLeggingsImg from '../assets/images/product_sculpt_leggings_1798284015022.jpg';
import pumpHoodieImg from '../assets/images/product_pump_hoodie_1798284016575.jpg';
import trainingShortsImg from '../assets/images/product_training_shorts_1798284015943.jpg';
import massagerImg from '../assets/images/product_recovery_massager_1798284016278.jpg';
import cabinLuggageImg from '../assets/images/product_cabin_luggage_1798284016328.jpg';
import quencher40Img from '../assets/images/product_quencher_40oz_1798284251689.jpg';
import adventureJugImg from '../assets/images/product_adventure_jug_64oz_1798284252427.jpg';
import coffeeTumblerImg from '../assets/images/product_coffee_tumbler_20oz_1798284252749.jpg';
import reversibleHoodieImg from '../assets/images/product_reversible_hoodie_1798284252996.jpg';
import joggersImg from '../assets/images/product_performance_joggers_1798284253296.jpg';
import sportsBraImg from '../assets/images/product_sports_bra_1798284253338.jpg';
import gymDuffleImg from '../assets/images/product_gym_duffle_1798284268263.jpg';
import liftingBeltImg from '../assets/images/product_lifting_belt_1798284268020.jpg';
import steelWatchImg from '../assets/images/product_steel_watch_1798284268956.jpg';
import steelSunglassesImg from '../assets/images/product_steel_sunglasses_1798284268767.jpg';
import steelJewelryImg from '../assets/images/product_steel_jewelry_1798284268851.jpg';
import accessoriesKitImg from '../assets/images/product_accessories_kit_1798284269343.jpg';
import titaniumRingImg from '../assets/images/product_titanium_ring_1798284372080.jpg';
import coldPlungeImg from '../assets/images/product_cold_plunge_1798284371700.jpg';
import espressoMachineImg from '../assets/images/product_espresso_machine_1798284372294.jpg';
import deskOrganizerImg from '../assets/images/product_desk_organizer_1798284372401.jpg';
import damascusKnifeImg from '../assets/images/product_damascus_knife_1798285068707.jpg';
import airFryerImg from '../assets/images/product_air_fryer_1798285070342.jpg';
import smartSafeImg from '../assets/images/product_smart_safe_1798285069903.jpg';
import sculptBodysuitImg from '../assets/images/product_sculpt_bodysuit_1798285071041.jpg';
import ledMaskImg from '../assets/images/product_led_mask_1798285091064.jpg';
import dumbbellsImg from '../assets/images/product_adjustable_dumbbells_1798285092027.jpg';
import uvSmartBottleImg from '../assets/images/product_uv_smart_bottle_1798285092015.jpg';
import tinyPodImg from '../assets/images/product_tiny_pod_1798285092674.jpg';
import zipJacketImg from '../assets/images/product_zip_jacket_1798285738996.jpg';
import muscleTankImg from '../assets/images/product_stringer_tank_1798285743797.jpg';
import flaredLeggingsImg from '../assets/images/product_flared_leggings_1798285741846.jpg';
import liftingStrapsImg from '../assets/images/product_lifting_straps_1798285743116.jpg';
import techKeyboardImg from '../assets/images/tech_mech_keyboard_1798285984778.jpg';
import techMouseImg from '../assets/images/tech_ergo_mouse_1798285983415.jpg';
import techMonitorRiserImg from '../assets/images/tech_monitor_riser_1798285984084.jpg';
import techLaptopStandImg from '../assets/images/tech_laptop_stand_1798285986456.jpg';
import techUsbcHubImg from '../assets/images/tech_usbc_hub_1798285985163.jpg';
import techLightbarImg from '../assets/images/tech_desk_lightbar_1798285981960.jpg';
import apexPureHeroImg from '../assets/images/apex_pure_flask_hero_1798286152450.jpg';
import apexPureBundleImg from '../assets/images/apex_pure_refill_bundle_1798286149801.jpg';
import flaskOrderCutoutImg from '../assets/images/flask-order-cutout.webp';
import flaskShowcaseStudioImg from '../assets/images/flask-showcase-studio.webp';
import flaskShowcaseRiverImg from '../assets/images/flask-showcase-river.webp';
import flaskShowcaseTrailImg from '../assets/images/flask-showcase-trail.webp';
import flaskThermalHotImg from '../assets/images/flask-thermal-hot.webp';

export type FinishId =
  | 'sage'
  | 'basalt'
  | 'glacier'
  | 'sand'
  | 'slate'
  | 'ember';

export type CategoryId =
  | 'all'
  | 'bottles'
  | 'hoodies'
  | 'apparel'
  | 'lounge'
  | 'recovery'
  | 'kitchen'
  | 'appliances'
  | 'doors'
  | 'tech'
  | 'accessories';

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
  serialCode: string;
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
  compareAtPrice?: number;
  lowStockCount?: number;
  isQuoteOnly?: boolean;
  isNew?: boolean;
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
  transactionId?: string;
  idempotencyKey?: string;
  receiptHash?: string;
  hashAlgorithm?: 'SHA-256';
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
  sand: { name: 'Warm Sand', dot: '#C9BEA9', coat: 'Soft Mineral Matte' },
  slate: { name: 'Storm Slate', dot: '#4E5D66', coat: 'Brushed Steel Tint' },
  ember: { name: 'Clay Ember', dot: '#8D5B4C', coat: 'Mineral Oxide Finish' },
};

export const CATEGORY_TABS: { id: CategoryId; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'bottles', label: 'Bottles' },
  { id: 'hoodies', label: 'Hoodies' },
  { id: 'apparel', label: 'Apparel' },
  { id: 'lounge', label: 'Lounge & Beauty' },
  { id: 'recovery', label: 'Recovery & Pods' },
  { id: 'kitchen', label: 'Kitchen' },
  { id: 'appliances', label: 'Appliances' },
  { id: 'doors', label: 'Doors & Security' },
  { id: 'tech', label: 'Desk & Tech' },
  { id: 'accessories', label: 'Luxury & Bundles' },
];

export const PROMO_CODES: Record<
  string,
  { pct: number; minSubtotal: number; label: string }
> = {
  FORGE10: { pct: 10, minSubtotal: 0, label: '10% off your order' },
  MIA10: { pct: 10, minSubtotal: 0, label: '10% off your order' },
  FIT15: { pct: 15, minSubtotal: 120, label: '15% off orders over $120' },
  WARM15: { pct: 15, minSubtotal: 150, label: '15% off orders over $150' },
  STEEL15: { pct: 15, minSubtotal: 200, label: '15% off orders over $200' },
  MIAVIP20: { pct: 20, minSubtotal: 250, label: '20% VIP discount over $250' },
};

let activePromoOverrides: Record<
  string,
  { pct: number; minSubtotal: number; label: string }
> | null = null;

export function syncActivePromos(
  promos: Record<string, { pct: number; minSubtotal: number; label: string }>
): void {
  activePromoOverrides = promos;
}

export function getSafePromo(
  code: string | null | undefined
): { pct: number; minSubtotal: number; label: string } | null {
  if (!code || typeof code !== 'string') return null;
  const cleaned = code.trim().toUpperCase();
  if (!/^[A-Z0-9]{3,16}$/.test(cleaned)) return null;
  const source = activePromoOverrides ?? PROMO_CODES;
  if (!Object.prototype.hasOwnProperty.call(source, cleaned)) return null;
  return source[cleaned];
}

export const FREE_SHIPPING_THRESHOLD = 75;
export const FLAT_SHIPPING_FEE = 8;
export const EXPRESS_SHIPPING_FEE = 18;
export const FREIGHT_DELIVERY_FEE = 140;

export const FLASK_CUTOUT_IMG = flaskOrderCutoutImg;

export const PRODUCTS: Product[] = [
  // ── FLAGSHIP WINNING SYSTEM (MODULAR FILTRATION) (2) ──────
  {
    id: 'apex-pure-filtration-flask',
    sku: 'MS-WIN-001',
    serialCode: 'MIA-2026-WIN001-P1',
    name: 'APEX-PURE Filtration Flask System',
    category: 'bottles',
    categoryLabel: 'Flagship Bottles',
    shortDesc: '18/8 vacuum steel bottle with drop-in replaceable carbon & mineral filter core.',
    description:
      'Engineered to solve the single biggest gap in reusable drinkware: replacing disposable plastic bottles and bulky plastic pitcher filters with one architectural stainless vessel and a replaceable quarter-turn filtration core.',
    material: '18/8 Steel · Replaceable Filter Core',
    image: apexPureHeroImg,
    imageAlt: 'Matte alpine sage double-wall stainless steel bottle beside its machined steel cylindrical filter cartridge and brushed cap on travertine',
    rating: 4.9,
    reviewCount: 128,
    compareAtPrice: 112,
    badge: 'Flagship Concept',
    isNew: true,
    inStock: true,
    leadTime: 'Preview concept spec',
    warranty: 'Lifetime vessel warranty target',
    finishes: ['sage', 'basalt', 'glacier', 'slate'],
    defaultVariantIndex: 0,
    variants: [
      { label: 'Core Vessel (1 Filter)', price: 89, weight: '440 g', dimensions: '32 oz · Ø 8.6 × 26 cm' },
      { label: 'Founder 6-Mo Bundle', price: 119, weight: '610 g', dimensions: 'Vessel + 3 filters + boot' },
      { label: 'Dual Desk + Gym Kit', price: 179, weight: '1.15 kg', dimensions: '2 vessels + 6 filters + lid' },
    ],
    specs: [
      { label: 'Vessel Spec', value: '18/8 double-wall vacuum steel' },
      { label: 'Filter Core', value: 'Drop-in stainless cage + carbon block' },
      { label: 'Target Rating', value: '24h cold / 12h hot insulated' },
      { label: 'Refill Cycle', value: 'Target every 60–90 days' },
    ],
  },
  {
    id: 'apex-pure-filter-refills',
    sku: 'MS-WIN-002',
    serialCode: 'MIA-2026-WIN002-R2',
    name: 'APEX-PURE Carbon Filter Refill Pack',
    category: 'bottles',
    categoryLabel: 'Flagship Bottles',
    shortDesc: 'Activated carbon replacement cartridges in a reusable brushed steel travel tube.',
    description:
      'Designed as a low-waste consumable replenishment line for APEX-PURE vessels. Compact stainless storage keeps spare cores dry in gym bags or carry-on luggage.',
    material: 'Activated Carbon · Steel Case',
    image: apexPureBundleImg,
    imageAlt: 'Flat-lay of basalt steel bottle, brushed stainless refill tube, three activated carbon filter cartridges, sage silicone boot, and spare lid',
    rating: 4.9,
    reviewCount: 94,
    compareAtPrice: 32,
    badge: 'Refill System',
    isNew: true,
    inStock: true,
    leadTime: 'Preview concept spec',
    warranty: 'Sealed freshness guarantee target',
    finishes: ['basalt', 'sage', 'glacier', 'sand'],
    defaultVariantIndex: 0,
    variants: [
      { label: '3-Pack (6 Mo Target)', price: 24, weight: '145 g', dimensions: 'Fits all APEX-PURE cages' },
      { label: '6-Pack (1 Yr Target)', price: 42, weight: '260 g', dimensions: 'Includes travel steel tube' },
      { label: '12-Pack (Office / Gym)', price: 76, weight: '490 g', dimensions: 'Bulk studio refill carton' },
    ],
    specs: [
      { label: 'Filtration Media', value: 'Coconut-shell activated carbon block' },
      { label: 'Storage', value: 'Reusable brushed steel travel tube' },
      { label: 'Compatibility', value: 'Universal APEX-PURE core fit' },
      { label: 'Packaging Target', value: 'Plastic-free recycled carton' },
    ],
  },
  // ── BOTTLES & TUMBLERS (7) ─────────────────────────────────
  {
    id: 'alpine-vacuum-flask',
    sku: 'MS-DRK-101',
    serialCode: 'MIA-2026-DRK101-A9',
    name: 'Alpine Vacuum Flask',
    category: 'bottles',
    categoryLabel: 'Bottles',
    shortDesc: 'Double-wall 18/8 insulated bottle with machined leakproof lid.',
    description:
      'Engineered for ridge hikes and daily carry, our flagship vacuum-sealed bottle maintains ice-cold water for 24 hours and piping hot drinks for 12 hours with zero exterior condensation.',
    material: '18/8 Stainless Steel',
    image: flaskShowcaseStudioImg,
    imageAlt: 'MIA STEEL Alpine Vacuum Flask on dark architectural slate',
    isFlaskCutout: true,
    rating: 4.9,
    reviewCount: 1418,
    badge: 'Flagship',
    inStock: true,
    leadTime: 'Ships in 24 hrs',
    warranty: 'Lifetime steel warranty',
    finishes: ['sage', 'basalt', 'glacier', 'sand', 'slate', 'ember'],
    defaultVariantIndex: 1,
    variants: [
      { label: '750 ml', price: 42, weight: '440 g', dimensions: '254 × Ø82 mm' },
      { label: '950 ml', price: 48, weight: '520 g', dimensions: '278 × Ø88 mm' },
      { label: '1.2 L', price: 54, weight: '610 g', dimensions: '302 × Ø94 mm' },
    ],
    specs: [
      { label: 'Steel Grade', value: 'Certified 18/8 (304) Food-Grade' },
      { label: 'Thermal Hold', value: '24h cold · 12h hot' },
      { label: 'Interior', value: 'Electropolished, BPA-free' },
      { label: 'Cap', value: 'Dual-threaded leakproof chug lid' },
    ],
  },
  {
    id: 'quencher-40oz-tumbler',
    sku: 'MS-DRK-102',
    serialCode: 'MIA-2026-DRK102-Q4',
    name: '40oz Quencher Handle Tumbler',
    category: 'bottles',
    categoryLabel: 'Bottles',
    shortDesc: 'Cup-holder friendly insulated tumbler with ergonomic grip and steel straw.',
    description:
      'Built for all-day hydration from studio desks to road trips. Triple-layer vacuum steel keeps iced drinks chilled up to 48 hours, with a tapered base engineered for every standard car cup holder and a comfort-grip powder-coated handle.',
    material: '18/8 Recycled Steel',
    image: quencher40Img,
    imageAlt: 'Matte alpine sage 40oz insulated stainless steel quencher tumbler with handle and straw',
    rating: 5.0,
    reviewCount: 2840,
    badge: 'Viral Hit',
    inStock: true,
    leadTime: 'Ships in 24 hrs',
    warranty: 'Lifetime steel warranty',
    finishes: ['sage', 'sand', 'basalt', 'glacier', 'slate', 'ember'],
    defaultVariantIndex: 0,
    variants: [
      { label: '40 oz · 1.18 L', price: 46, weight: '635 g', dimensions: '275 × Ø100 mm' },
      { label: '30 oz · 887 ml', price: 38, weight: '540 g', dimensions: '242 × Ø90 mm' },
      { label: 'Duo Pack (2× 40oz)', price: 84, weight: '1.27 kg', dimensions: 'Includes 2 steel straws' },
    ],
    specs: [
      { label: 'Steel Grade', value: '90% recycled 18/8 stainless' },
      { label: 'Iced Retention', value: '48h iced · 11h cold · 7h hot' },
      { label: 'Lid System', value: '3-position splash-resistant swivel' },
      { label: 'Dishwasher', value: 'Fully dishwasher safe' },
    ],
  },
  {
    id: 'travel-tumbler-30oz',
    sku: 'MS-DRK-103',
    serialCode: 'MIA-2026-DRK103-T3',
    name: '30oz Travel Straw Tumbler',
    category: 'bottles',
    categoryLabel: 'Bottles',
    shortDesc: 'Slim tapered travel tumbler built for daily commutes and flights.',
    description:
      'Designed to drop cleanly into vehicle consoles, gym machines, and backpack side sleeves. Powder-coated grip stays bone-dry outside while a flip-seal straw lid resists spills in motion.',
    material: '18/8 Stainless Steel',
    image: flaskShowcaseRiverImg,
    imageAlt: 'MIA STEEL 30oz Travel Straw Tumbler beside alpine river',
    rating: 4.9,
    reviewCount: 792,
    badge: 'Best Seller',
    inStock: true,
    leadTime: 'Ships in 24 hrs',
    warranty: 'Lifetime steel warranty',
    finishes: ['sage', 'basalt', 'glacier', 'sand', 'slate', 'ember'],
    defaultVariantIndex: 0,
    variants: [
      { label: '30 oz · 887 ml', price: 38, weight: '490 g', dimensions: '234 × Ø88 mm' },
      { label: '24 oz · 710 ml', price: 34, weight: '420 g', dimensions: '212 × Ø82 mm' },
    ],
    specs: [
      { label: 'Insulation', value: 'Double-wall copper vacuum' },
      { label: 'Cold / Hot', value: '30h iced · 9h cold · 6h hot' },
      { label: 'Base', value: 'Quiet silicone anti-slip pad' },
      { label: 'Fit', value: 'Universal cup-holder taper' },
    ],
  },
  {
    id: 'adventure-jug-64oz',
    sku: 'MS-DRK-104',
    serialCode: 'MIA-2026-DRK104-J6',
    name: '64oz Adventure Flask Jug',
    category: 'bottles',
    categoryLabel: 'Bottles',
    shortDesc: 'Heavy-duty half-gallon steel jug with hinged bail handle.',
    description:
      'Built for worksites, marathon gym sessions, and remote camp kitchens. Thick 18/8 outer armor and a wide ice-ready mouth maintain freezing cold hydration across two full days outdoors.',
    material: 'Heavy-Gauge 18/8 Steel',
    image: adventureJugImg,
    imageAlt: 'Matte basalt black 64oz insulated stainless steel adventure jug with steel handle',
    rating: 4.9,
    reviewCount: 615,
    badge: 'Expedition',
    inStock: true,
    leadTime: 'Ships in 24 hrs',
    warranty: 'Lifetime steel warranty',
    finishes: ['basalt', 'sage', 'slate', 'glacier'],
    defaultVariantIndex: 0,
    variants: [
      { label: '64 oz · 1.9 L', price: 68, weight: '920 g', dimensions: '286 × Ø128 mm' },
      { label: '128 oz · 3.8 L', price: 96, weight: '1.48 kg', dimensions: '342 × Ø156 mm' },
    ],
    specs: [
      { label: 'Cold Hold', value: '72h iced · 36h cold' },
      { label: 'Handle', value: 'Locking steel bail carry grip' },
      { label: 'Pour Spout', value: 'Dual-stage twist spout + wide mouth' },
      { label: 'Durability', value: 'Drop-tested matte armor coat' },
    ],
  },
  {
    id: 'coffee-tumbler-20oz',
    sku: 'MS-DRK-105',
    serialCode: 'MIA-2026-DRK105-C2',
    name: '20oz Barista Coffee Tumbler',
    category: 'bottles',
    categoryLabel: 'Bottles',
    shortDesc: 'Satin steel commuter mug engineered to preserve espresso aroma.',
    description:
      'Interior ceramic-grade electropolished stainless eliminates metallic aftertaste for pour-overs, flat whites, and iced matcha. One-hand flip lid locks leakproof inside laptop bags.',
    material: '18/8 Steel · Flip Seal',
    image: coffeeTumblerImg,
    imageAlt: 'Brushed satin stainless steel 20oz insulated coffee tumbler with matte black lid',
    rating: 4.9,
    reviewCount: 534,
    inStock: true,
    leadTime: 'Ships in 24 hrs',
    warranty: 'Lifetime steel warranty',
    finishes: ['glacier', 'basalt', 'sage', 'sand'],
    defaultVariantIndex: 1,
    variants: [
      { label: '16 oz · 470 ml', price: 32, weight: '295 g', dimensions: '168 × Ø78 mm' },
      { label: '20 oz · 590 ml', price: 36, weight: '340 g', dimensions: '192 × Ø82 mm' },
    ],
    specs: [
      { label: 'Retention', value: '10h hot · 20h iced' },
      { label: 'Taste Shield', value: 'Electropolished pure-flavor wall' },
      { label: 'Lid', value: '360° leakproof travel latch' },
      { label: 'Grip', value: 'Sweat-free brushed satin skin' },
    ],
  },
  {
    id: 'straw-lid-sports-bottle',
    sku: 'MS-DRK-106',
    serialCode: 'MIA-2026-DRK106-S8',
    name: 'Wide-Mouth Sports Straw Bottle',
    category: 'bottles',
    categoryLabel: 'Bottles',
    shortDesc: 'High-flow athletic straw bottle made for rapid mid-set hydration.',
    description:
      'Paired directly with our Performance Wear training drop. One-handed flip straw valve lets you hydrate quickly without breaking focus during heavy sets, cycling, or trail runs.',
    material: '18/8 Stainless Steel',
    image: flaskShowcaseTrailImg,
    imageAlt: 'MIA STEEL wide-mouth insulated sports bottle on granite boulder overlooking alpine trail',
    rating: 4.8,
    reviewCount: 410,
    inStock: true,
    leadTime: 'Ships in 24 hrs',
    warranty: 'Lifetime steel warranty',
    finishes: ['sage', 'basalt', 'glacier', 'slate', 'ember'],
    defaultVariantIndex: 0,
    variants: [
      { label: '32 oz · 950 ml', price: 40, weight: '465 g', dimensions: '260 × Ø90 mm' },
      { label: '40 oz · 1.18 L', price: 46, weight: '535 g', dimensions: '286 × Ø92 mm' },
    ],
    specs: [
      { label: 'Mouth', value: '58 mm easy-ice wide opening' },
      { label: 'Flow Rate', value: 'High-flow removable bite valve' },
      { label: 'Cold Hold', value: '28h cold · 12h hot' },
      { label: 'Loop', value: 'Reinforced flexible carry strap' },
    ],
  },
  {
    id: 'summit-hot-thermos',
    sku: 'MS-DRK-107',
    serialCode: 'MIA-2026-DRK107-H1',
    name: 'Summit Hot Thermos',
    category: 'bottles',
    categoryLabel: 'Bottles',
    shortDesc: 'Expedition high-volume thermos with twist-pour steel cup lid.',
    description:
      'Built for cold-weather climbs and long site days. Copper-lined vacuum insulation preserves boiling water temperature up to 18 hours with an insulated outer drinking cup.',
    material: 'Copper-Lined 18/8 Steel',
    image: flaskThermalHotImg,
    imageAlt: 'MIA STEEL Summit Hot Thermos in alpine sunrise light',
    rating: 4.9,
    reviewCount: 327,
    inStock: true,
    leadTime: 'Ships in 24 hrs',
    warranty: 'Lifetime steel warranty',
    finishes: ['sage', 'basalt', 'glacier', 'ember'],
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

  // ── BLANKET HOODIES & LUXURY THROWS (7) ────────────────────
  {
    id: 'cloud-sherpa-wearable-blanket',
    sku: 'MS-BLK-501',
    serialCode: 'MIA-2026-BLK501-W1',
    name: 'Oversized Sherpa Blanket Hoodie',
    category: 'hoodies',
    categoryLabel: 'Hoodies',
    shortDesc: 'Viral Australian-style wearable blanket lined in cloud ivory sherpa.',
    description:
      'Inspired by the globally celebrated oversized wearable-blanket silhouette perfected in Australia. Cut with generous drape from 460 GSM brushed fleece outside and thick cruelty-free sherpa fleece inside, with ribbed storm cuffs and a deep kangaroo pocket.',
    material: '460 GSM Fleece · Sherpa',
    image: hoodieBlanketImg,
    imageAlt: 'Oversized alpine sage wearable hooded blanket lined with ivory sherpa fleece',
    rating: 5.0,
    reviewCount: 1942,
    badge: 'Trending',
    inStock: true,
    leadTime: 'Ships in 24 hrs',
    warranty: '30-night comfort trial',
    finishes: ['sage', 'basalt', 'glacier', 'sand', 'slate', 'ember'],
    defaultVariantIndex: 0,
    variants: [
      { label: 'Adult Oversized', price: 98, weight: '1.35 kg', dimensions: '98 × 105 cm drape' },
      { label: 'Tall / Longline', price: 112, weight: '1.58 kg', dimensions: '115 × 108 cm drape' },
      { label: 'Couples Duo Pack', price: 178, weight: '2.7 kg', dimensions: '2× Adult Oversized' },
    ],
    specs: [
      { label: 'Exterior', value: 'Brushed 460 GSM anti-pill flannel' },
      { label: 'Interior', value: 'Cruelty-free plush ivory sherpa' },
      { label: 'Fit Range', value: 'One-size-fits-most (XS–4XL)' },
      { label: 'Care', value: 'Cold gentle machine wash' },
    ],
  },
  {
    id: 'reversible-fleece-hoodie',
    sku: 'MS-BLK-502',
    serialCode: 'MIA-2026-BLK502-R2',
    name: 'Reversible Fleece Blanket Hoodie',
    category: 'hoodies',
    categoryLabel: 'Hoodies',
    shortDesc: 'Two-sided luxury wearable blanket switching between charcoal matte & cream sherpa.',
    description:
      'Flip between minimalist matte basalt fleece and full plush cream sherpa depending on your mood and climate. Reinforced double-stitched seams, oversized double-layer hood, and dual-access hand-warmer pockets.',
    material: 'Dual-Face 480 GSM Fleece',
    image: reversibleHoodieImg,
    imageAlt: 'Folded oversized reversible basalt charcoal and cream sherpa fleece blanket hoodie on oak bench',
    rating: 4.9,
    reviewCount: 684,
    badge: 'Best Seller',
    inStock: true,
    leadTime: 'Ships in 24 hrs',
    warranty: '30-night comfort trial',
    finishes: ['basalt', 'sage', 'sand', 'slate', 'glacier', 'ember'],
    defaultVariantIndex: 0,
    variants: [
      { label: 'Adult Reversible', price: 108, weight: '1.46 kg', dimensions: '100 × 106 cm drape' },
      { label: 'Family 4-Pack', price: 368, weight: '5.8 kg', dimensions: 'Save $64 bundle' },
    ],
    specs: [
      { label: 'Design', value: '100% reversible inside-out wear' },
      { label: 'Warmth Rating', value: 'Sub-zero lounge certified' },
      { label: 'Cuffs', value: 'Stay-up elastic knit rib' },
      { label: 'Certification', value: 'OEKO-TEX Standard 100 safe dyes' },
    ],
  },
  {
    id: 'kids-blanket-hoodie',
    sku: 'MS-BLK-503',
    serialCode: 'MIA-2026-BLK503-K3',
    name: 'Kids Cloud Blanket Hoodie',
    category: 'hoodies',
    categoryLabel: 'Hoodies',
    shortDesc: 'Scaled-down ultra-soft sherpa blanket hoodie for ages 4–12.',
    description:
      'All the warmth and softness of our flagship adult wearable blanket, sized carefully for children with hypoallergenic dyes, zero scratchy tags, and easy tumble-dry durability built for movie nights and camping trips.',
    material: 'Hypoallergenic Sherpa Fleece',
    image: hoodieBlanketImg,
    imageAlt: 'Soft oversized wearable blanket hoodie sized for kids',
    rating: 4.9,
    reviewCount: 412,
    inStock: true,
    leadTime: 'Ships in 24 hrs',
    warranty: '30-night comfort trial',
    finishes: ['sand', 'sage', 'slate', 'ember', 'basalt', 'glacier'],
    defaultVariantIndex: 0,
    variants: [
      { label: 'Ages 4–7', price: 68, weight: '720 g', dimensions: '68 × 72 cm drape' },
      { label: 'Ages 8–12', price: 74, weight: '860 g', dimensions: '78 × 82 cm drape' },
    ],
    specs: [
      { label: 'Safety', value: 'OEKO-TEX hypoallergenic fabric' },
      { label: 'Lining', value: 'Tag-free cloud sherpa interior' },
      { label: 'Pocket', value: 'Reinforced wide snack pocket' },
      { label: 'Care', value: 'Machine washable, colorfast' },
    ],
  },
  {
    id: 'hoodie-blanket-gift-set',
    sku: 'MS-BLK-504',
    serialCode: 'MIA-2026-BLK504-G4',
    name: 'Hoodie Blanket Gift Box Set',
    category: 'hoodies',
    categoryLabel: 'Hoodies',
    shortDesc: 'Wearable blanket hoodie + matching 40oz tumbler + woven gift tote.',
    description:
      'Our most-gifted launch bundle packaged inside a rigid mineral keepsake box with embossed authenticity card. Pairs the bestselling Cloud Sherpa Blanket Hoodie with a matching matte insulated tumbler and brushed steel straw kit.',
    material: 'Sherpa Hoodie + 18/8 Steel',
    image: reversibleHoodieImg,
    imageAlt: 'MIA STEEL luxury wearable blanket hoodie gift box bundle',
    rating: 5.0,
    reviewCount: 528,
    badge: 'Gift Set',
    inStock: true,
    leadTime: 'Ships in 24 hrs',
    warranty: '30-night comfort trial',
    finishes: ['sage', 'sand', 'basalt', 'slate', 'ember', 'glacier'],
    defaultVariantIndex: 0,
    variants: [
      { label: 'Solo Gift Box', price: 134, weight: '2.1 kg', dimensions: 'Hoodie + 40oz Tumbler' },
      { label: 'Couples Luxury Box', price: 248, weight: '4.0 kg', dimensions: '2× Hoodies + 2× Tumblers' },
    ],
    specs: [
      { label: 'Includes', value: 'Hoodie, tumbler, steel straw & card' },
      { label: 'Packaging', value: 'Rigid recyclable matte gift box' },
      { label: 'Authenticity', value: 'Laser-serialized certificate inside' },
      { label: 'Savings', value: 'Save $28 vs separate pieces' },
    ],
  },
  {
    id: 'australian-merino-cashmere-throw',
    sku: 'MS-BLK-505',
    serialCode: 'MIA-2026-BLK505-M5',
    name: 'Australian Merino & Cashmere Throw',
    category: 'hoodies',
    categoryLabel: 'Hoodies & Throws',
    shortDesc: 'Heirloom herringbone weave spun from fine Australian merino and cashmere.',
    description:
      'Woven to executive hotel standards using 85% traceable 18.5-micron Australian merino wool and 15% combed cashmere. Naturally thermoregulating, odor-resistant, and finished with hand-twisted fringe edges.',
    material: '85% Merino · 15% Cashmere',
    image: merinoThrowImg,
    imageAlt: 'Glacier silver and alpine sage Australian merino wool cashmere herringbone throw blanket',
    rating: 5.0,
    reviewCount: 284,
    badge: 'Reserve',
    inStock: true,
    leadTime: 'Ships in 24 hrs',
    warranty: '5-year weave guarantee',
    finishes: ['glacier', 'sage', 'sand', 'basalt', 'slate'],
    defaultVariantIndex: 0,
    variants: [
      { label: 'Throw · 130×180 cm', price: 240, weight: '740 g', dimensions: '130 × 180 cm + fringe' },
      { label: 'Grand · 150×200 cm', price: 295, weight: '960 g', dimensions: '150 × 200 cm + fringe' },
      { label: 'Bed · 220×240 cm', price: 380, weight: '1.52 kg', dimensions: '220 × 240 cm + fringe' },
    ],
    specs: [
      { label: 'Fiber Micron', value: '18.5 µm ultra-fine Australian merino' },
      { label: 'Weight Rating', value: '320 GSM breathable four-season' },
      { label: 'Edge Finish', value: 'Hand-twisted 8 cm woven fringe' },
      { label: 'Origin', value: 'Ethically sourced traceable wool' },
    ],
  },
  {
    id: 'cooling-weighted-recovery-blanket',
    sku: 'MS-BLK-506',
    serialCode: 'MIA-2026-BLK506-W6',
    name: 'Cooling Weighted Recovery Blanket',
    category: 'hoodies',
    categoryLabel: 'Hoodies & Throws',
    shortDesc: 'Quilted bamboo-cotton shell with silent precision glass-bead chambers.',
    description:
      'Calibrated gentle pressure designed to quiet restless evenings and promote deeper recovery. Double-stitched 10 cm baffle pockets prevent shifting while breathable organic bamboo viscose keeps sleepers cool.',
    material: 'Bamboo Cotton · Micro-Beads',
    image: weightedBlanketImg,
    imageAlt: 'Deep basalt charcoal quilted cooling weighted recovery blanket draped over an oak bench',
    rating: 4.9,
    reviewCount: 319,
    badge: 'Sleep Lab',
    inStock: true,
    leadTime: 'Ships in 1–2 days',
    warranty: '30-night comfort trial',
    finishes: ['basalt', 'sage', 'glacier', 'slate'],
    defaultVariantIndex: 1,
    variants: [
      { label: '6.8 kg · Single', price: 185, weight: '6.8 kg', dimensions: '122 × 183 cm' },
      { label: '9.0 kg · Queen', price: 218, weight: '9.0 kg', dimensions: '152 × 203 cm' },
      { label: '11.3 kg · King', price: 248, weight: '11.3 kg', dimensions: '180 × 210 cm' },
    ],
    specs: [
      { label: 'Shell Material', value: '300-thread-count bamboo cotton' },
      { label: 'Fill Core', value: 'Silent hypoallergenic micro-beads' },
      { label: 'Baffle Grid', value: '10 × 10 cm reinforced box stitch' },
      { label: 'Temperature', value: 'Moisture-wicking cool touch' },
    ],
  },
  {
    id: 'all-weather-sherpa-camp-blanket',
    sku: 'MS-BLK-507',
    serialCode: 'MIA-2026-BLK507-C7',
    name: 'All-Weather Sherpa Camp Blanket',
    category: 'hoodies',
    categoryLabel: 'Hoodies & Throws',
    shortDesc: 'Water-resistant ripstop shell paired with thick cream sherpa fleece.',
    description:
      'Built to travel alongside the MIA STEEL Flask from mountain ridges to backyard fire pits. One side shrugs off damp grass, wind, and embers; the reverse wraps you in warm plush sherpa fleece.',
    material: 'DWR Ripstop · Sherpa Fleece',
    image: campBlanketImg,
    imageAlt: 'Rolled olive-sage waterproof quilted outdoor camp blanket with plush cream sherpa reverse',
    rating: 4.8,
    reviewCount: 176,
    inStock: true,
    leadTime: 'Ships in 24 hrs',
    warranty: '3-year outdoor warranty',
    finishes: ['sage', 'basalt', 'ember', 'sand'],
    defaultVariantIndex: 0,
    variants: [
      { label: 'Trail · 140×190 cm', price: 128, weight: '1.15 kg', dimensions: '140 × 190 cm open' },
      { label: 'Basecamp · 180×220 cm', price: 164, weight: '1.62 kg', dimensions: '180 × 220 cm open' },
    ],
    specs: [
      { label: 'Weather Shell', value: 'DWR water-repellent ripstop' },
      { label: 'Reverse Side', value: '380 GSM anti-pill ivory sherpa' },
      { label: 'Carry System', value: 'Anodized buckle compression straps' },
      { label: 'Pack Size', value: 'Ø18 × 36 cm rolled cylinder' },
    ],
  },

  // ── ATHLETIC APPAREL & GYM GEAR (8) ────────────────────────
  {
    id: 'seamless-compression-tee',
    sku: 'MS-FIT-601',
    serialCode: 'MIA-2026-FIT601-C1',
    name: 'Muscle Fit Compression Tee',
    category: 'apparel',
    categoryLabel: 'Apparel',
    shortDesc: 'Sculpted seamless athletic knit tee with muscle-mapped ventilation.',
    description:
      'Engineered to compete with the world’s top direct-to-consumer gym apparel. High-compression nylon-elastane seamless knit contours cleanly across chest and shoulders with zero side-seam chafing and rapid sweat wicking.',
    material: 'Seamless Nylon Knit',
    image: compressionTeeImg,
    imageAlt: 'Matte basalt charcoal seamless compression athletic training t-shirt on travertine plinth',
    rating: 4.9,
    reviewCount: 1814,
    badge: 'Best Seller',
    inStock: true,
    leadTime: 'Ships in 24 hrs',
    warranty: '1-year stitch guarantee',
    finishes: ['basalt', 'sage', 'glacier', 'slate', 'ember'],
    defaultVariantIndex: 1,
    variants: [
      { label: 'Small', price: 48, weight: '165 g', dimensions: 'Chest 92 cm' },
      { label: 'Medium', price: 48, weight: '180 g', dimensions: 'Chest 98 cm' },
      { label: 'Large', price: 48, weight: '195 g', dimensions: 'Chest 106 cm' },
      { label: 'XL', price: 48, weight: '210 g', dimensions: 'Chest 114 cm' },
    ],
    specs: [
      { label: 'Fabric Blend', value: '82% Nylon · 18% Lycra Elastane' },
      { label: 'Compression', value: 'Zone-mapped medium-high' },
      { label: 'Treatment', value: 'Quick-dry antimicrobial finish' },
      { label: 'Care', value: 'Cold gentle wash, hang dry' },
    ],
  },
  {
    id: 'high-waist-sculpt-leggings',
    sku: 'MS-FIT-602',
    serialCode: 'MIA-2026-FIT602-L2',
    name: 'Seamless Sculpt Leggings',
    category: 'apparel',
    categoryLabel: 'Apparel',
    shortDesc: 'Squat-proof ribbed seamless leggings with stay-put contoured waistband.',
    description:
      'Precision-knitted four-way stretch matte fabric built for strength training, Pilates, and travel. Double-layer high waistband stays anchored through deep squats with zero sheerness.',
    material: 'Matte Ribbed Seamless',
    image: sculptLeggingsImg,
    imageAlt: 'Alpine sage high-waisted ribbed seamless athletic training leggings folded on limestone',
    rating: 5.0,
    reviewCount: 2138,
    badge: 'Trending',
    inStock: true,
    leadTime: 'Ships in 24 hrs',
    warranty: '1-year stitch guarantee',
    finishes: ['sage', 'basalt', 'sand', 'slate', 'ember'],
    defaultVariantIndex: 1,
    variants: [
      { label: 'XS / 25"', price: 64, weight: '220 g', dimensions: 'Inseam 63.5 cm' },
      { label: 'S / 26"', price: 64, weight: '235 g', dimensions: 'Inseam 66 cm' },
      { label: 'M / 27"', price: 64, weight: '250 g', dimensions: 'Inseam 68.5 cm' },
      { label: 'L / 28"', price: 64, weight: '268 g', dimensions: 'Inseam 71 cm' },
    ],
    specs: [
      { label: 'Opacity', value: '100% squat-proof dense knit' },
      { label: 'Waistband', value: 'Double-layer sculpted high rise' },
      { label: 'Stretch', value: '360° recovery four-way knit' },
      { label: 'Feel', value: 'Matte brushed second-skin touch' },
    ],
  },
  {
    id: 'heavyweight-pump-hoodie',
    sku: 'MS-FIT-603',
    serialCode: 'MIA-2026-FIT603-P3',
    name: 'Heavyweight Training Hoodie',
    category: 'apparel',
    categoryLabel: 'Apparel',
    shortDesc: '500 GSM acid-washed cotton fleece hoodie built for warm-ups and street.',
    description:
      'A structured heavyweight essential with dropped architectural shoulders, double-lined oversized hood, kangaroo pocket, and thick ribbed cuffs that hold their silhouette session after session.',
    material: '500 GSM Loopback Cotton',
    image: pumpHoodieImg,
    imageAlt: 'Heavyweight washed basalt slate oversized cotton fleece athletic pump hoodie on oak bench',
    rating: 4.9,
    reviewCount: 947,
    badge: 'Drop 01',
    inStock: true,
    leadTime: 'Ships in 24 hrs',
    warranty: '2-year durability warranty',
    finishes: ['basalt', 'sage', 'sand', 'slate', 'glacier'],
    defaultVariantIndex: 1,
    variants: [
      { label: 'Small', price: 88, weight: '820 g', dimensions: 'Boxy oversized fit' },
      { label: 'Medium', price: 88, weight: '880 g', dimensions: 'Boxy oversized fit' },
      { label: 'Large', price: 88, weight: '940 g', dimensions: 'Boxy oversized fit' },
      { label: 'XL', price: 88, weight: '1.0 kg', dimensions: 'Boxy oversized fit' },
    ],
    specs: [
      { label: 'Weight', value: '500 GSM combed organic cotton' },
      { label: 'Hood', value: 'Double-layer self-fabric structure' },
      { label: 'Dye Finish', value: 'Enzyme mineral pigment wash' },
      { label: 'Fit', value: 'Dropped shoulder boxy athletic cut' },
    ],
  },
  {
    id: 'apex-training-shorts',
    sku: 'MS-FIT-604',
    serialCode: 'MIA-2026-FIT604-S4',
    name: 'Apex 5" Training Shorts',
    category: 'apparel',
    categoryLabel: 'Apparel',
    shortDesc: 'Featherweight 4-way stretch shorts with zip phone pocket and laser vents.',
    description:
      'Built for heavy squats, sprint intervals, and humid climates. Unrestrictive 5-inch split-hem cut crafted from matte recycled stretch woven cloth with bonded laser-cut ventilation.',
    material: '4-Way Stretch Woven',
    image: trainingShortsImg,
    imageAlt: 'Matte obsidian-sage 5-inch technical training shorts with concealed zip pockets',
    rating: 4.9,
    reviewCount: 612,
    inStock: true,
    leadTime: 'Ships in 24 hrs',
    warranty: '1-year stitch guarantee',
    finishes: ['sage', 'basalt', 'slate', 'glacier'],
    defaultVariantIndex: 1,
    variants: [
      { label: 'Small · 5"', price: 54, weight: '148 g', dimensions: 'Waist 74–78 cm' },
      { label: 'Medium · 5"', price: 54, weight: '160 g', dimensions: 'Waist 80–84 cm' },
      { label: 'Large · 5"', price: 54, weight: '172 g', dimensions: 'Waist 86–92 cm' },
      { label: 'XL · 5"', price: 54, weight: '184 g', dimensions: 'Waist 94–100 cm' },
    ],
    specs: [
      { label: 'Shell', value: '88% Recycled Poly · 12% Spandex' },
      { label: 'Storage', value: 'Dual zip pockets + bounce-free liner' },
      { label: 'Ventilation', value: 'Laser-perforated side hem panels' },
      { label: 'Waistband', value: 'Flat-knit elastic + silicone drawcord' },
    ],
  },
  {
    id: 'performance-joggers',
    sku: 'MS-FIT-605',
    serialCode: 'MIA-2026-FIT605-J5',
    name: 'Tapered Performance Joggers',
    category: 'apparel',
    categoryLabel: 'Apparel',
    shortDesc: 'Tailored technical fleece joggers with weatherproof zip pockets.',
    description:
      'Bridges heavy gym training and effortless airport travel. Articulated knee darts prevent bagging while bonded zip pockets lock phone, keys, and passport cleanly against the thigh.',
    material: 'Tech Stretch Interlock',
    image: joggersImg,
    imageAlt: 'Matte basalt black tapered technical athletic performance joggers on limestone',
    rating: 4.9,
    reviewCount: 744,
    inStock: true,
    leadTime: 'Ships in 24 hrs',
    warranty: '1-year stitch guarantee',
    finishes: ['basalt', 'sage', 'slate', 'glacier'],
    defaultVariantIndex: 1,
    variants: [
      { label: 'Small', price: 78, weight: '410 g', dimensions: 'Inseam 73 cm' },
      { label: 'Medium', price: 78, weight: '440 g', dimensions: 'Inseam 75 cm' },
      { label: 'Large', price: 78, weight: '470 g', dimensions: 'Inseam 77 cm' },
      { label: 'XL', price: 78, weight: '500 g', dimensions: 'Inseam 79 cm' },
    ],
    specs: [
      { label: 'Fabric', value: '320 GSM breathable double-knit' },
      { label: 'Pockets', value: 'Water-resistant matte sealed zips' },
      { label: 'Ankle', value: 'Tapered soft ribbed cuff' },
      { label: 'Stretch', value: '4-way articulated knee motion' },
    ],
  },
  {
    id: 'sculpt-sports-bra',
    sku: 'MS-FIT-606',
    serialCode: 'MIA-2026-FIT606-B6',
    name: 'Seamless Sculpt Sports Bra',
    category: 'apparel',
    categoryLabel: 'Apparel',
    shortDesc: 'Medium-high support ribbed racerback sports bra in matte knit.',
    description:
      'Matches our Seamless Sculpt Leggings colorway for colorway. Wide compressive underband eliminates ride-up during box jumps and HIIT while seamless racerback straps allow full shoulder range.',
    material: 'Ribbed Seamless Knit',
    image: sportsBraImg,
    imageAlt: 'Alpine sage ribbed seamless athletic sports bra flat-laid on pale stone',
    rating: 4.9,
    reviewCount: 836,
    inStock: true,
    leadTime: 'Ships in 24 hrs',
    warranty: '1-year stitch guarantee',
    finishes: ['sage', 'basalt', 'sand', 'ember', 'slate'],
    defaultVariantIndex: 1,
    variants: [
      { label: 'XS', price: 42, weight: '108 g', dimensions: 'Support: Medium–High' },
      { label: 'S', price: 42, weight: '116 g', dimensions: 'Support: Medium–High' },
      { label: 'M', price: 42, weight: '124 g', dimensions: 'Support: Medium–High' },
      { label: 'L', price: 42, weight: '132 g', dimensions: 'Support: Medium–High' },
    ],
    specs: [
      { label: 'Pads', value: 'Removable breathable molded cups' },
      { label: 'Band', value: 'No-roll ribbed support hem' },
      { label: 'Back', value: 'Ergonomic ventilated racerback' },
      { label: 'Wicking', value: 'Hydro-wicking fast-dry yarns' },
    ],
  },
  {
    id: 'gym-duffle-bag',
    sku: 'MS-FIT-607',
    serialCode: 'MIA-2026-FIT607-D7',
    name: 'Cordura Steel-Hardware Gym Duffle',
    category: 'apparel',
    categoryLabel: 'Apparel & Gear',
    shortDesc: 'Weatherproof 40L training duffle with ventilated shoe tunnel and steel clasps.',
    description:
      'Built like architectural luggage for serious lifters and weekend trips. Ballistic matte Cordura shell resists rain and locker-room scuffs, fitted with custom brushed 304 steel buckles and a separate shoe chamber.',
    material: 'Ballistic Cordura · 304 Steel',
    image: gymDuffleImg,
    imageAlt: 'Matte basalt black Cordura gym duffle bag with brushed steel hardware and sage strap',
    rating: 5.0,
    reviewCount: 419,
    badge: 'Pro Gear',
    inStock: true,
    leadTime: 'Ships in 24 hrs',
    warranty: '5-year bag warranty',
    finishes: ['basalt', 'sage', 'slate', 'glacier'],
    defaultVariantIndex: 0,
    variants: [
      { label: '35 L · Daily Gym', price: 118, weight: '1.15 kg', dimensions: '50 × 26 × 26 cm' },
      { label: '48 L · Weekender', price: 144, weight: '1.38 kg', dimensions: '58 × 30 × 28 cm' },
    ],
    specs: [
      { label: 'Hardware', value: 'CNC brushed stainless G-hooks' },
      { label: 'Compartments', value: 'Ventilated shoe pocket + laptop sleeve' },
      { label: 'Shell', value: 'Waterproof 1000D matte Cordura' },
      { label: 'Base', value: 'Reinforced wipe-clean rubber floor' },
    ],
  },
  {
    id: 'steel-lever-lifting-belt',
    sku: 'MS-FIT-608',
    serialCode: 'MIA-2026-FIT608-L8',
    name: 'CNC Steel Lever Lifting Belt',
    category: 'apparel',
    categoryLabel: 'Apparel & Gear',
    shortDesc: '10 mm full-grain leather belt with solid 304 stainless steel quick lever.',
    description:
      'Maximum intra-abdominal support for squats and deadlifts. Precision-milled brushed stainless steel lever snaps locked in one second and releases effortlessly between sets, backed by a lifetime buckle warranty.',
    material: '10 mm Leather · 304 Steel Lever',
    image: liftingBeltImg,
    imageAlt: 'Matte charcoal leather weightlifting lever belt with brushed stainless steel lever buckle',
    rating: 5.0,
    reviewCount: 386,
    inStock: true,
    leadTime: 'Ships in 1–2 days',
    warranty: 'Lifetime steel buckle warranty',
    finishes: ['basalt', 'sage', 'glacier', 'sand'],
    defaultVariantIndex: 1,
    variants: [
      { label: 'Small · 65–80 cm', price: 128, weight: '1.12 kg', dimensions: '10 mm × 10 cm width' },
      { label: 'Medium · 78–94 cm', price: 128, weight: '1.20 kg', dimensions: '10 mm × 10 cm width' },
      { label: 'Large · 92–108 cm', price: 128, weight: '1.28 kg', dimensions: '10 mm × 10 cm width' },
      { label: 'XL · 106–122 cm', price: 128, weight: '1.36 kg', dimensions: '10 mm × 10 cm width' },
    ],
    specs: [
      { label: 'Buckle', value: 'Solid CNC-machined 304 stainless' },
      { label: 'Thickness', value: '10 mm IPF-spec full-grain leather' },
      { label: 'Stitching', value: 'Quad-row bonded nylon lockstitch' },
      { label: 'Finish', value: 'Matte charcoal suede interior grip' },
    ],
  },
  {
    id: 'seamless-zip-jacket',
    sku: 'MS-FIT-609',
    serialCode: 'MIA-2026-FIT609-Z9',
    name: 'Seamless Contour Zip Jacket',
    category: 'apparel',
    categoryLabel: 'Apparel',
    shortDesc: 'Sculpted cropped full-zip training jacket with thumbholes and brushed steel pull.',
    description:
      'Engineered as a sleek studio-to-street warmup layer. High-density ribbed compression panels frame the waist and shoulders while a two-way matte stainless zipper locks cleanly during sprints or stretching.',
    material: 'Ribbed Contour Knit',
    image: zipJacketImg,
    imageAlt: 'Matte basalt charcoal cropped full-zip seamless athletic training jacket on warm limestone',
    rating: 4.9,
    reviewCount: 628,
    compareAtPrice: 98,
    badge: 'New Drop',
    isNew: true,
    inStock: true,
    leadTime: 'Ships in 24 hrs',
    warranty: '1-year stitch guarantee',
    finishes: ['basalt', 'sage', 'slate', 'sand'],
    defaultVariantIndex: 1,
    variants: [
      { label: 'XS', price: 82, weight: '260 g', dimensions: 'Slim cropped fit' },
      { label: 'S', price: 82, weight: '280 g', dimensions: 'Slim cropped fit' },
      { label: 'M', price: 82, weight: '300 g', dimensions: 'Slim cropped fit' },
      { label: 'L', price: 82, weight: '320 g', dimensions: 'Slim cropped fit' },
      { label: 'XL', price: 82, weight: '340 g', dimensions: 'Slim cropped fit' },
    ],
    specs: [
      { label: 'Fabric Blend', value: '78% Polyamide · 22% Elastane' },
      { label: 'Hardware', value: 'Brushed matte steel zip pull' },
      { label: 'Details', value: 'Integrated cuff thumbholes + high collar' },
      { label: 'Fit', value: 'Sculpted second-skin cropped cut' },
    ],
  },
  {
    id: 'ribbed-muscle-tank',
    sku: 'MS-FIT-610',
    serialCode: 'MIA-2026-FIT610-T0',
    name: 'Ribbed Performance Muscle Tank',
    category: 'apparel',
    categoryLabel: 'Apparel',
    shortDesc: 'Drop-armhole breathable ribbed lifting tank built for full shoulder mobility.',
    description:
      'A classic lifting-floor silhouette refined with heavy-gauge 220 GSM alpine ribbed cotton-elastane knit. Deep contoured armholes keep movement unrestricted through overhead presses and pull days.',
    material: '220 GSM Ribbed Knit',
    image: muscleTankImg,
    imageAlt: 'Alpine sage green ribbed athletic muscle tank top folded on a pale travertine plinth',
    rating: 4.8,
    reviewCount: 492,
    compareAtPrice: 44,
    isNew: true,
    inStock: true,
    leadTime: 'Ships in 24 hrs',
    warranty: '1-year stitch guarantee',
    finishes: ['sage', 'basalt', 'glacier', 'slate', 'ember'],
    defaultVariantIndex: 2,
    variants: [
      { label: 'XS', price: 36, weight: '132 g', dimensions: 'Athletic taper' },
      { label: 'S', price: 36, weight: '142 g', dimensions: 'Athletic taper' },
      { label: 'M', price: 36, weight: '154 g', dimensions: 'Athletic taper' },
      { label: 'L', price: 36, weight: '166 g', dimensions: 'Athletic taper' },
      { label: 'XL', price: 36, weight: '178 g', dimensions: 'Athletic taper' },
    ],
    specs: [
      { label: 'Fabric', value: '95% Combed Cotton · 5% Elastane' },
      { label: 'Structure', value: 'Vertical 1x1 stretch rib weave' },
      { label: 'Breathability', value: 'Low-cut sweat-dispersing armholes' },
      { label: 'Care', value: 'Cold machine wash, holds shape' },
    ],
  },
  {
    id: 'flared-studio-leggings',
    sku: 'MS-FIT-611',
    serialCode: 'MIA-2026-FIT611-F1',
    name: 'Sculpt Flared Studio Leggings',
    category: 'apparel',
    categoryLabel: 'Apparel',
    shortDesc: 'Squat-proof high-waist flared leggings with smoothing cross-free waistband.',
    description:
      'Designed to pair with our Seamless Sculpt Sports Bra and Contour Zip Jacket. Soft brushed interior stretches freely across Pilates, strength sessions, and long-haul flights with zero front-seam digging.',
    material: 'Brushed Seamless Matte',
    image: flaredLeggingsImg,
    imageAlt: 'Storm slate grey high-waisted flared seamless studio leggings folded on limestone',
    rating: 4.9,
    reviewCount: 704,
    compareAtPrice: 82,
    badge: 'Trending',
    isNew: true,
    inStock: true,
    leadTime: 'Ships in 24 hrs',
    warranty: '1-year stitch guarantee',
    finishes: ['slate', 'basalt', 'sage', 'sand'],
    defaultVariantIndex: 1,
    variants: [
      { label: 'XS / Regular', price: 68, weight: '255 g', dimensions: 'Inseam 78 cm' },
      { label: 'S / Regular', price: 68, weight: '270 g', dimensions: 'Inseam 80 cm' },
      { label: 'M / Regular', price: 68, weight: '286 g', dimensions: 'Inseam 82 cm' },
      { label: 'L / Regular', price: 68, weight: '302 g', dimensions: 'Inseam 84 cm' },
      { label: 'XL / Tall', price: 68, weight: '320 g', dimensions: 'Inseam 87 cm' },
    ],
    specs: [
      { label: 'Opacity', value: 'Zero-sheer matte brushed finish' },
      { label: 'Front Seam', value: 'Smooth flat-knit no-front-seam rise' },
      { label: 'Silhouette', value: 'Fitted thigh to balanced boot flare' },
      { label: 'Stretch', value: 'High-recovery 4-way knit' },
    ],
  },
  {
    id: 'steel-lifting-straps-kit',
    sku: 'MS-FIT-612',
    serialCode: 'MIA-2026-FIT612-G2',
    name: 'Steel-D Lifting Straps & Wraps',
    category: 'apparel',
    categoryLabel: 'Apparel & Gear',
    shortDesc: 'Matched heavy-duty woven wrist wraps and cotton straps with 304 steel D-rings.',
    description:
      'Built to pair directly with the CNC Steel Lever Lifting Belt. Dense herringbone cotton webbing relieves grip fatigue on heavy pulls while solid brushed stainless D-rings resist bending under load.',
    material: 'Cotton Webbing · 304 Steel',
    image: liftingStrapsImg,
    imageAlt: 'Matte black woven gym wrist wraps and lifting straps with brushed stainless steel D-rings on travertine',
    rating: 4.9,
    reviewCount: 318,
    compareAtPrice: 48,
    isNew: true,
    inStock: true,
    leadTime: 'Ships in 24 hrs',
    warranty: 'Lifetime steel D-ring warranty',
    finishes: ['basalt', 'sage', 'glacier', 'sand'],
    defaultVariantIndex: 0,
    variants: [
      { label: 'Standard Pair', price: 38, weight: '215 g', dimensions: '58 cm strap · 45 cm wrap' },
      { label: 'Pro Long Kit', price: 44, weight: '245 g', dimensions: '64 cm strap · 55 cm wrap' },
    ],
    specs: [
      { label: 'Hardware', value: 'Welded solid 304 stainless D-rings' },
      { label: 'Webbing', value: 'Heavy-gauge triple-stitched cotton' },
      { label: 'Grip Aid', value: 'Neoprene cushioned wrist padding' },
      { label: 'Includes', value: '2× wrist wraps + 2× lifting straps' },
    ],
  },

  // ── KITCHEN & UTENSILS (4) ─────────────────────────────────
  {
    id: 'tri-ply-saucepan',
    sku: 'MS-UTN-201',
    serialCode: 'MIA-2026-UTN201-P1',
    name: 'Tri-Ply Steel Saucepan',
    category: 'kitchen',
    categoryLabel: 'Kitchen',
    shortDesc: 'Bonded 3-layer stainless saucepan with riveted stay-cool handle.',
    description:
      'Heavy-gauge 18/8 stainless steel wrapped around a responsive aluminum core for fast, even heating across induction, gas, and ceramic stovetops. Oven-safe to 260°C.',
    material: 'Tri-Ply Bonded 18/8 Steel',
    image: saucepanImg,
    imageAlt: 'Damascus knife product image used as a demo placeholder for this cookware item',
    rating: 4.9,
    reviewCount: 264,
    badge: 'Best Seller',
    inStock: true,
    leadTime: 'Ships in 1–2 days',
    warranty: '10-year cookware warranty',
    finishes: ['glacier', 'basalt', 'sage', 'sand'],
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
    serialCode: 'MIA-2026-UTN202-C2',
    name: 'Chef 3-Piece Cookware Set',
    category: 'kitchen',
    categoryLabel: 'Kitchen',
    shortDesc: 'Essential skillet, lidded stockpot, and etched mixing bowl trio.',
    description:
      'A disciplined stainless kitchen foundation crafted from thick brushed 18/8 steel. Flared rims, heavy rivets, and laser-etched interior volume marks built for decades of daily cooking.',
    material: 'Heavy-Gauge 18/8 Steel',
    image: cookwareSetImg,
    imageAlt: 'Damascus knife product image used as a demo placeholder for this cookware set',
    rating: 4.9,
    reviewCount: 193,
    badge: 'Value Set',
    inStock: true,
    leadTime: 'Ships in 2–3 days',
    warranty: '10-year cookware warranty',
    finishes: ['glacier', 'sage', 'basalt', 'sand'],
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
    serialCode: 'MIA-2026-UTN203-T3',
    name: 'Insulated Tiffin Carrier',
    category: 'kitchen',
    categoryLabel: 'Kitchen',
    shortDesc: 'Two-tier vacuum steel food carrier with leak-seal clasps.',
    description:
      'Keep meals hot or crisp for up to 6 hours without plastic containers. Brushed stainless cylinders lock tight with precision tension latches and an alpine sage woven carry strap.',
    material: '18/8 Stainless Steel',
    image: tiffinImg,
    imageAlt: 'Brushed stainless steel coffee tumbler shown as a demo placeholder for this food carrier',
    rating: 4.8,
    reviewCount: 241,
    inStock: true,
    leadTime: 'Ships in 24 hrs',
    warranty: '10-year steel warranty',
    finishes: ['sage', 'glacier', 'basalt', 'sand'],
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
    serialCode: 'MIA-2026-UTN204-F4',
    name: 'Forged 7-Piece Utensil Set',
    category: 'kitchen',
    categoryLabel: 'Kitchen',
    shortDesc: 'Full-tang ladle, spatula, tongs, whisk, server, spoon, and fork.',
    description:
      'Balanced, single-piece forged 18/8 steel kitchen tools with satin-brushed ergonomic handles that resist bending, warping, and rust in commercial or home kitchens.',
    material: 'Forged 18/8 Steel',
    image: utensilSetImg,
    imageAlt: 'Damascus knife product image used as a demo placeholder for this utensil set',
    rating: 4.9,
    reviewCount: 315,
    inStock: true,
    leadTime: 'Ships in 24 hrs',
    warranty: '10-year steel warranty',
    finishes: ['glacier', 'basalt', 'sage', 'sand'],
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

  // ── ELECTRIC APPLIANCES & RECOVERY (5) ─────────────────────
  {
    id: 'gooseneck-electric-kettle',
    sku: 'MS-ELC-301',
    serialCode: 'MIA-2026-ELC301-K1',
    name: 'Gooseneck Electric Kettle',
    category: 'appliances',
    categoryLabel: 'Appliances',
    shortDesc: 'Precision-pour stainless kettle with ±1°C variable warming base.',
    description:
      'Designed for balanced pour-over coffee and loose-leaf tea. A 1200W concealed heating element brings water to target temperature quickly, while the counterbalanced handle delivers laminar flow.',
    material: '304 Steel · Matte Base',
    image: kettleImg,
    imageAlt: 'Stainless steel espresso machine product image used as a demo placeholder for this kettle',
    rating: 4.9,
    reviewCount: 489,
    badge: 'New Release',
    inStock: true,
    leadTime: 'Ships in 1–2 days',
    warranty: '2-year electric warranty',
    finishes: ['glacier', 'basalt', 'sage', 'sand'],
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
    serialCode: 'MIA-2026-ELC302-T2',
    name: 'Brushed 2-Slice Toaster',
    category: 'appliances',
    categoryLabel: 'Appliances',
    shortDesc: 'Architectural stainless toaster with 6-stage dial and sage lever.',
    description:
      'Heavy brushed 18/8 housing engineered to eliminate flex and uneven heating. Extra-wide self-centering slots handle thick sourdough loaves, with dedicated defrost and reheat modes.',
    material: 'Brushed 18/8 Steel',
    image: toasterImg,
    imageAlt: 'Stainless steel air fryer product image used as a demo placeholder for this toaster',
    rating: 4.8,
    reviewCount: 252,
    inStock: true,
    leadTime: 'Ships in 1–2 days',
    warranty: '2-year electric warranty',
    finishes: ['sage', 'glacier', 'basalt', 'sand'],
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
    serialCode: 'MIA-2026-ELC303-B3',
    name: 'Pro Countertop Blender',
    category: 'appliances',
    categoryLabel: 'Appliances',
    shortDesc: 'High-torque stainless motor base with thick borosilicate jar.',
    description:
      'Crushes ice, nuts, and whole produce with a 1400W brushless motor housed in a damped brushed steel chassis. Features hardened Japanese steel 6-wing blades and stepless rotary control.',
    material: '304 Steel · Borosilicate Glass',
    image: blenderImg,
    imageAlt: 'Stainless steel air fryer product image used as a demo placeholder for this blender',
    rating: 4.9,
    reviewCount: 218,
    inStock: true,
    leadTime: 'Ships in 2–3 days',
    warranty: '2-year electric warranty',
    finishes: ['basalt', 'glacier', 'sage', 'sand'],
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
    serialCode: 'MIA-2026-ELC304-G4',
    name: 'Electric Burr Grinder',
    category: 'appliances',
    categoryLabel: 'Appliances',
    shortDesc: '40-step stainless conical burr grinder for espresso to cold brew.',
    description:
      'Low-retention vertical chute and CNC-machined 40 mm stainless burrs ensure uniform particle sizing with minimal static. Knurled aluminum dial locks cleanly across 40 precision settings.',
    material: 'Brushed Steel · Anodized Dial',
    image: grinderImg,
    imageAlt: 'Stainless steel espresso machine product image used as a demo placeholder for this grinder',
    rating: 4.9,
    reviewCount: 304,
    inStock: true,
    leadTime: 'Ships in 1–2 days',
    warranty: '2-year electric warranty',
    finishes: ['basalt', 'glacier', 'sage', 'sand'],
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
  {
    id: 'steel-percussion-massager',
    sku: 'MS-ELC-305',
    serialCode: 'MIA-2026-ELC305-M5',
    name: 'Steel Percussion Massager Pro',
    category: 'appliances',
    categoryLabel: 'Appliances',
    shortDesc: 'Brushed steel deep-tissue recovery gun with 14 mm amplitude.',
    description:
      'Industrial-grade athlete recovery forged in brushed stainless steel and damped matte basalt rubber. Delivers whisper-quiet high-torque percussion therapy up to 3,200 PPM.',
    material: '304 Steel · Brushless Motor',
    image: massagerImg,
    imageAlt: 'Brushed stainless steel deep-tissue percussion massage gun with matte silicone attachments',
    rating: 4.9,
    reviewCount: 464,
    badge: 'Recovery',
    inStock: true,
    leadTime: 'Ships in 24 hrs',
    warranty: '2-year electric warranty',
    finishes: ['glacier', 'basalt', 'sage', 'sand'],
    defaultVariantIndex: 0,
    variants: [
      { label: 'Pro · 14 mm', price: 249, power: '65 W · 4h USB-C battery', dimensions: '245 × 178 × 68 mm' },
      { label: 'Studio Kit (+5 Heads)', price: 299, power: '75 W · Charging Dock', dimensions: 'Includes hard carry case' },
    ],
    specs: [
      { label: 'Stroke Depth', value: '14 mm deep myofascial amplitude' },
      { label: 'Speed Levels', value: '5 calibrated (1,800–3,200 PPM)' },
      { label: 'Acoustic Output', value: '< 48 dB whisper brushless drive' },
      { label: 'Battery', value: '240 min runtime · USB-C fast charge' },
    ],
  },

  // ── MODERN STEEL DESIGN DOORS (4) ──────────────────────────
  {
    id: 'fluted-pivot-entry-door',
    sku: 'MS-DOR-401',
    serialCode: 'MIA-2026-DOR401-P1',
    name: 'Fluted Pivot Entry Door',
    category: 'doors',
    categoryLabel: 'Doors',
    shortDesc: 'Architectural ribbed 304 steel & matte basalt pivot entrance door.',
    description:
      'Statement residential entrance engineered with vertical brushed stainless fluting, thermally broken steel core, concealed hydraulic pivot hinge, and multi-point deadbolt security.',
    material: '304 Marine-Grade Steel',
    image: pivotDoorImg,
    imageAlt: 'Smart safe product image used as a demo placeholder for this architectural steel door',
    rating: 5.0,
    reviewCount: 68,
    badge: 'Architectural',
    inStock: true,
    leadTime: 'Made to order · 10–14 days',
    warranty: '15-year structural warranty',
    finishes: ['basalt', 'glacier', 'sage', 'slate'],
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
    serialCode: 'MIA-2026-DOR402-G2',
    name: 'Fluted Glass Sliding Steel Door',
    category: 'doors',
    categoryLabel: 'Doors',
    shortDesc: 'Slim-profile stainless frame door with vertical reeded privacy glass.',
    description:
      'Brings calm daylight between offices, kitchens, and hallways while preserving visual privacy. Welded slimline 304 steel stile with tempered laminated fluted architectural glass.',
    material: 'Brushed Steel · Fluted Glass',
    image: glassDoorImg,
    imageAlt: 'Smart safe product image used as a demo placeholder for this steel-framed glass door',
    rating: 4.9,
    reviewCount: 94,
    inStock: true,
    leadTime: 'Ships in 7–10 days',
    warranty: '10-year frame warranty',
    finishes: ['glacier', 'basalt', 'slate', 'sage'],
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
    serialCode: 'MIA-2026-DOR403-D3',
    name: 'Double Security Entry Door',
    category: 'doors',
    categoryLabel: 'Doors',
    shortDesc: 'Double-leaf brushed steel facade door with sage anodized inlay.',
    description:
      'Heavy-duty architectural double entrance combining laser-true geometric panel geometry, alpine sage anodized trim lines, reinforced internal steel ribs, and recessed pull bars.',
    material: '316 Exterior Stainless Steel',
    image: doubleDoorImg,
    imageAlt: 'Smart safe product image used as a demo placeholder for this double entry door',
    rating: 5.0,
    reviewCount: 49,
    badge: 'Flagship Door',
    inStock: true,
    leadTime: 'Made to order · 14–18 days',
    warranty: '15-year structural warranty',
    finishes: ['sage', 'glacier', 'basalt', 'sand'],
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
    serialCode: 'MIA-2026-DOR404-G4',
    name: 'Slatted Courtyard Steel Gate',
    category: 'doors',
    categoryLabel: 'Doors',
    shortDesc: 'Horizontal powder-coated alpine sage slats with brushed steel ribs.',
    description:
      'Architectural outdoor gate designed for villa courtyards and side entries. Hot-dip galvanized stainless frame finished in UV-stable matte powder coat with heavy-duty stainless hinges.',
    material: '304 Steel · UV Powder Coat',
    image: gatePanelImg,
    imageAlt: 'Smart safe product image used as a demo placeholder for this steel gate',
    rating: 4.9,
    reviewCount: 77,
    inStock: true,
    leadTime: 'Made to order · 10–14 days',
    warranty: '15-year exterior warranty',
    finishes: ['sage', 'basalt', 'glacier', 'ember'],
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

  // ── LUXURY STEEL, TRAVEL & ACCESSORIES (6) ─────────────────
  {
    id: 'steel-chronograph-watch',
    sku: 'MS-ACC-701',
    serialCode: 'MIA-2026-ACC701-W1',
    name: '316L Steel Chronograph Watch',
    category: 'accessories',
    categoryLabel: 'Accessories',
    shortDesc: 'Integrated brushed steel bracelet watch with matte sage dial and sapphire crystal.',
    description:
      'Machined from solid surgical-grade 316L stainless steel with chamfered bezel edges, scratch-proof AR sapphire glass, and a Japanese meca-quartz chronograph movement rated to 100 m water resistance.',
    material: '316L Steel · Sapphire Glass',
    image: steelWatchImg,
    imageAlt: 'Brushed 316L stainless steel chronograph wristwatch with matte alpine sage dial',
    rating: 5.0,
    reviewCount: 418,
    badge: 'Limited',
    inStock: true,
    leadTime: 'Ships in 24 hrs',
    warranty: '5-year movement warranty',
    finishes: ['sage', 'basalt', 'glacier', 'slate'],
    defaultVariantIndex: 0,
    variants: [
      { label: '40 mm · Integrated', price: 340, weight: '138 g', dimensions: 'Ø40 × 10.2 mm case' },
      { label: '38 mm · Midsize', price: 320, weight: '124 g', dimensions: 'Ø38 × 9.8 mm case' },
    ],
    specs: [
      { label: 'Case & Link', value: 'Solid brushed 316L stainless' },
      { label: 'Crystal', value: 'Flat anti-reflective sapphire' },
      { label: 'Movement', value: 'Japanese sweep meca-quartz' },
      { label: 'Water Rating', value: '10 ATM / 100 meters' },
    ],
  },
  {
    id: 'steel-polarized-sunglasses',
    sku: 'MS-ACC-702',
    serialCode: 'MIA-2026-ACC702-S2',
    name: 'Titanium-Steel Polarized Sunglasses',
    category: 'accessories',
    categoryLabel: 'Accessories',
    shortDesc: 'Ultra-light brushed steel navigator frames with UV400 polarized lenses.',
    description:
      'Precision-bent beta-titanium temples paired with a minimalist brushed stainless bridge for zero-pressure all-day wear. Optical-grade polarized nylon lenses cut glare cleanly on alpine snow and water.',
    material: 'Brushed Steel · Polarized UV400',
    image: steelSunglassesImg,
    imageAlt: 'Slim brushed stainless steel and titanium sunglasses on travertine stone',
    rating: 4.9,
    reviewCount: 294,
    inStock: true,
    leadTime: 'Ships in 24 hrs',
    warranty: '2-year frame warranty',
    finishes: ['glacier', 'basalt', 'slate', 'sage'],
    defaultVariantIndex: 0,
    variants: [
      { label: 'Standard · 54 mm', price: 148, weight: '19 g', dimensions: '54–18–145 mm' },
      { label: 'Wide · 57 mm', price: 158, weight: '21 g', dimensions: '57–19–148 mm' },
    ],
    specs: [
      { label: 'Lenses', value: 'Category 3 polarized UV400' },
      { label: 'Frame', value: 'Hypoallergenic brushed steel' },
      { label: 'Hinges', value: 'Screwless tension flex hinges' },
      { label: 'Includes', value: 'Hard felt case + microfiber cloth' },
    ],
  },
  {
    id: 'steel-cuff-signet-set',
    sku: 'MS-ACC-703',
    serialCode: 'MIA-2026-ACC703-J3',
    name: '316L Steel Cuff & Signet Set',
    category: 'accessories',
    categoryLabel: 'Accessories',
    shortDesc: 'Tarnish-proof surgical steel cuff bracelet and brushed flat signet ring.',
    description:
      'Swim, lift, and shower without removing your daily metal. Forged from nickel-safe 316L surgical stainless steel with a satin hand-brushed chamfer that never turns green or loses its tone.',
    material: 'Surgical 316L Steel',
    image: steelJewelryImg,
    imageAlt: 'Minimalist brushed 316L surgical stainless steel open cuff bracelet and signet ring',
    rating: 4.9,
    reviewCount: 362,
    inStock: true,
    leadTime: 'Ships in 24 hrs',
    warranty: 'Lifetime finish warranty',
    finishes: ['glacier', 'basalt', 'sand', 'sage'],
    defaultVariantIndex: 0,
    variants: [
      { label: 'Cuff + Signet Set', price: 94, weight: '42 g', dimensions: 'Ring US 9 · Adjustable cuff' },
      { label: 'Cuff Only', price: 62, weight: '28 g', dimensions: '6 mm architectural width' },
      { label: 'Signet Ring Only', price: 46, weight: '14 g', dimensions: 'Brushed 11 mm face' },
    ],
    specs: [
      { label: 'Metal', value: 'Waterproof surgical 316L steel' },
      { label: 'Allergy Safety', value: 'Hypoallergenic, zero tarnish' },
      { label: 'Finish', value: 'Hand-brushed linear satin' },
      { label: 'Packaging', value: 'Velvet-lined travel pouch' },
    ],
  },
  {
    id: 'brushed-aluminum-cabin-case',
    sku: 'MS-TRV-704',
    serialCode: 'MIA-2026-TRV704-C4',
    name: 'Brushed Aluminum Carry-On',
    category: 'accessories',
    categoryLabel: 'Accessories & Travel',
    shortDesc: 'Grooved aerospace-grade anodized aluminum spinner cabin suitcase.',
    description:
      'Engineered for global founders and frequent flyers who value permanent materials over polycarbonate plastic. Riveted aircraft-grade aluminum shell, dual TSA metal latches, and silent Japanese 360° wheels.',
    material: 'Anodized Aluminum Alloy',
    image: cabinLuggageImg,
    imageAlt: 'Grooved brushed silver anodized aluminum carry-on cabin suitcase on concrete floor',
    rating: 5.0,
    reviewCount: 327,
    badge: 'Iconic',
    inStock: true,
    leadTime: 'Ships in 1–2 days',
    warranty: 'Lifetime shell warranty',
    finishes: ['glacier', 'basalt', 'slate', 'sage'],
    defaultVariantIndex: 0,
    variants: [
      { label: 'Carry-On · 36 L', price: 690, weight: '4.1 kg', dimensions: '55 × 40 × 23 cm' },
      { label: 'Carry-On Plus · 42 L', price: 760, weight: '4.4 kg', dimensions: '57 × 43 × 24 cm' },
      { label: 'Check-In · 70 L', price: 940, weight: '5.6 kg', dimensions: '71 × 47 × 26 cm' },
    ],
    specs: [
      { label: 'Shell', value: 'Grooved 6061 anodized aluminum' },
      { label: 'Security', value: 'Dual TSA recessed metal latches' },
      { label: 'Wheels', value: 'Whisper-quiet 360° dual spinners' },
      { label: 'Handle', value: '4-stage telescopic matte alloy' },
    ],
  },
  {
    id: 'bottle-accessories-kit',
    sku: 'MS-ACC-705',
    serialCode: 'MIA-2026-ACC705-K5',
    name: 'Silicone Boot, Lid & Care Kit',
    category: 'accessories',
    categoryLabel: 'Accessories',
    shortDesc: 'Protective boot, spare leakproof lid, straw brush, and woven sleeve.',
    description:
      'Keep your MIA STEEL vessels pristine for decades. Includes a shock-absorbing matte silicone base boot, spare threaded chug cap, 304 steel straw cleaning brush, and quick-clip woven carry sleeve.',
    material: 'Food-Grade Silicone · Steel',
    image: accessoriesKitImg,
    imageAlt: 'Bottle accessory kit with sage silicone boot, spare lid, cleaning brush, and woven carry sleeve',
    rating: 4.9,
    reviewCount: 540,
    inStock: true,
    leadTime: 'Ships in 24 hrs',
    warranty: '2-year accessory warranty',
    finishes: ['sage', 'basalt', 'sand', 'slate', 'ember'],
    defaultVariantIndex: 0,
    variants: [
      { label: 'Complete 4-Piece Kit', price: 29, weight: '165 g', dimensions: 'Fits 750 ml–1.2 L flasks' },
      { label: 'Silicone Boot Only', price: 12, weight: '48 g', dimensions: 'Universal Ø82–90 mm' },
      { label: 'Spare Chug Lid Only', price: 14, weight: '62 g', dimensions: 'Wide-mouth threaded seal' },
    ],
    specs: [
      { label: 'Boot', value: 'Anti-dent BPA-free matte silicone' },
      { label: 'Lid', value: 'Leakproof dual-thread gasket' },
      { label: 'Brush', value: 'Stainless twisted wire + nylon' },
      { label: 'Sleeve', value: 'Woven water-repellent carry pouch' },
    ],
  },
  {
    id: 'digital-gift-card',
    sku: 'MS-ACC-706',
    serialCode: 'MIA-2026-ACC706-G6',
    name: 'Official Digital Gift Card',
    category: 'accessories',
    categoryLabel: 'Accessories',
    shortDesc: 'Instant SHA-256 serialized e-gift voucher redeemable sitewide.',
    description:
      'Let them pick their exact colorway, bottle size, hoodie blanket, or activewear kit. Delivered electronically with an authenticated redemption code and zero expiration date.',
    material: 'Instant Digital Delivery',
    image: merinoThrowImg,
    imageAlt: 'MIA STEEL digital gift card presentation over merino textile',
    rating: 5.0,
    reviewCount: 615,
    badge: 'Instant',
    inStock: true,
    leadTime: 'Delivered in seconds',
    warranty: 'Never expires',
    finishes: ['sage', 'basalt', 'glacier', 'sand'],
    defaultVariantIndex: 1,
    variants: [
      { label: '$50 Value', price: 50 },
      { label: '$100 Value', price: 100 },
      { label: '$250 Value', price: 250 },
      { label: '$500 Value', price: 500 },
    ],
    specs: [
      { label: 'Redemption', value: 'Valid across all 45 products' },
      { label: 'Security', value: 'Unique CSPRNG verification code' },
      { label: 'Expiration', value: 'None — lifetime balance' },
      { label: 'Support', value: 'Instant balance replacement' },
    ],
  },
  {
    id: 'titanium-smart-sleep-ring',
    sku: 'MS-ACC-707',
    serialCode: 'MIA-2026-ACC707-R7',
    name: 'Titanium Smart Sleep Ring',
    category: 'accessories',
    categoryLabel: 'Wearables & Tech',
    shortDesc: 'Featherweight Grade-5 titanium biometric ring tracking sleep, HRV, and recovery.',
    description:
      'Engineered for high performers who refuse bulky screen watches at night. Recessed optical sensors inside a hypoallergenic matte titanium shell track sleep stages, heart rate variability, readiness, and skin temperature for 7 days per charge.',
    material: 'Grade-5 Brushed Titanium',
    image: titaniumRingImg,
    imageAlt: 'Brushed titanium smart sleep and fitness biometric ring on travertine stone',
    rating: 5.0,
    reviewCount: 1124,
    badge: 'Top Demand',
    inStock: true,
    leadTime: 'Ships in 24 hrs',
    warranty: '2-year electronics warranty',
    finishes: ['glacier', 'basalt', 'sand', 'slate'],
    defaultVariantIndex: 1,
    variants: [
      { label: 'US 8 · Sizing Kit Incl.', price: 298, weight: '3.8 g', dimensions: '7.8 × 2.5 mm profile' },
      { label: 'US 9 · Sizing Kit Incl.', price: 298, weight: '4.1 g', dimensions: '7.8 × 2.5 mm profile' },
      { label: 'US 10 · Sizing Kit Incl.', price: 298, weight: '4.4 g', dimensions: '7.8 × 2.5 mm profile' },
      { label: 'US 11 · Sizing Kit Incl.', price: 298, weight: '4.7 g', dimensions: '7.8 × 2.5 mm profile' },
    ],
    specs: [
      { label: 'Battery Life', value: '7 days continuous · 60 min charge' },
      { label: 'Water Rating', value: '100 m / 10 ATM swim & sauna proof' },
      { label: 'Subscription', value: 'Zero monthly fee — lifetime app' },
      { label: 'Shell', value: 'PVD-hardened Grade-5 titanium' },
    ],
  },
  {
    id: 'executive-desk-organizer-kit',
    sku: 'MS-ACC-708',
    serialCode: 'MIA-2026-ACC708-D8',
    name: 'Modular Aluminum Desk Kit',
    category: 'accessories',
    categoryLabel: 'Office & Travel',
    shortDesc: 'CNC-milled tray, magnetic charging dock, RFID steel wallet, and knurled pen.',
    description:
      'Turns any workspace into an architectural command desk. Machined anodized aluminum trays nest magnetically beside a fast wireless stand, brushed steel bolt-action pen, and slim RFID-shielded card wallet.',
    material: '6061 Aluminum · 304 Steel',
    image: deskOrganizerImg,
    imageAlt: 'Machined brushed aluminum and basalt executive desk organizer tray with phone stand, steel pen, and wallet',
    rating: 4.9,
    reviewCount: 486,
    badge: 'Founder Pick',
    inStock: true,
    leadTime: 'Ships in 24 hrs',
    warranty: 'Lifetime structural warranty',
    finishes: ['glacier', 'basalt', 'sage', 'sand'],
    defaultVariantIndex: 0,
    variants: [
      { label: 'Full 4-Piece Desk Kit', price: 198, weight: '1.42 kg', dimensions: '310 × 210 × 22 mm' },
      { label: 'RFID Wallet + Pen Duo', price: 88, weight: '115 g', dimensions: 'Slim pocket carry' },
    ],
    specs: [
      { label: 'Machining', value: 'Solid billet 6061 anodized alloy' },
      { label: 'Charging', value: '15W Qi2 magnetic tilt dock' },
      { label: 'Wallet Shield', value: 'Blocks 13.56 MHz RFID skimming' },
      { label: 'Base', value: 'Non-slip matte micro-suede floor' },
    ],
  },
  {
    id: 'steel-espresso-machine',
    sku: 'MS-ELC-306',
    serialCode: 'MIA-2026-ELC306-E6',
    name: 'Studio Barista Espresso Machine',
    category: 'appliances',
    categoryLabel: 'Appliances',
    shortDesc: 'Dual-boiler 304 stainless home espresso station with PID pressure gauge.',
    description:
      'Replaces daily cafe spend with cafe-grade extraction at home. Brushed marine-grade stainless chassis, commercial 58 mm portafilter, analog pressure dial accented in alpine sage, and dry micro-foam steam wand.',
    material: '304 Steel · Brass Grouphead',
    image: espressoMachineImg,
    imageAlt: 'Compact brushed 304 stainless steel home espresso machine with alpine sage gauge and portafilter',
    rating: 5.0,
    reviewCount: 642,
    badge: 'Flagship',
    inStock: true,
    leadTime: 'Ships in 2–3 days',
    warranty: '3-year machine warranty',
    finishes: ['glacier', 'sage', 'basalt', 'sand'],
    defaultVariantIndex: 0,
    variants: [
      { label: 'Single Boiler · PID', price: 790, power: '1450 W · 15 Bar Pump', dimensions: '280 × 245 × 340 mm' },
      { label: 'Dual Boiler + Grinder', price: 940, power: '1750 W · 58 mm Pro', dimensions: 'Complete barista bundle' },
    ],
    specs: [
      { label: 'Portafilter', value: '58 mm commercial stainless' },
      { label: 'Temp Control', value: 'Digital PID ±0.5°C stability' },
      { label: 'Warmup Time', value: 'Ready to pull in 180 seconds' },
      { label: 'Reservoir', value: '2.2 L removable BPA-free tank' },
    ],
  },
  {
    id: 'architectural-cold-plunge',
    sku: 'MS-ELC-307',
    serialCode: 'MIA-2026-ELC307-P7',
    name: 'Steel Cold Plunge Ice Bath',
    category: 'appliances',
    categoryLabel: 'Appliances & Recovery',
    shortDesc: 'Insulated 304 stainless & matte basalt outdoor cold plunge recovery tub.',
    description:
      'Built for daily dopamine, inflammation control, and athlete recovery across home courtyards and boutique gyms. Double-wall insulated marine steel holds sub-4°C water with zero condensation, quick-drain valve, and optional thermal lid.',
    material: '304 Marine Steel · Thermal Foam',
    image: coldPlungeImg,
    imageAlt: 'Cylindrical matte basalt and brushed stainless steel portable ice bath cold plunge tub',
    rating: 5.0,
    reviewCount: 284,
    badge: 'Wellness Icon',
    inStock: true,
    leadTime: 'Freight · 5–8 days',
    warranty: '10-year tub shell warranty',
    finishes: ['basalt', 'glacier', 'sage', 'sand'],
    defaultVariantIndex: 0,
    isFreight: true,
    variants: [
      { label: 'Standard · 360 L Tub', price: 1490, weight: '46 kg', dimensions: 'Ø95 × 78 cm' },
      { label: 'Tub + Thermal Lid', price: 1680, weight: '54 kg', dimensions: 'Includes insulated steel cover' },
    ],
    specs: [
      { label: 'Insulation', value: '50 mm high-density closed-cell foam' },
      { label: 'Interior', value: 'Seamless welded sanitary 304 steel' },
      { label: 'Drainage', value: 'Flush garden-hose quick valve' },
      { label: 'Climate', value: 'Rated −15°C to +45°C outdoors' },
    ],
  },
  // ── 17 NEW EMPIRE PRODUCTS (TOTAL = 62) ─────────────────────
  {
    id: 'uv-self-cleaning-bottle',
    sku: 'MS-DRK-108',
    serialCode: 'MIA-2026-88412',
    name: 'UV-C Self-Cleaning Smart Bottle',
    category: 'bottles',
    categoryLabel: 'Bottles',
    shortDesc: 'Titanium-cap insulated bottle with auto UV-C self-purifying cycle.',
    description:
      'Neutralizes up to 99.9% of bio-contaminants every 2 hours using recessed medical-grade UV-C LEDs built straight into the brushed steel cap. Zero filters to replace, USB-C rechargeable for 30 days.',
    material: '18/8 Steel · UV-C Quartz Cap',
    image: uvSmartBottleImg,
    imageAlt: 'Matte basalt black and brushed steel smart UV self-cleaning water bottle with glowing cap ring',
    rating: 5.0,
    reviewCount: 842,
    badge: 'Smart Tech',
    compareAtPrice: 129,
    lowStockCount: 4,
    isNew: true,
    inStock: true,
    leadTime: 'Ships in 24 hrs',
    warranty: '2-year cap warranty',
    finishes: ['basalt', 'glacier', 'sage', 'slate', 'sand'],
    defaultVariantIndex: 0,
    variants: [
      { label: '500 ml · UV Pro', price: 98, weight: '380 g', dimensions: '245 × Ø74 mm' },
      { label: '740 ml · Expedition', price: 118, weight: '465 g', dimensions: '272 × Ø82 mm' },
    ],
    specs: [
      { label: 'Purification', value: '60-second UV-C LED auto-cycle' },
      { label: 'Battery', value: '30 days per USB-C charge' },
      { label: 'Waterproofing', value: 'IPX7 fully sealed cap' },
      { label: 'Thermal Hold', value: '24h cold · 12h hot' },
    ],
  },
  {
    id: 'kids-insulated-bottle',
    sku: 'MS-DRK-109',
    serialCode: 'MIA-2026-DRK109-K9',
    name: 'Kids Insulated Flip-Straw Bottle',
    category: 'bottles',
    categoryLabel: 'Bottles',
    shortDesc: 'Dent-resistant 14oz stainless steel bottle with soft bite straw.',
    description:
      'Sized for school bags and weekend sports with a drop-resistant powder coat, leak-locked flip straw, and built-in silicone base guard.',
    material: '18/8 Food-Grade Steel',
    image: quencher40Img,
    imageAlt: 'Alpine sage insulated stainless steel bottle for kids with straw',
    rating: 4.9,
    reviewCount: 421,
    inStock: true,
    leadTime: 'Ships in 24 hrs',
    warranty: 'Lifetime steel warranty',
    finishes: ['sage', 'sand', 'ember', 'slate', 'basalt', 'glacier'],
    defaultVariantIndex: 0,
    variants: [
      { label: '14 oz · 415 ml', price: 28, weight: '260 g', dimensions: '188 × Ø72 mm' },
      { label: 'Duo Pack (2×)', price: 50, weight: '520 g', dimensions: 'School + Sports pair' },
    ],
    specs: [
      { label: 'Safety', value: '100% BPA/Lead-free stainless' },
      { label: 'Cold Hold', value: '18h chilled' },
      { label: 'Lid', value: 'Spill-proof flip bite straw' },
      { label: 'Base', value: 'Protective silicone bumper' },
    ],
  },
  {
    id: 'pet-sherpa-hoodie',
    sku: 'MS-BLK-508',
    serialCode: 'MIA-2026-BLK508-P8',
    name: 'Pet Sherpa Cloud Blanket Hoodie',
    category: 'hoodies',
    categoryLabel: 'Hoodies',
    shortDesc: 'Matching ultra-plush fleece & ivory sherpa pullover for dogs.',
    description:
      'Let your companion match your oversized blanket hoodie with soft stretch ribbing, harness leash opening, and machine-washable warmth.',
    material: 'Anti-Pill Fleece · Sherpa',
    image: reversibleHoodieImg,
    imageAlt: 'Plush charcoal and ivory sherpa pet blanket hoodie folded on oak bench',
    rating: 4.9,
    reviewCount: 318,
    badge: 'Fan Favorite',
    inStock: true,
    leadTime: 'Ships in 24 hrs',
    warranty: '30-day exchange guarantee',
    finishes: ['sage', 'basalt', 'sand', 'ember', 'slate'],
    defaultVariantIndex: 1,
    variants: [
      { label: 'Small · 3–7 kg', price: 36, weight: '190 g', dimensions: 'Back 30 cm' },
      { label: 'Medium · 8–16 kg', price: 42, weight: '240 g', dimensions: 'Back 42 cm' },
      { label: 'Large · 17–32 kg', price: 48, weight: '310 g', dimensions: 'Back 56 cm' },
    ],
    specs: [
      { label: 'Lining', value: 'Soft sherpa thermal fleece' },
      { label: 'Harness Port', value: 'Reinforced leash pass-through' },
      { label: 'Safety', value: 'Zero loose buttons or zippers' },
      { label: 'Care', value: 'Cold gentle machine wash' },
    ],
  },
  {
    id: 'cashmere-touch-wearable-blanket',
    sku: 'MS-BLK-509',
    serialCode: 'MIA-2026-BLK509-L9',
    name: 'Cashmere-Touch Weighted Hoodie',
    category: 'hoodies',
    categoryLabel: 'Hoodies',
    shortDesc: 'Refined weighted loungewear hoodie with brushed steel zip accents.',
    description:
      'Combines calming gentle shoulder weight with an ultra-smooth cashmere-feel knit exterior and thick brushed sherpa interior.',
    material: 'Cashmere-Touch Knit · Steel Zip',
    image: hoodieBlanketImg,
    imageAlt: 'Luxury oversized cashmere-touch hooded loungewear blanket',
    rating: 5.0,
    reviewCount: 390,
    badge: 'Limited',
    compareAtPrice: 179,
    isNew: true,
    inStock: true,
    leadTime: 'Ships in 24 hrs',
    warranty: '30-night comfort trial',
    finishes: ['sage', 'sand', 'basalt', 'glacier', 'slate'],
    defaultVariantIndex: 0,
    variants: [
      { label: 'Standard · 2.2 kg', price: 148, weight: '2.2 kg', dimensions: 'Oversized XS–4XL' },
      { label: 'Gift Duo Set', price: 272, weight: '4.4 kg', dimensions: 'Includes velvet tote' },
    ],
    specs: [
      { label: 'Trim', value: 'Brushed 304 steel zip pulls' },
      { label: 'Weight Distribution', value: 'Balanced quilted shoulder panel' },
      { label: 'Interior', value: 'Hypoallergenic cloud fleece' },
      { label: 'Trial', value: '30 nights risk-free at home' },
    ],
  },
  {
    id: 'seamless-sculpt-bodysuit',
    sku: 'MS-LNG-801',
    serialCode: 'MIA-2026-LNG801-B1',
    name: 'Seamless Sculpt Contour Bodysuit',
    category: 'lounge',
    categoryLabel: 'Lounge & Beauty',
    shortDesc: 'Second-skin compressive ribbed unitard crafted for studio & everyday wear.',
    description:
      'Precision-knitted targeted compression shapes cleanly through the core and hips with zero dig-in straps, breathable matte stretch fabric, and minimalist alpine sage tone.',
    material: 'Sculpt Nylon · Lycra',
    image: sculptBodysuitImg,
    imageAlt: 'Alpine sage matte seamless sculpted bodysuit flat-laid on travertine stone',
    rating: 5.0,
    reviewCount: 1294,
    badge: 'Viral Hit',
    compareAtPrice: 98,
    isNew: true,
    inStock: true,
    leadTime: 'Ships in 24 hrs',
    warranty: '1-year stitch guarantee',
    finishes: ['sage', 'basalt', 'sand', 'ember', 'slate'],
    defaultVariantIndex: 1,
    variants: [
      { label: 'XS', price: 78, weight: '185 g', dimensions: 'Targeted Level-2 sculpt' },
      { label: 'S', price: 78, weight: '198 g', dimensions: 'Targeted Level-2 sculpt' },
      { label: 'M', price: 78, weight: '210 g', dimensions: 'Targeted Level-2 sculpt' },
      { label: 'L / XL', price: 78, weight: '225 g', dimensions: 'Targeted Level-2 sculpt' },
    ],
    specs: [
      { label: 'Compression', value: 'Core-smoothing matte seamless' },
      { label: 'Opacity', value: '100% opaque double-knit' },
      { label: 'Straps', value: 'Flat stay-put wide comfort straps' },
      { label: 'Finish', value: 'Tag-free soft brushed interior' },
    ],
  },
  {
    id: 'second-skin-lounge-set',
    sku: 'MS-LNG-802',
    serialCode: 'MIA-2026-LNG802-S2',
    name: 'Modal Second-Skin Lounge Set',
    category: 'lounge',
    categoryLabel: 'Lounge & Beauty',
    shortDesc: 'Feather-soft 2-piece ribbed sleep & travel loungewear ensemble.',
    description:
      'Spun from cooling sustainable micro-modal ribbed jersey for effortless drape across flights, remote workdays, and restful nights.',
    material: '92% Micro-Modal · 8% Spandex',
    image: sculptLeggingsImg,
    imageAlt: 'Soft alpine sage ribbed lounge set folded neatly on pale limestone',
    rating: 4.9,
    reviewCount: 642,
    inStock: true,
    leadTime: 'Ships in 24 hrs',
    warranty: '30-night comfort trial',
    finishes: ['sage', 'sand', 'basalt', 'glacier'],
    defaultVariantIndex: 1,
    variants: [
      { label: 'Small · 2-Piece', price: 112, weight: '390 g', dimensions: 'Top + Wide-leg pant' },
      { label: 'Medium · 2-Piece', price: 112, weight: '420 g', dimensions: 'Top + Wide-leg pant' },
      { label: 'Large · 2-Piece', price: 112, weight: '450 g', dimensions: 'Top + Wide-leg pant' },
    ],
    specs: [
      { label: 'Handfeel', value: 'Cool buttery micro-modal rib' },
      { label: 'Breathability', value: 'High airflow all-season knit' },
      { label: 'Waist', value: 'Wide zero-pinch comfort band' },
      { label: 'Care', value: 'Cold gentle wash' },
    ],
  },
  {
    id: 'led-light-therapy-mask',
    sku: 'MS-BTY-803',
    serialCode: 'MIA-2026-BTY803-L3',
    name: 'Steel-Trim LED Therapy Mask',
    category: 'lounge',
    categoryLabel: 'Lounge & Beauty',
    shortDesc: 'Clinical red & near-infrared LED facial recovery mask with brushed steel frame.',
    description:
      'Brings dermatologist-grade 633 nm red and 830 nm near-infrared light therapy home in a featherweight medical silicone and stainless rim chassis. Automatic 10-minute sessions.',
    material: 'Medical Silicone · 304 Steel',
    image: ledMaskImg,
    imageAlt: 'Matte pearl white and brushed stainless steel LED facial light therapy mask',
    rating: 4.9,
    reviewCount: 785,
    badge: 'High Demand',
    compareAtPrice: 390,
    lowStockCount: 3,
    isNew: true,
    inStock: true,
    leadTime: 'Ships in 24 hrs',
    warranty: '2-year device warranty',
    finishes: ['glacier', 'sage', 'sand', 'basalt'],
    defaultVariantIndex: 0,
    variants: [
      { label: 'Pro Face Mask', price: 298, power: 'USB-C · 120 LEDs', dimensions: 'Includes travel case' },
      { label: 'Face + Neck Kit', price: 398, power: 'USB-C · 210 LEDs', dimensions: 'Complete skin studio' },
    ],
    specs: [
      { label: 'Wavelengths', value: '633 nm Red · 830 nm NIR' },
      { label: 'Session Time', value: '10-minute automated timer' },
      { label: 'Eye Shields', value: 'Built-in soft contour guards' },
      { label: 'Runtime', value: '12 sessions per full charge' },
    ],
  },
  {
    id: 'wireless-sculpt-bra',
    sku: 'MS-LNG-804',
    serialCode: 'MIA-2026-LNG804-W4',
    name: 'AirFit Wireless Everyday Bra',
    category: 'lounge',
    categoryLabel: 'Lounge & Beauty',
    shortDesc: 'Zero-underwire bonded seamless bra engineered for invisible comfort.',
    description:
      'Ultrasonic flat-bonded seams disappear beneath fitted tees and knitwear while breathable molded pads deliver smooth everyday lift.',
    material: 'Bonded Air-Knit Nylon',
    image: sportsBraImg,
    imageAlt: 'Alpine sage seamless wireless everyday comfort bra',
    rating: 4.9,
    reviewCount: 519,
    inStock: true,
    leadTime: 'Ships in 24 hrs',
    warranty: '1-year seam guarantee',
    finishes: ['sand', 'sage', 'basalt', 'ember'],
    defaultVariantIndex: 1,
    variants: [
      { label: 'S', price: 46, weight: '72 g', dimensions: 'Wire-free smooth fit' },
      { label: 'M', price: 46, weight: '78 g', dimensions: 'Wire-free smooth fit' },
      { label: 'L', price: 46, weight: '84 g', dimensions: 'Wire-free smooth fit' },
    ],
    specs: [
      { label: 'Seams', value: 'Zero-stitch bonded edges' },
      { label: 'Hardware', value: 'Plastic-free snag-proof clasps' },
      { label: 'Stretch', value: 'High-recovery second-skin knit' },
      { label: 'Feel', value: 'Weightless breathable mesh' },
    ],
  },
  {
    id: 'steel-adjustable-dumbbells',
    sku: 'MS-REC-901',
    serialCode: 'MIA-2026-REC901-D1',
    name: 'Knurled Steel Adjustable Dumbbells',
    category: 'recovery',
    categoryLabel: 'Recovery & Pods',
    shortDesc: 'Solid brushed 304 steel quick-lock dumbbell pair replacing 10 racks.',
    description:
      'Precision-milled steel plates with matte basalt dampening rings and diamond-knurled grips adjust rapidly from 4 kg to 32 kg per hand with zero plastic rattle.',
    material: 'Solid 304 Steel · Basalt Rubber',
    image: dumbbellsImg,
    imageAlt: 'Pair of brushed stainless steel and matte basalt knurled adjustable dumbbells',
    rating: 5.0,
    reviewCount: 418,
    badge: 'Pro Gym',
    compareAtPrice: 790,
    isNew: true,
    inStock: true,
    leadTime: 'Ships in 2–4 days',
    warranty: 'Lifetime steel warranty',
    finishes: ['glacier', 'basalt', 'sage', 'sand'],
    defaultVariantIndex: 0,
    variants: [
      { label: 'Pair · 4–24 kg each', price: 590, weight: '48 kg total', dimensions: 'Compact home rack' },
      { label: 'Pair · 4–32 kg each', price: 690, weight: '64 kg total', dimensions: 'Pro athlete spec' },
    ],
    specs: [
      { label: 'Plates', value: 'CNC-turned solid stainless disks' },
      { label: 'Grip', value: '28 mm volcano-knurled steel' },
      { label: 'Lock Mechanism', value: 'Zero-play quarter-turn steel pin' },
      { label: 'Finish', value: 'Floor-safe matte rubber trim' },
    ],
  },
  {
    id: 'modular-steel-studio-pod',
    sku: 'MS-REC-902',
    serialCode: 'MIA-2026-REC902-P2',
    name: 'Modular Steel Prefab Studio Pod',
    category: 'recovery',
    categoryLabel: 'Recovery & Pods',
    shortDesc: 'Turnkey architectural basalt steel & glass backyard office or wellness pod.',
    description:
      'Engineered structural steel frame with triple-glazed thermal glass walls, acoustic oak interior paneling, concealed HVAC channel, and plug-and-play smart electrical wiring.',
    material: 'Structural 316 Steel · Triple Glass',
    image: tinyPodImg,
    imageAlt: 'Modern prefab modular matte basalt steel and glass studio pod in alpine pine setting',
    rating: 5.0,
    reviewCount: 24,
    badge: 'Architectural',
    isFreight: true,
    isQuoteOnly: true,
    isNew: true,
    inStock: true,
    leadTime: 'Built to order · 8–12 weeks',
    warranty: '25-year structural warranty',
    finishes: ['basalt', 'sage', 'glacier', 'sand'],
    defaultVariantIndex: 0,
    variants: [
      { label: 'Solo Office · 12 m²', price: 38500, weight: '3,200 kg', dimensions: '4.0 × 3.0 × 2.8 m' },
      { label: 'Executive · 20 m²', price: 54000, weight: '4,800 kg', dimensions: '5.5 × 3.6 × 2.9 m' },
    ],
    specs: [
      { label: 'Glazing', value: 'Floor-to-ceiling low-E triple glass' },
      { label: 'Insulation', value: 'R-38 acoustic mineral core' },
      { label: 'Install', value: 'Crane-delivered turnkey in 1 day' },
      { label: 'Financing', value: 'From $685/mo commercial lease' },
    ],
  },
  {
    id: 'damascus-chef-knife',
    sku: 'MS-UTN-205',
    serialCode: 'MIA-2026-UTN205-K5',
    name: '67-Layer Damascus Chef Knife',
    category: 'kitchen',
    categoryLabel: 'Kitchen',
    shortDesc: 'Hand-forged rippling Damascus 8" chef blade with matte basalt handle.',
    description:
      'Forged around a razor-sharp VG-10 high-carbon steel core clad in 66 alternating stainless layers for lifetime edge retention, balanced weight, and unmistakable wave geometry.',
    material: '67-Layer Damascus VG-10 Steel',
    image: damascusKnifeImg,
    imageAlt: 'Hand-forged Damascus steel chef knife with rippling blade and matte basalt handle on stone',
    rating: 5.0,
    reviewCount: 618,
    badge: 'Vault Drop',
    compareAtPrice: 240,
    lowStockCount: 2,
    isNew: true,
    inStock: true,
    leadTime: 'Ships in 24 hrs',
    warranty: 'Lifetime sharpening & blade',
    finishes: ['basalt', 'glacier', 'sage', 'sand'],
    defaultVariantIndex: 0,
    variants: [
      { label: '8" Chef Blade', price: 184, weight: '218 g', dimensions: '205 mm edge · 61 HRC' },
      { label: '3-Piece Knife Trio', price: 448, weight: '610 g', dimensions: 'Chef + Santoku + Paring' },
    ],
    specs: [
      { label: 'Hardness', value: '61 HRC vacuum heat-treated' },
      { label: 'Angle', value: '15° hand-honed per side' },
      { label: 'Handle', value: 'Triple-riveted matte G10 basalt' },
      { label: 'Packaging', value: 'Serialized walnut gift box' },
    ],
  },
  {
    id: 'nesting-mixing-bowls',
    sku: 'MS-UTN-206',
    serialCode: 'MIA-2026-UTN206-B6',
    name: 'Heavy-Gauge Nesting Steel Bowls',
    category: 'kitchen',
    categoryLabel: 'Kitchen',
    shortDesc: 'Set of 4 thick brushed 18/8 prep bowls with matte silicone bases.',
    description:
      'Etched interior volume markers, wide pouring lips, and airtight lids stack tightly inside a single drawer footprint.',
    material: '18/8 Steel · Silicone Base',
    image: cookwareSetImg,
    imageAlt: 'Damascus knife product image used as a demo placeholder for this cookware',
    rating: 4.9,
    reviewCount: 289,
    inStock: true,
    leadTime: 'Ships in 24 hrs',
    warranty: '10-year cookware warranty',
    finishes: ['glacier', 'sage', 'basalt', 'sand'],
    defaultVariantIndex: 0,
    variants: [
      { label: '4-Bowl Set + Lids', price: 78, weight: '1.6 kg', dimensions: '1.2 L to 5.0 L nested' },
      { label: '6-Bowl Pro Set', price: 112, weight: '2.3 kg', dimensions: 'Adds grater lid inserts' },
    ],
    specs: [
      { label: 'Non-Slip', value: 'Thermal-bonded silicone underside' },
      { label: 'Marks', value: 'Laser-etched liter & cup scale' },
      { label: 'Stacking', value: 'Space-saving precision nest' },
      { label: 'Dishwasher', value: 'Bowls safe, lids hand wash' },
    ],
  },
  {
    id: 'brushed-steel-air-fryer',
    sku: 'MS-ELC-308',
    serialCode: 'MIA-2026-ELC308-A8',
    name: 'Brushed Steel Air Fryer Oven',
    category: 'appliances',
    categoryLabel: 'Appliances',
    shortDesc: 'Plastic-free 304 steel interior convection air fryer with analog sage dial.',
    description:
      'Eliminates toxic coated baskets forever. Full stainless cooking chamber, double-pane viewing door, 1800W rapid vortex convection, and tactile milled rotary controls.',
    material: '304 Steel · Tempered Glass',
    image: airFryerImg,
    imageAlt: 'Brushed stainless steel countertop air fryer oven with sage temperature dial',
    rating: 4.9,
    reviewCount: 542,
    badge: 'Best Seller',
    compareAtPrice: 310,
    isNew: true,
    inStock: true,
    leadTime: 'Ships in 1–2 days',
    warranty: '2-year electric warranty',
    finishes: ['glacier', 'sage', 'basalt', 'sand'],
    defaultVariantIndex: 0,
    variants: [
      { label: '14 L · Compact', price: 248, power: '1650 W · 110–240 V', dimensions: '340 × 320 × 275 mm' },
      { label: '22 L · Family Pro', price: 298, power: '1850 W · Dual Zone', dimensions: '395 × 360 × 310 mm' },
    ],
    specs: [
      { label: 'Interior', value: '100% PFAS-free brushed steel' },
      { label: 'Modes', value: 'Air Fry, Roast, Bake, Toast, Dehydrate' },
      { label: 'Temp Range', value: '40°C – 235°C precision dial' },
      { label: 'Includes', value: 'Wire basket, steel tray & crumb pan' },
    ],
  },
  {
    id: 'biometric-smart-vault-safe',
    sku: 'MS-DOR-405',
    serialCode: 'MIA-2026-DOR405-S5',
    name: 'Biometric Smart Steel Vault Safe',
    category: 'doors',
    categoryLabel: 'Doors & Security',
    shortDesc: 'Fireproof solid-plate steel safe with milled biometric dial & watch winders.',
    description:
      'Protects fine watches, documents, bullion, and hardware keys inside a 10 mm laser-cut hardened steel vault lined in acoustic charcoal suede with 90-minute fire rating.',
    material: '10 mm Hardened Alloy Steel',
    image: smartSafeImg,
    imageAlt: 'Matte basalt black architectural steel smart vault safe with brushed stainless biometric ring',
    rating: 5.0,
    reviewCount: 84,
    badge: 'Security',
    isFreight: true,
    isQuoteOnly: true,
    isNew: true,
    inStock: true,
    leadTime: 'Freight · 5–10 days',
    warranty: 'Lifetime anti-pry warranty',
    finishes: ['basalt', 'glacier', 'slate', 'sage'],
    defaultVariantIndex: 0,
    variants: [
      { label: 'Compact · 42 L', price: 1890, weight: '86 kg', dimensions: '480 × 380 × 360 mm' },
      { label: 'Watch Vault · 98 L', price: 3290, weight: '148 kg', dimensions: 'Adds 6 silent winders' },
    ],
    specs: [
      { label: 'Fire Rating', value: '90 min at 927°C certified' },
      { label: 'Entry', value: 'Fingerprint + PIN + backup key' },
      { label: 'Bolts', value: '6 solid 32 mm chrome deadbolts' },
      { label: 'Alarm', value: 'Tamper tilt & vibration alert' },
    ],
  },
  {
    id: 'ballistic-vault-entry-door',
    sku: 'MS-DOR-406',
    serialCode: 'MIA-2026-90421',
    name: 'Ballistic Residential Vault Door',
    category: 'doors',
    categoryLabel: 'Doors & Security',
    shortDesc: 'Architectural armored steel pivot door built for executive estates.',
    description:
      'Custom engineered to architect drawings with concealed reinforced hinge barrels, triple-sealed ballistic core, and integrated biometric access—masked inside calm minimalist steel.',
    material: 'Armored 316 Steel Composite',
    image: pivotDoorImg,
    imageAlt: 'Smart safe product image used as a demo placeholder for this architectural steel door',
    rating: 5.0,
    reviewCount: 19,
    badge: 'Bespoke',
    isFreight: true,
    isQuoteOnly: true,
    inStock: true,
    leadTime: 'Made to order · 6–8 weeks',
    warranty: '20-year structural warranty',
    finishes: ['basalt', 'sage', 'glacier', 'sand'],
    defaultVariantIndex: 0,
    variants: [
      { label: '1200 × 2400 mm', price: 8900, weight: '380 kg', dimensions: 'Custom rough opening' },
      { label: '1600 × 2800 mm Monumental', price: 18500, weight: '540 kg', dimensions: 'Architectural spec' },
    ],
    specs: [
      { label: 'Protection', value: 'Reinforced multi-layer steel core' },
      { label: 'Locking', value: 'Electronic biometric + 9-bolt throw' },
      { label: 'Acoustic', value: '44 dB sound isolation rating' },
      { label: 'Service', value: 'Includes CAD specs & install team' },
    ],
  },
  {
    id: 'founders-everyday-bundle',
    sku: 'MS-BND-709',
    serialCode: 'MIA-2026-BND709-F9',
    name: 'The Founder Everyday Kit',
    category: 'accessories',
    categoryLabel: 'Luxury & Bundles',
    shortDesc: '40oz Quencher + Heavyweight Hoodie + Cordura Duffle (Save $42).',
    description:
      'Our highest-demand viral daily carry stack bundled at member pricing. Coordinated finishes shipped together inside one recyclable mineral collector box.',
    material: '18/8 Steel + 500 GSM Cotton',
    image: gymDuffleImg,
    imageAlt: 'MIA STEEL Founder Everyday Bundle featuring gym duffle and matching gear',
    rating: 5.0,
    reviewCount: 912,
    badge: 'Save $42',
    compareAtPrice: 252,
    inStock: true,
    leadTime: 'Ships in 24 hrs',
    warranty: 'Multi-product warranty',
    finishes: ['basalt', 'sage', 'slate', 'glacier'],
    defaultVariantIndex: 0,
    variants: [
      { label: 'Complete 3-Piece Kit', price: 210, weight: '2.65 kg', dimensions: 'Free express shipping' },
    ],
    specs: [
      { label: 'Includes', value: '40oz Tumbler, Hoodie, 35L Duffle' },
      { label: 'Savings', value: '$42 instant bundle discount' },
      { label: 'Color Match', value: 'Matched matte architectural tones' },
      { label: 'Gift Ready', value: 'Serialized collector sleeve' },
    ],
  },
  {
    id: 'cad-blueprint-library',
    sku: 'MS-DIG-710',
    serialCode: 'MIA-2026-DIG710-C0',
    name: 'Steel Door CAD & BIM Library',
    category: 'accessories',
    categoryLabel: 'Luxury & Bundles',
    shortDesc: 'Commercial DWG, Revit & STEP blueprints for architects & builders.',
    description:
      'Instant digital license covering full wall-section details, pivot hinge cutouts, anchor specs, and thermal break drawings across our entire architectural door & pod series.',
    material: 'Digital License · DWG/BIM/STEP',
    image: glassDoorImg,
    imageAlt: 'Smart safe product image used as a demo placeholder for this steel-framed glass door',
    rating: 5.0,
    reviewCount: 164,
    badge: 'Digital Pro',
    inStock: true,
    leadTime: 'Instant download link',
    warranty: 'Free lifetime updates',
    finishes: ['glacier', 'sage', 'basalt', 'sand'],
    defaultVariantIndex: 0,
    variants: [
      { label: 'Studio License', price: 149, dimensions: 'Up to 5 seats' },
      { label: 'Enterprise Firm License', price: 450, dimensions: 'Unlimited seats + 1hr consult' },
    ],
    specs: [
      { label: 'Formats', value: 'AutoCAD DWG, Revit RFA, 3D STEP' },
      { label: 'Coverage', value: 'All doors, gates & studio pods' },
      { label: 'Updates', value: 'Automatic annual spec refreshes' },
      { label: 'Support', value: 'Direct engineering desk email' },
    ],
  },

  // ── COMPUTER & DESK ACCESSORIES (6) ────────────────────────
  {
    id: 'cnc-mech-keyboard',
    sku: 'MS-TECH-901',
    serialCode: 'MIA-2026-TECH901-K1',
    name: 'CNC 75% Mechanical Keyboard',
    category: 'tech',
    categoryLabel: 'Desk & Tech',
    shortDesc: 'Gasket-mounted anodized aluminum keyboard with brushed steel rotary dial.',
    description:
      'Milled from a single block of bead-blasted 6063 aluminum with a weighted stainless steel base, hot-swap PCB, PBT matte keycaps, and tri-mode wireless/USB-C connectivity built for calm, tactile desk work.',
    material: '6063 Aluminum · 304 Steel',
    image: techKeyboardImg,
    imageAlt: 'Matte basalt charcoal CNC-machined 75 percent mechanical keyboard with alpine sage Escape key and steel rotary knob',
    rating: 4.9,
    reviewCount: 412,
    compareAtPrice: 289,
    badge: 'Flagship Tech',
    isNew: true,
    inStock: true,
    leadTime: 'Ships in 24 hrs',
    warranty: '2-year hardware warranty',
    finishes: ['basalt', 'sage', 'glacier', 'slate'],
    defaultVariantIndex: 0,
    variants: [
      { label: 'Linear Tactile', price: 249, weight: '1.68 kg', dimensions: '322 × 138 × 32 mm' },
      { label: 'Silent Studio', price: 265, weight: '1.70 kg', dimensions: '322 × 138 × 32 mm' },
    ],
    specs: [
      { label: 'Chassis', value: 'CNC 6063 aluminum + steel weight' },
      { label: 'Connectivity', value: 'USB-C, 2.4 GHz & Bluetooth 5.3' },
      { label: 'Mount', value: 'Gasket-isolated hot-swap PCB' },
      { label: 'Dial', value: 'Solid knurled stainless rotary knob' },
    ],
  },
  {
    id: 'precision-metal-mouse',
    sku: 'MS-TECH-902',
    serialCode: 'MIA-2026-TECH902-M2',
    name: 'Anodized Precision Wireless Mouse',
    category: 'tech',
    categoryLabel: 'Desk & Tech',
    shortDesc: 'Sculpted ergonomic wireless mouse with knurled stainless scroll wheel.',
    description:
      'Designed for zero-fatigue 10-hour studio sessions. Cool anodized outer shell pairs with a machined steel ratchet wheel, ultra-low-latency optical sensor, and seamless switching across three computers.',
    material: 'Anodized Alloy · Steel Wheel',
    image: techMouseImg,
    imageAlt: 'Matte obsidian anodized aluminum wireless computer mouse with knurled brushed stainless scroll wheel',
    rating: 4.9,
    reviewCount: 329,
    compareAtPrice: 139,
    isNew: true,
    inStock: true,
    leadTime: 'Ships in 24 hrs',
    warranty: '2-year hardware warranty',
    finishes: ['basalt', 'glacier', 'slate', 'sage'],
    defaultVariantIndex: 0,
    variants: [
      { label: 'Standard Wireless', price: 118, weight: '96 g', dimensions: '121 × 65 × 38 mm' },
      { label: 'USB-C Dock Bundle', price: 148, weight: '142 g', dimensions: 'Mouse + magnetic pad' },
    ],
    specs: [
      { label: 'Sensor', value: 'High-precision 26K DPI optical' },
      { label: 'Scroll Wheel', value: 'Solid CNC stainless magnetic wheel' },
      { label: 'Battery Target', value: 'Up to 70 days USB-C recharge' },
      { label: 'Pairing', value: '3-host instant switch + dongle' },
    ],
  },
  {
    id: 'anodized-monitor-shelf',
    sku: 'MS-TECH-903',
    serialCode: 'MIA-2026-TECH903-R3',
    name: 'Architectural Monitor Riser Shelf',
    category: 'tech',
    categoryLabel: 'Desk & Tech',
    shortDesc: 'Matte anodized desk shelf on brushed steel legs with under-tray storage.',
    description:
      'Elevates displays to ergonomic eye height while freeing clean workspace below for notebooks, SSDs, and keyboards. Rigid powder-coated top supports dual displays or heavy studio monitors effortlessly.',
    material: 'Anodized Aluminum · Steel Legs',
    image: techMonitorRiserImg,
    imageAlt: 'Matte dark anodized aluminum desktop monitor stand shelf with brushed stainless legs and lower storage tray',
    rating: 5.0,
    reviewCount: 284,
    compareAtPrice: 229,
    badge: 'Studio Pick',
    isNew: true,
    inStock: true,
    leadTime: 'Ships in 1–2 days',
    warranty: '5-year structural warranty',
    finishes: ['basalt', 'glacier', 'sage', 'sand'],
    defaultVariantIndex: 0,
    variants: [
      { label: '90 cm · Single', price: 189, weight: '3.9 kg', dimensions: '90 × 23 × 12 cm' },
      { label: '115 cm · Dual', price: 229, weight: '4.8 kg', dimensions: '115 × 23 × 12 cm' },
    ],
    specs: [
      { label: 'Load Rating', value: 'Up to 25 kg static display load' },
      { label: 'Legs', value: 'Solid brushed stainless square tube' },
      { label: 'Tray', value: 'Felt-lined steel organizer shelf' },
      { label: 'Feet', value: 'Non-slip recessed silicone pads' },
    ],
  },
  {
    id: 'folding-laptop-stand',
    sku: 'MS-TECH-904',
    serialCode: 'MIA-2026-TECH904-L4',
    name: 'CNC Folding Laptop Stand',
    category: 'tech',
    categoryLabel: 'Desk & Tech',
    shortDesc: 'Precision-milled collapsible aluminum riser with open thermal airflow.',
    description:
      'Machined hinge tension holds 13" to 17" workstations steady without wobbling while typing. Folds flat inside a backpack sleeve and leaves the underside open for passive cooling.',
    material: 'Solid CNC Aluminum',
    image: techLaptopStandImg,
    imageAlt: 'Brushed silver CNC-milled ergonomic folding aluminum laptop stand with matte charcoal silicone grips',
    rating: 4.9,
    reviewCount: 518,
    compareAtPrice: 108,
    isNew: true,
    inStock: true,
    leadTime: 'Ships in 24 hrs',
    warranty: '5-year hinge warranty',
    finishes: ['glacier', 'basalt', 'slate', 'sage'],
    defaultVariantIndex: 0,
    variants: [
      { label: '13–16" Studio', price: 88, weight: '640 g', dimensions: '240 × 210 × 26 mm folded' },
      { label: '14–17" Heavy', price: 104, weight: '780 g', dimensions: '265 × 230 × 28 mm folded' },
    ],
    specs: [
      { label: 'Hinges', value: 'Dual stainless torque friction pins' },
      { label: 'Protection', value: 'Recessed matte silicone grip strips' },
      { label: 'Angle', value: 'Continuous 12°–38° tilt adjustment' },
      { label: 'Capacity', value: 'Supports laptops up to 8 kg' },
    ],
  },
  {
    id: 'thunderbolt-steel-hub',
    sku: 'MS-TECH-905',
    serialCode: 'MIA-2026-TECH905-H5',
    name: 'Thunderbolt 4 Aluminum Dock',
    category: 'tech',
    categoryLabel: 'Desk & Tech',
    shortDesc: 'Compact CNC gunmetal 8-in-1 hub with 40 Gbps lanes and braided lead.',
    description:
      'Turns one USB-C cable into a clean dual-4K workstation. Finely chamfered solid aluminum body acts as a silent heatsink during sustained SSD transfers and 96W laptop pass-through charging.',
    material: 'CNC Gunmetal Aluminum',
    image: techUsbcHubImg,
    imageAlt: 'Compact machined gunmetal aluminum Thunderbolt docking hub with precision-milled USB-C ports and braided cable',
    rating: 4.8,
    reviewCount: 247,
    compareAtPrice: 185,
    isNew: true,
    inStock: true,
    leadTime: 'Ships in 24 hrs',
    warranty: '2-year electronics warranty',
    finishes: ['slate', 'basalt', 'glacier', 'sage'],
    defaultVariantIndex: 0,
    variants: [
      { label: '6-Port Travel', price: 149, weight: '195 g', dimensions: '108 × 56 × 16 mm' },
      { label: '10-Port Studio', price: 219, weight: '320 g', dimensions: '142 × 68 × 21 mm' },
    ],
    specs: [
      { label: 'Bandwidth', value: '40 Gbps Thunderbolt 4 / USB4' },
      { label: 'Power Delivery', value: 'Up to 96W host charging' },
      { label: 'Display', value: 'Dual 4K 60Hz or single 8K 30Hz' },
      { label: 'Cable', value: 'Detachable braided matte black lead' },
    ],
  },
  {
    id: 'monitor-lightbar-mat',
    sku: 'MS-TECH-906',
    serialCode: 'MIA-2026-TECH906-D6',
    name: 'Monitor Light Bar & Felt Desk Mat',
    category: 'tech',
    categoryLabel: 'Desk & Tech',
    shortDesc: 'Glare-free anodized LED monitor lamp paired with a charcoal wool-felt mat.',
    description:
      'Asymmetric optics illuminate the desk surface without casting screen reflections. Bundled with a dense acoustic wool-felt mat that warms steel desks and silences keyboard resonance.',
    material: 'Anodized Alloy · Wool Felt',
    image: techLightbarImg,
    imageAlt: 'Slender matte black anodized aluminum monitor light bar with warm illumination and rolled charcoal wool-felt desk mat',
    rating: 4.9,
    reviewCount: 391,
    compareAtPrice: 158,
    isNew: true,
    inStock: true,
    leadTime: 'Ships in 24 hrs',
    warranty: '2-year LED warranty',
    finishes: ['basalt', 'sage', 'sand', 'glacier'],
    defaultVariantIndex: 0,
    variants: [
      { label: 'Light + 80×35 cm Mat', price: 134, weight: '890 g', dimensions: '45 cm light bar' },
      { label: 'Light + 100×40 cm XL', price: 154, weight: '1.08 kg', dimensions: '50 cm wide bar' },
    ],
    specs: [
      { label: 'Optics', value: 'Asymmetric zero-screen-glare lens' },
      { label: 'Color Range', value: '2700K warm to 6500K daylight' },
      { label: 'CRI Target', value: 'High-fidelity CRI 95+ LEDs' },
      { label: 'Desk Mat', value: '4 mm dense merino-wool felt blend' },
    ],
  },
];

export const VAULT_DROPS = [
  {
    productId: 'damascus-chef-knife',
    dropLabel: 'Drop 01 · Forged Series',
    totalUnits: 100,
    remainingUnits: 14,
  },
  {
    productId: 'steel-chronograph-watch',
    dropLabel: 'Drop 02 · Alpine Dial',
    totalUnits: 150,
    remainingUnits: 23,
  },
  {
    productId: 'uv-self-cleaning-bottle',
    dropLabel: 'Drop 03 · Quartz Cap',
    totalUnits: 250,
    remainingUnits: 41,
  },
];

export const B2B_TIERS = [
  {
    name: 'Stockist',
    moq: '25+ Units',
    discount: 'Up to 28% off retail',
    terms: 'Prepaid / 14-day dispatch',
    perks: 'Curated drinkware & hoodie display kits',
  },
  {
    name: 'Studio',
    moq: '100+ Units',
    discount: 'Up to 38% off retail',
    terms: 'Net-30 approved credit',
    perks: 'Custom laser logo engraving + dedicated rep',
  },
  {
    name: 'Empire',
    moq: '500+ Units',
    discount: 'Custom factory pricing',
    terms: 'Net-45 + global freight',
    perks: 'OEM tooling, hotel supply & architectural doors',
  },
];

export const VIP_TIERS = [
  {
    name: 'Silver',
    price: '$0 / yr',
    perks: ['10% welcome code FORGE10', 'Early newsletter drops', 'Standard buyer shield'],
  },
  {
    name: 'Obsidian',
    price: '$149 / yr',
    featured: true,
    perks: ['15% off all essentials year-round', '24-hour early Vault Drop access', 'Free express shipping globally'],
  },
  {
    name: 'Sovereign',
    price: '$490 / yr',
    perks: ['20% off via MIAVIP20', 'Private door & pod concierge', 'Annual numbered gift piece'],
  },
];

export const ACTIVEWEAR_PRODUCTS = PRODUCTS.filter((p) => p.category === 'apparel');
export const BLANKET_PRODUCTS = PRODUCTS.filter((p) => p.category === 'hoodies');
export const STEEL_DOOR_PRODUCTS = PRODUCTS.filter((p) => p.category === 'doors');
export const TECH_PRODUCTS = PRODUCTS.filter((p) => p.category === 'tech');

export interface CustomerReview {
  id: string;
  author: string;
  role: string;
  location: string;
  product: string;
  rating: number;
  verifiedSerial: string;
  quote: string;
}

export const CUSTOMER_REVIEWS: CustomerReview[] = [
  {
    id: 'rev-1',
    author: 'Callum Reid',
    role: 'Residential Architect',
    location: 'Melbourne, AU',
    product: 'Fluted Pivot Entry Door',
    verifiedSerial: 'MIA-2026-DOR401-P1',
    rating: 5,
    quote:
      'We installed the 1200 mm fluted pivot door on a coastal renovation. The machining tolerances on the concealed hinge rival European millwork costing twice as much.',
  },
  {
    id: 'rev-2',
    author: 'Hannah Lindholm',
    role: 'Product Designer',
    location: 'Sydney, AU',
    product: 'Oversized Sherpa Blanket Hoodie',
    verifiedSerial: 'MIA-2026-BLK501-W1',
    rating: 5,
    quote:
      'Heavier, cleaner, and far more refined than typical novelty hoodies. The alpine sage matte fleece looks intentional on the sofa and stays cloud-soft after six washes.',
  },
  {
    id: 'rev-3',
    author: 'Jordan Patel',
    role: 'Strength Coach',
    location: 'London, UK',
    product: 'Muscle Fit Compression Tee',
    verifiedSerial: 'MIA-2026-FIT601-C1',
    rating: 5,
    quote:
      'Zero rolling, zero shoulder pinch, and holds shape even after daily washing. Easily matches flagship British gymwear labels at a cleaner architectural finish.',
  },
  {
    id: 'rev-4',
    author: 'Marcus Bennett',
    role: 'Hospitality Director',
    location: 'Auckland, NZ',
    product: '40oz Quencher Handle Tumbler',
    verifiedSerial: 'MIA-2026-DRK102-Q4',
    rating: 5,
    quote:
      'Still had ice floating after two full days of studio site visits. Verified the engraved serial straight in the authenticity portal in five seconds.',
  },
];

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-authenticity',
    question: 'How do I verify my MIA STEEL product is 100% authentic?',
    answer:
      'Every product leaves our facility with a laser-etched serial code (such as MIA-2026-88412). Enter it inside our Authenticity Checker section above to confirm the exact SKU, alloy grade, manufacturing batch, and verified status.',
  },
  {
    id: 'faq-shipping',
    question: 'How fast do orders ship and what does freight cost?',
    answer:
      'Bottles, blanket hoodies, athletic apparel, kitchenware, appliances, and accessories ship within 24–48 hours with free standard shipping over $75. Architectural steel doors and prefab studio pods are crated to order with scheduled curbside freight or white-glove installation.',
  },
  {
    id: 'faq-security',
    question: 'How does MIA STEEL protect my account and transactions?',
    answer:
      'Cart prices and promo discounts are always verified strictly against the official product catalog, duplicate submissions are blocked automatically, passwords use salted browser hashing, and raw payment card numbers are never collected or stored in this browser.',
  },
  {
    id: 'faq-blanket-trial',
    question: 'How does the 30-night comfort trial on blanket hoodies work?',
    answer:
      'Sleep, lounge, or travel with our Oversized Sherpa Blanket Hoodie, Reversible Hoodie, or Weighted Blanket for 30 nights. If it is not the most comfortable piece you own, return it cleanly for a full refund or colorway exchange.',
  },
  {
    id: 'faq-steel-warranty',
    question: 'What warranty covers bottles, watches, apparel, and steel doors?',
    answer:
      'Vacuum flasks, tumblers, aluminum carry-ons, and adjustable dumbbells carry lifetime structural warranties. Steel doors carry 15–20 years, studio pods 25 years, cookware 10 years, watches 5 years, appliances 2 years, and apparel a 1-year stitch guarantee.',
  },
  {
    id: 'faq-promo',
    question: 'Do you offer bundle discounts or promo codes?',
    answer:
      'Use code FORGE10 or MIA10 for 10% off any order, FIT15 for 15% off over $120, WARM15 over $150, STEEL15 over $200, or MIAVIP20 for 20% off orders over $250.',
  },
];

export function formatMoney(amount: number): string {
  return `$${amount.toLocaleString('en-US', {
    minimumFractionDigits: amount % 1 === 0 ? 0 : 2,
    maximumFractionDigits: 2,
  })}`;
}
