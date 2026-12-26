export interface PromoRule {
  code: string;
  pct: number;
  minSubtotal: number;
  label: string;
  active: boolean;
}

export interface MarketingConfig {
  bannerEnabled: boolean;
  bannerText: string;
  bannerCode: string;
  bannerSecondaryCode: string;
  demoCardsEnabled: boolean;
  demoCardVisaEnabled: boolean;
  demoCardMastercardEnabled: boolean;
  promos: PromoRule[];
}

export const MARKETING_STORAGE_KEY = 'mia_steel_marketing_v1';

export const DEFAULT_MARKETING_CONFIG: MarketingConfig = {
  bannerEnabled: true,
  bannerText: 'Learning demo storefront · Try code',
  bannerCode: 'FORGE10',
  bannerSecondaryCode: 'MIAVIP20',
  demoCardsEnabled: true,
  demoCardVisaEnabled: true,
  demoCardMastercardEnabled: true,
  promos: [
    {
      code: 'FORGE10',
      pct: 10,
      minSubtotal: 0,
      label: '10% off your order',
      active: true,
    },
    {
      code: 'MIA10',
      pct: 10,
      minSubtotal: 0,
      label: '10% off your order',
      active: true,
    },
    {
      code: 'FIT15',
      pct: 15,
      minSubtotal: 120,
      label: '15% off orders over $120',
      active: true,
    },
    {
      code: 'WARM15',
      pct: 15,
      minSubtotal: 150,
      label: '15% off orders over $150',
      active: true,
    },
    {
      code: 'STEEL15',
      pct: 15,
      minSubtotal: 200,
      label: '15% off orders over $200',
      active: true,
    },
    {
      code: 'MIAVIP20',
      pct: 20,
      minSubtotal: 250,
      label: '20% VIP discount over $250',
      active: true,
    },
  ],
};

function sanitizePromoRule(raw: unknown): PromoRule | null {
  if (!raw || typeof raw !== 'object') return null;
  const r = raw as Record<string, unknown>;
  const code =
    typeof r.code === 'string'
      ? r.code.trim().toUpperCase().slice(0, 16)
      : '';
  if (!/^[A-Z0-9]{3,16}$/.test(code)) return null;
  const pct = Number(r.pct);
  if (!Number.isFinite(pct) || pct < 1 || pct > 50) return null;
  const minSubtotal = Number(r.minSubtotal);
  if (!Number.isFinite(minSubtotal) || minSubtotal < 0 || minSubtotal > 10000) {
    return null;
  }
  const label =
    typeof r.label === 'string' && r.label.trim()
      ? r.label.replace(/[\u0000-\u001F\u007F<>]/g, '').trim().slice(0, 80)
      : `${Math.round(pct)}% off${minSubtotal > 0 ? ` orders over $${Math.round(minSubtotal)}` : ' your order'}`;
  return {
    code,
    pct: Math.round(pct),
    minSubtotal: Math.round(minSubtotal),
    label,
    active: r.active !== false,
  };
}

export function loadMarketingConfig(): MarketingConfig {
  try {
    const raw = window.localStorage.getItem(MARKETING_STORAGE_KEY);
    if (!raw) return DEFAULT_MARKETING_CONFIG;
    const parsed = JSON.parse(raw) as Record<string, unknown>;
    if (!parsed || typeof parsed !== 'object') return DEFAULT_MARKETING_CONFIG;

    const promosRaw = Array.isArray(parsed.promos) ? parsed.promos : [];
    const seen = new Set<string>();
    const promos: PromoRule[] = [];
    for (const entry of promosRaw.slice(0, 24)) {
      const rule = sanitizePromoRule(entry);
      if (rule && !seen.has(rule.code)) {
        seen.add(rule.code);
        promos.push(rule);
      }
    }

    const bannerText =
      typeof parsed.bannerText === 'string' && parsed.bannerText.trim()
        ? parsed.bannerText.replace(/[\u0000-\u001F\u007F<>]/g, '').trim().slice(0, 120)
        : DEFAULT_MARKETING_CONFIG.bannerText;

    const bannerCode =
      typeof parsed.bannerCode === 'string'
        ? parsed.bannerCode.trim().toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 16)
        : DEFAULT_MARKETING_CONFIG.bannerCode;

    const bannerSecondaryCode =
      typeof parsed.bannerSecondaryCode === 'string'
        ? parsed.bannerSecondaryCode.trim().toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 16)
        : DEFAULT_MARKETING_CONFIG.bannerSecondaryCode;

    return {
      bannerEnabled: parsed.bannerEnabled !== false,
      bannerText,
      bannerCode,
      bannerSecondaryCode,
      demoCardsEnabled: parsed.demoCardsEnabled !== false,
      demoCardVisaEnabled: parsed.demoCardVisaEnabled !== false,
      demoCardMastercardEnabled: parsed.demoCardMastercardEnabled !== false,
      promos: promos.length > 0 ? promos : DEFAULT_MARKETING_CONFIG.promos,
    };
  } catch {
    return DEFAULT_MARKETING_CONFIG;
  }
}

export function saveMarketingConfig(config: MarketingConfig): void {
  try {
    window.localStorage.setItem(MARKETING_STORAGE_KEY, JSON.stringify(config));
  } catch {
    // ignore storage quota errors
  }
}

export function buildActivePromoRecord(
  config: MarketingConfig
): Record<string, { pct: number; minSubtotal: number; label: string }> {
  const out: Record<string, { pct: number; minSubtotal: number; label: string }> = {};
  for (const rule of config.promos) {
    if (!rule.active) continue;
    out[rule.code] = {
      pct: Math.min(50, Math.max(1, Math.round(rule.pct))),
      minSubtotal: Math.min(10000, Math.max(0, Math.round(rule.minSubtotal))),
      label: rule.label,
    };
  }
  return out;
}
