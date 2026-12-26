import type { CategoryId, FinishId, Product, ProductVariant } from './products';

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

interface Blueprint {
  category: Exclude<CategoryId, 'all'>;
  categoryLabel: string;
  skuPrefix: string;
  images: string[];
  material: string;
  warranty: string;
  leadTime: string;
  finishes: FinishId[];
  basePrice: number;
  priceStep: number;
  isQuoteOnly?: boolean;
  isFreight?: boolean;
  editions: string[];
  archetypes: string[];
  variantBuilder: (price: number) => ProductVariant[];
  specs: { label: string; value: string }[];
}

const BLUEPRINTS: Blueprint[] = [
  {
    category: 'bottles',
    categoryLabel: 'Bottles',
    skuPrefix: 'DRK',
    images: [apexPureHeroImg, apexPureBundleImg, quencher40Img, adventureJugImg, coffeeTumblerImg, uvSmartBottleImg],
    material: '18/8 Vacuum Stainless',
    warranty: 'Lifetime steel warranty',
    leadTime: 'Ships in 24 hrs',
    finishes: ['sage', 'basalt', 'glacier', 'sand', 'slate'],
    basePrice: 28,
    priceStep: 7,
    editions: ['Alpine', 'Summit', 'Nordic', 'Aero'],
    archetypes: [
      'Filtered Travel Flask',
      'Quencher Handle Tumbler',
      'Wide-Mouth Gym Bottle',
      'Barista Thermal Cup',
      'UV-C Smart Hydration Bottle',
      'Expedition Growler Jug',
    ],
    variantBuilder: (price) => [
      { label: '20 oz / 600 ml', price, weight: '310 g' },
      { label: '32 oz / 950 ml', price: price + 8, weight: '440 g' },
      { label: '40 oz / 1.2 L', price: price + 16, weight: '560 g' },
    ],
    specs: [
      { label: 'Alloy Grade', value: '18/8 food-grade stainless' },
      { label: 'Insulation', value: 'Double-wall vacuum copper line' },
      { label: 'Target Rating', value: '24h cold / 12h hot' },
      { label: 'Finish', value: 'Chip-resistant matte powder coat' },
    ],
  },
  {
    category: 'hoodies',
    categoryLabel: 'Hoodies',
    skuPrefix: 'HDY',
    images: [hoodieBlanketImg, reversibleHoodieImg, merinoThrowImg, weightedBlanketImg, campBlanketImg],
    material: 'Plush Sherpa · Brushed Fleece',
    warranty: '30-night comfort trial concept',
    leadTime: 'Ships in 24 hrs',
    finishes: ['sand', 'sage', 'basalt', 'slate', 'ember'],
    basePrice: 68,
    priceStep: 9,
    editions: ['Cloud', 'Fireside', 'Thermal', 'Merino'],
    archetypes: [
      'Oversized Blanket Hoodie',
      'Reversible Lounge Hoodie',
      'Weighted Rest Blanket',
      'Travel Throw Wrap',
      'All-Weather Camp Blanket',
      'Zip-Front Sherpa Poncho',
    ],
    variantBuilder: (price) => [
      { label: 'Regular Fit', price, weight: '1.15 kg' },
      { label: 'Oversized XL', price: price + 12, weight: '1.38 kg' },
    ],
    specs: [
      { label: 'Interior', value: 'High-pile vegan sherpa fleece' },
      { label: 'Outer Shell', value: 'Soft brushed mineral flannel' },
      { label: 'Care', value: 'Cold machine wash, air dry' },
      { label: 'Pocket', value: 'Deep insulated front pouch' },
    ],
  },
  {
    category: 'apparel',
    categoryLabel: 'Apparel',
    skuPrefix: 'FIT',
    images: [compressionTeeImg, sculptLeggingsImg, pumpHoodieImg, trainingShortsImg, joggersImg, sportsBraImg, zipJacketImg, muscleTankImg, flaredLeggingsImg, gymDuffleImg, liftingBeltImg, liftingStrapsImg],
    material: 'Seamless Nylon · 500 GSM Cotton',
    warranty: '1-year stitch guarantee',
    leadTime: 'Ships in 24 hrs',
    finishes: ['basalt', 'sage', 'slate', 'sand', 'ember'],
    basePrice: 34,
    priceStep: 8,
    editions: ['Apex', 'Vital', 'Shadow', 'Form'],
    archetypes: [
      'Compression Training Tee',
      'Ribbed Sculpt Leggings',
      'Flared Studio Leggings',
      'Heavyweight Pump Hoodie',
      'Cropped Zip Warmup Jacket',
      'Muscle Lifting Tank',
      'Tapered Tech Joggers',
    ],
    variantBuilder: (price) => [
      { label: 'XS', price, weight: '185 g' },
      { label: 'S', price, weight: '198 g' },
      { label: 'M', price, weight: '210 g' },
      { label: 'L', price, weight: '225 g' },
      { label: 'XL', price, weight: '240 g' },
    ],
    specs: [
      { label: 'Stretch Spec', value: '4-way seamless recovery knit' },
      { label: 'Opacity Goal', value: 'Zero-sheer matte weave' },
      { label: 'Seams', value: 'Low-friction flatlock finish' },
      { label: 'Care', value: 'Cold wash inside out' },
    ],
  },
  {
    category: 'lounge',
    categoryLabel: 'Lounge & Beauty',
    skuPrefix: 'LNG',
    images: [sculptBodysuitImg, ledMaskImg, sportsBraImg, sculptLeggingsImg, merinoThrowImg],
    material: 'Modal Blend · Brushed Alloy',
    warranty: '1-year craftsmanship guarantee',
    leadTime: 'Ships in 24 hrs',
    finishes: ['sand', 'sage', 'basalt', 'ember'],
    basePrice: 44,
    priceStep: 12,
    editions: ['Calm', 'Studio', 'Halo', 'Soft'],
    archetypes: [
      'Contour Seamless Bodysuit',
      'Modal Second-Skin Set',
      'Wireless Everyday Bra',
      'LED Facial Recovery Mask',
      'Ribbed Lounge Cardigan',
    ],
    variantBuilder: (price) => [
      { label: 'S / Regular', price },
      { label: 'M / Regular', price },
      { label: 'L / Tall', price: price + 4 },
    ],
    specs: [
      { label: 'Touch', value: 'Ultra-soft matte brushed feel' },
      { label: 'Breathability', value: 'All-day moisture balance' },
      { label: 'Support', value: 'Wire-free molded comfort' },
      { label: 'Packaging', value: 'Recyclable mineral gift box' },
    ],
  },
  {
    category: 'recovery',
    categoryLabel: 'Recovery & Pods',
    skuPrefix: 'REC',
    images: [dumbbellsImg, coldPlungeImg, massagerImg, tinyPodImg],
    material: 'Knurled 304 Steel · Structural Frame',
    warranty: '3-year structural warranty',
    leadTime: 'Ships in 2–5 days',
    finishes: ['basalt', 'glacier', 'sage', 'slate'],
    basePrice: 145,
    priceStep: 65,
    editions: ['Pro', 'Kinetic', 'Lab', 'Studio'],
    archetypes: [
      'Knurled Dumbbell Set',
      'Percussion Recovery Tool',
      'Insulated Ice Bath Tub',
      'Barbell Collar & Rack Kit',
      'Modular Recovery Pod',
    ],
    variantBuilder: (price) => [
      { label: 'Standard Spec', price },
      { label: 'Studio Heavy Spec', price: price + 45 },
    ],
    specs: [
      { label: 'Frame Grade', value: 'Reinforced 304 stainless steel' },
      { label: 'Grip Surface', value: 'Precision diamond knurling' },
      { label: 'Environment', value: 'Indoor & covered patio ready' },
      { label: 'Service', value: 'Replaceable wear components' },
    ],
  },
  {
    category: 'kitchen',
    categoryLabel: 'Kitchen',
    skuPrefix: 'KIT',
    images: [saucepanImg, cookwareSetImg, damascusKnifeImg, tiffinImg, utensilSetImg],
    material: '5-Ply Clad Steel · Damascus',
    warranty: 'Lifetime cookware target',
    leadTime: 'Ships in 1–2 days',
    finishes: ['glacier', 'basalt', 'sage'],
    basePrice: 48,
    priceStep: 22,
    editions: ['Heritage', 'Chef', 'Atelier', 'Forge'],
    archetypes: [
      'Tri-Ply Induction Saucepan',
      'Damascus Prep Knife',
      'Insulated Bento Tiffin',
      'Forged Utensil Rack',
      'Nesting Steel Mixing Set',
      'Heavy-Gauge Skillet Pan',
    ],
    variantBuilder: (price) => [
      { label: 'Compact / 20 cm', price },
      { label: 'Standard / 26 cm', price: price + 18 },
      { label: 'Chef / 30 cm', price: price + 34 },
    ],
    specs: [
      { label: 'Cooktop Ready', value: 'Induction, gas, ceramic & oven' },
      { label: 'Core Material', value: 'Bonded aluminum heat layer' },
      { label: 'Surface', value: 'PFOA-free raw satin steel' },
      { label: 'Cleaning', value: 'Dishwasher-safe construction' },
    ],
  },
  {
    category: 'appliances',
    categoryLabel: 'Appliances',
    skuPrefix: 'APP',
    images: [espressoMachineImg, kettleImg, grinderImg, toasterImg, blenderImg, airFryerImg],
    material: 'Brushed 304 Steel Housing',
    warranty: '2-year electronics warranty',
    leadTime: 'Ships in 1–3 days',
    finishes: ['glacier', 'basalt', 'slate'],
    basePrice: 89,
    priceStep: 38,
    editions: ['Barista', 'Precision', 'Series II', 'Matte'],
    archetypes: [
      'Gooseneck Electric Kettle',
      'Conical Burr Grinder',
      'Brushed Steel Toaster',
      'Dual-Boiler Espresso Unit',
      'Countertop Vacuum Blender',
      'Dual-Zone Steel Air Fryer',
    ],
    variantBuilder: (price) => [
      { label: '110V–120V (US/CA)', price },
      { label: '220V–240V (EU/UK/AU)', price: price + 10 },
    ],
    specs: [
      { label: 'Body', value: 'Zero-plastic exterior steel shell' },
      { label: 'Controls', value: 'Precision PID / tactile dial' },
      { label: 'Power Safety', value: 'Auto shut-off thermal limiter' },
      { label: 'Cord', value: 'Detachable braided lead' },
    ],
  },
  {
    category: 'doors',
    categoryLabel: 'Doors & Security',
    skuPrefix: 'DOR',
    images: [pivotDoorImg, glassDoorImg, doubleDoorImg, gatePanelImg, smartSafeImg],
    material: '12-Gauge Galvanized Steel',
    warranty: '10-year structural warranty',
    leadTime: 'Built to order (6–8 wks)',
    finishes: ['basalt', 'slate', 'glacier', 'sage'],
    basePrice: 1890,
    priceStep: 520,
    isQuoteOnly: true,
    isFreight: true,
    editions: ['Sovereign', 'Monolith', 'Villa', 'Bastion'],
    archetypes: [
      'Oversized Pivot Entry Door',
      'Fluted Glass Sliding Door',
      'Double Security French Door',
      'Laser-Cut Steel Gate Panel',
      'Biometric Smart Vault Safe',
      'Thermal-Break Entry Frame',
    ],
    variantBuilder: (price) => [
      { label: 'Standard Architectural', price },
      { label: 'Custom Oversized Spec', price: price + 640 },
    ],
    specs: [
      { label: 'Core Frame', value: 'Heavy-gauge welded steel' },
      { label: 'Thermal Break', value: 'Insulated multi-chamber seal' },
      { label: 'Lock Prep', value: 'Multi-point mortise / smart ready' },
      { label: 'Delivery', value: 'Custom crated freight quote' },
    ],
  },
  {
    category: 'tech',
    categoryLabel: 'Desk & Tech',
    skuPrefix: 'TEC',
    images: [techKeyboardImg, techMouseImg, techMonitorRiserImg, techLaptopStandImg, techUsbcHubImg, techLightbarImg, deskOrganizerImg],
    material: 'CNC 6063 Aluminum · Steel',
    warranty: '2-year hardware warranty',
    leadTime: 'Ships in 24 hrs',
    finishes: ['basalt', 'glacier', 'slate', 'sage'],
    basePrice: 64,
    priceStep: 19,
    editions: ['Core', 'Studio', 'Mono', 'Pro'],
    archetypes: [
      'Mechanical Keyboard Kit',
      'Wireless Aluminum Mouse',
      'Monitor Riser Shelf',
      'Folding Laptop Stand',
      'Thunderbolt USB-C Dock',
      'LED Monitor Light Bar',
      'Wool-Felt Desk Pad',
      'Machined Cable Tray',
    ],
    variantBuilder: (price) => [
      { label: 'Standard Edition', price },
      { label: 'Pro Braided Bundle', price: price + 28 },
    ],
    specs: [
      { label: 'Machining', value: 'Bead-blasted CNC 6063 aluminum' },
      { label: 'Grip Base', value: 'Recessed non-slip matte silicone' },
      { label: 'Compatibility', value: 'macOS, Windows & Linux ready' },
      { label: 'Finish', value: 'Fingerprint-resistant anodizing' },
    ],
  },
  {
    category: 'accessories',
    categoryLabel: 'Luxury & Bundles',
    skuPrefix: 'LUX',
    images: [steelWatchImg, steelSunglassesImg, steelJewelryImg, titaniumRingImg, cabinLuggageImg, accessoriesKitImg, deskOrganizerImg],
    material: '316L Steel · Grade-5 Titanium',
    warranty: '2-year craftsmanship warranty',
    leadTime: 'Ships in 1–2 days',
    finishes: ['glacier', 'basalt', 'slate', 'sand'],
    basePrice: 58,
    priceStep: 32,
    editions: ['Atelier', 'Chrono', 'Nomad', 'Reserve'],
    archetypes: [
      'Automatic Steel Watch',
      'Titanium Aviator Eyewear',
      'Minimalist Link Bracelet',
      'Brushed Titanium Signet',
      'Aluminum Cabin Carry-On',
      'Machined Desk Carry Kit',
      'Everyday Travel Organizer',
    ],
    variantBuilder: (price) => [
      { label: 'Standard Edition', price },
      { label: 'Collector Box Set', price: price + 35 },
    ],
    specs: [
      { label: 'Alloy', value: 'Hypoallergenic 316L / Grade-5 Ti' },
      { label: 'Finish', value: 'Hand-brushed satin bevels' },
      { label: 'Presentation', value: 'Hard matte archival case' },
      { label: 'Serial', value: 'Sample ID printed per unit' },
    ],
  },
];

function buildExpandedCatalog(): Product[] {
  const output: Product[] = [];
  let globalIdx = 1;

  for (const bp of BLUEPRINTS) {
    let localCount = 0;
    for (const edition of bp.editions) {
      for (const archetype of bp.archetypes) {
        const idx = localCount;
        localCount += 1;
        const price = bp.basePrice + (idx % 6) * bp.priceStep;
        const compareAt = Math.round(price * 1.18);
        const skuNum = 200 + globalIdx;
        const sku = `MS-${bp.skuPrefix}-${skuNum}`;
        const slug = `${bp.category}-${edition}-${archetype}`
          .toLowerCase()
          .replace(/[^a-z0-9]+/g, '-')
          .replace(/^-|-$/g, '');
        const img = bp.images[idx % bp.images.length];
        const rating = Number((4.6 + ((globalIdx * 7) % 5) * 0.1).toFixed(1));
        const reviewCount = 24 + ((globalIdx * 37) % 340);
        const isNew = globalIdx % 5 === 0;

        output.push({
          id: `${slug}-${skuNum}`,
          sku,
          serialCode: `MIA-2026-${bp.skuPrefix}${skuNum}-S${idx % 9}`,
          name: `${edition} ${archetype}`,
          category: bp.category,
          categoryLabel: bp.categoryLabel,
          shortDesc: `${edition} edition engineered with ${bp.material.toLowerCase()} for calm daily use.`,
          description: `Part of the MIA STEEL ${bp.categoryLabel} catalog. The ${edition} ${archetype} combines durable ${bp.material.toLowerCase()} specifications with our restrained mineral finish system. Pricing, ratings, and stock notes shown here are illustrative preview data.`,
          material: bp.material,
          image: img,
          imageAlt: `${edition} ${archetype} in minimalist studio light`,
          rating: Math.min(5, rating),
          reviewCount,
          compareAtPrice: compareAt,
          badge: bp.isQuoteOnly ? 'Custom Quote' : isNew ? 'Catalog New' : undefined,
          isNew,
          inStock: globalIdx % 17 !== 0,
          leadTime: bp.leadTime,
          warranty: bp.warranty,
          finishes: bp.finishes,
          defaultVariantIndex: 0,
          variants: bp.variantBuilder(price),
          specs: bp.specs,
          isQuoteOnly: bp.isQuoteOnly,
          isFreight: bp.isFreight,
        });
        globalIdx += 1;
      }
    }
  }

  return output;
}

export const EXPANDED_CATALOG_PRODUCTS: Product[] = buildExpandedCatalog();
