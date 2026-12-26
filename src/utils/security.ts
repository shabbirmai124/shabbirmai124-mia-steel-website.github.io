import {
  EXPRESS_SHIPPING_FEE,
  FLAT_SHIPPING_FEE,
  FREE_SHIPPING_THRESHOLD,
  FREIGHT_DELIVERY_FEE,
  PRODUCTS,
  getSafePromo,
} from '../data/products';
import type { BagItem, FinishId, Product, SavedOrder } from '../data/products';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_REGEX = /^[+\d\s().-]{7,24}$/;

export function sanitizeText(value: string, maxLength: number): string {
  return value
    .replace(/[\u0000-\u001F\u007F<>]/g, '')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, maxLength);
}

export function isValidEmail(email: string): boolean {
  return email.length <= 120 && EMAIL_REGEX.test(email);
}

export function isValidPhone(phone: string): boolean {
  if (!phone) return true;
  return phone.length <= 24 && PHONE_REGEX.test(phone);
}

function bytesToHex(bytes: Uint8Array): string {
  return Array.from(bytes)
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
}

export function generateSecureToken(prefix: string, byteLength = 8): string {
  const bytes = new Uint8Array(byteLength);
  if (typeof window !== 'undefined' && window.crypto?.getRandomValues) {
    window.crypto.getRandomValues(bytes);
    return `${prefix}-${bytesToHex(bytes).toUpperCase()}`;
  }
  throw new Error('Cryptographic random generator is unavailable.');
}

export function generateSecureOrderRef(): string {
  if (typeof window !== 'undefined' && window.crypto?.getRandomValues) {
    const buf = new Uint32Array(1);
    window.crypto.getRandomValues(buf);
    return `MS-${10000 + (buf[0] % 90000)}`;
  }
  throw new Error('Cryptographic random generator is unavailable.');
}

export async function sha256Hex(payload: string): Promise<string | null> {
  try {
    if (typeof window === 'undefined' || !window.crypto?.subtle) {
      return null;
    }
    const encoder = new TextEncoder();
    const data = encoder.encode(payload);
    const digest = await window.crypto.subtle.digest('SHA-256', data);
    return bytesToHex(new Uint8Array(digest));
  } catch {
    return null;
  }
}

export async function hashPasswordWithSalt(
  password: string,
  saltHex: string
): Promise<string | null> {
  return sha256Hex(`MIA_STEEL_PWD_V1::${saltHex}::${password}`);
}

export const PBKDF2_ITERATIONS = 150000;

export async function derivePasswordHashPBKDF2(
  password: string,
  saltHex: string,
  iterations = PBKDF2_ITERATIONS
): Promise<string | null> {
  try {
    if (typeof window === 'undefined' || !window.crypto?.subtle) {
      return null;
    }
    const encoder = new TextEncoder();
    const baseKey = await window.crypto.subtle.importKey(
      'raw',
      encoder.encode(password),
      'PBKDF2',
      false,
      ['deriveBits']
    );
    const derived = await window.crypto.subtle.deriveBits(
      {
        name: 'PBKDF2',
        salt: encoder.encode(`MIA_STEEL_PBKDF2_V2::${saltHex}`),
        iterations,
        hash: 'SHA-256',
      },
      baseKey,
      256
    );
    return bytesToHex(new Uint8Array(derived));
  } catch {
    return null;
  }
}

const COMMON_WEAK_PASSWORDS = new Set([
  'password123',
  'password123!',
  'qwerty12345',
  '1234567890',
  'admin12345',
  'welcome123',
  'letmein123',
  'miasteel123',
]);

export interface PasswordStrengthResult {
  score: 0 | 1 | 2 | 3 | 4;
  label: 'Too weak' | 'Weak' | 'Fair' | 'Good' | 'Strong';
  meetsRequirements: boolean;
  checks: {
    length: boolean;
    upper: boolean;
    lower: boolean;
    digit: boolean;
    symbol: boolean;
    notCommon: boolean;
  };
}

export function evaluatePasswordStrength(
  password: string
): PasswordStrengthResult {
  const length = password.length >= 10;
  const upper = /[A-Z]/.test(password);
  const lower = /[a-z]/.test(password);
  const digit = /\d/.test(password);
  const symbol = /[^A-Za-z0-9]/.test(password);
  const notCommon = !COMMON_WEAK_PASSWORDS.has(password.toLowerCase().trim());

  const passedCount = [length, upper, lower, digit, symbol].filter(Boolean).length;
  const meetsRequirements =
    length && upper && lower && digit && symbol && notCommon;

  let score: 0 | 1 | 2 | 3 | 4 = 0;
  if (!password) score = 0;
  else if (!notCommon || passedCount <= 2) score = 1;
  else if (passedCount === 3) score = 2;
  else if (passedCount === 4) score = 3;
  else score = 4;

  const labelMap: Record<
    0 | 1 | 2 | 3 | 4,
    'Too weak' | 'Weak' | 'Fair' | 'Good' | 'Strong'
  > = {
    0: 'Too weak',
    1: 'Weak',
    2: 'Fair',
    3: 'Good',
    4: 'Strong',
  };

  return {
    score,
    label: labelMap[score],
    meetsRequirements,
    checks: { length, upper, lower, digit, symbol, notCommon },
  };
}

export function timingSafeEqual(a: string, b: string): boolean {
  if (a.length !== b.length) return false;
  let mismatch = 0;
  for (let i = 0; i < a.length; i += 1) {
    mismatch |= a.charCodeAt(i) ^ b.charCodeAt(i);
  }
  return mismatch === 0;
}

export function sanitizeBagAgainstCatalog(bag: BagItem[]): BagItem[] {
  const verified: BagItem[] = [];
  const merged = new Map<string, BagItem>();

  for (const item of bag.slice(0, 50)) {
    if (!item || typeof item !== 'object') continue;
    const product = PRODUCTS.find((p) => p.id === item.productId);
    if (!product) continue;
    const variant = product.variants.find((v) => v.label === item.size);
    if (!variant) continue;
    if (typeof item.qty !== 'number' || !Number.isFinite(item.qty)) continue;

    const qty = Math.min(Math.max(Math.floor(item.qty), 1), 99);
    const finish: FinishId = product.finishes.includes(item.finish)
      ? item.finish
      : product.finishes[0];

    const lineKey = `${product.id}|${finish}|${variant.label}`;
    const existing = merged.get(lineKey);
    if (existing) {
      existing.qty = Math.min(existing.qty + qty, 99);
    } else {
      merged.set(lineKey, {
        productId: product.id,
        sku: product.sku,
        name: product.name,
        categoryLabel: product.categoryLabel,
        image: product.image,
        finish,
        size: variant.label,
        price: variant.price,
        qty,
        isFlaskCutout: product.isFlaskCutout,
        isFreight: product.isFreight,
      });
    }
  }

  for (const entry of merged.values()) {
    verified.push(entry);
  }
  return verified;
}

export interface VerifiedTotals {
  items: BagItem[];
  itemCount: number;
  subtotal: number;
  hasFreight: boolean;
  promoCode: string | null;
  promoPct: number;
  promoEligible: boolean;
  promoMinSubtotal: number;
  discount: number;
  shipping: number;
  remainingForFree: number;
  total: number;
}

export function verifyAndCalculateTotals(
  rawBag: BagItem[],
  appliedPromo: string | null,
  delivery: 'standard' | 'express' = 'standard'
): VerifiedTotals {
  const items = sanitizeBagAgainstCatalog(rawBag);
  const itemCount = items.reduce((sum, item) => sum + item.qty, 0);
  const subtotal = Math.round(
    items.reduce((sum, item) => sum + item.price * item.qty, 0)
  );
  const hasFreight = items.some((item) => Boolean(item.isFreight));

  const cleanedPromo = appliedPromo
    ? appliedPromo.trim().toUpperCase().slice(0, 16)
    : null;
  const promoDef = getSafePromo(cleanedPromo);
  const promoEligible = Boolean(promoDef && subtotal >= promoDef.minSubtotal);
  const rawDiscount =
    promoEligible && promoDef
      ? Math.round((subtotal * promoDef.pct) / 100)
      : 0;
  const discount = Math.min(Math.max(rawDiscount, 0), subtotal);

  const afterDiscount = Math.max(0, subtotal - discount);
  const shipping =
    subtotal <= 0
      ? 0
      : hasFreight
      ? FREIGHT_DELIVERY_FEE
      : delivery === 'express'
      ? EXPRESS_SHIPPING_FEE
      : afterDiscount >= FREE_SHIPPING_THRESHOLD
      ? 0
      : FLAT_SHIPPING_FEE;

  const remainingForFree = Math.max(0, FREE_SHIPPING_THRESHOLD - afterDiscount);
  const total = Math.max(0, afterDiscount + shipping);

  return {
    items,
    itemCount,
    subtotal,
    hasFreight,
    promoCode: promoDef ? cleanedPromo : null,
    promoPct: promoDef?.pct ?? 0,
    promoEligible,
    promoMinSubtotal: promoDef?.minSubtotal ?? 0,
    discount,
    shipping,
    remainingForFree,
    total,
  };
}

function canonicalizeItems(items: BagItem[]): string {
  return [...items]
    .map(
      (i) =>
        `${i.productId}|${i.sku}|${i.finish}|${i.size}|${i.qty}|${i.price}`
    )
    .sort()
    .join(';');
}

export async function computeCartDigest(
  items: BagItem[]
): Promise<string | null> {
  const payload = `MIA_STEEL_CART_V2::${canonicalizeItems(items)}`;
  return sha256Hex(payload);
}

export async function computeOrderReceiptHash(
  order: Omit<SavedOrder, 'receiptHash'>
): Promise<string | null> {
  const canonical = [
    'MIA_STEEL_ORDER_V2',
    order.orderRef,
    order.transactionId ?? '',
    order.idempotencyKey ?? '',
    order.createdAt,
    order.customerName,
    order.email,
    order.city,
    order.address,
    order.paymentMethod,
    order.deliveryMethod,
    String(order.subtotal),
    String(order.discount),
    String(order.shipping),
    String(order.total),
    canonicalizeItems(order.items),
  ].join('::');
  return sha256Hex(canonical);
}

export async function verifyOrderReceipt(
  order: SavedOrder
): Promise<'verified' | 'tampered' | 'legacy'> {
  if (!order.receiptHash) return 'legacy';
  const expected = await computeOrderReceiptHash({
    orderRef: order.orderRef,
    transactionId: order.transactionId,
    idempotencyKey: order.idempotencyKey,
    createdAt: order.createdAt,
    customerName: order.customerName,
    email: order.email,
    city: order.city,
    address: order.address,
    paymentMethod: order.paymentMethod,
    deliveryMethod: order.deliveryMethod,
    subtotal: order.subtotal,
    discount: order.discount,
    shipping: order.shipping,
    total: order.total,
    items: order.items,
    hashAlgorithm: order.hashAlgorithm,
  });
  if (!expected) return 'legacy';
  return timingSafeEqual(expected, order.receiptHash) ? 'verified' : 'tampered';
}

export interface AuthenticityResult {
  status: 'authentic' | 'unrecognized';
  normalizedCode: string;
  product?: Product;
  digest: string | null;
  batchDate: string;
  facility: string;
  materialCert: string;
}

export async function verifyProductSerial(
  rawCode: string
): Promise<AuthenticityResult> {
  const normalizedCode = sanitizeText(rawCode, 40).toUpperCase();
  const digest = await sha256Hex(`MIA_STEEL_AUTH_V2::${normalizedCode}`);

  const matched = PRODUCTS.find(
    (p) =>
      p.serialCode.toUpperCase() === normalizedCode ||
      p.sku.toUpperCase() === normalizedCode
  );

  if (matched) {
    return {
      status: 'authentic',
      normalizedCode,
      product: matched,
      digest,
      batchDate: '2026 · Q4 Certified Run',
      facility:
        matched.category === 'hoodies'
          ? 'Melbourne Textile Lab · AU-04'
          : matched.category === 'doors'
          ? 'Zurich Architectural Foundry · CH-02'
          : 'ISO-9001 Steel Works · AU-01',
      materialCert: matched.material,
    };
  }

  return {
    status: 'unrecognized',
    normalizedCode,
    digest,
    batchDate: 'Not found in official registry',
    facility: 'Unverified source',
    materialCert: 'No certificate attached',
  };
}
