import { useState } from 'react';
import type { FormEvent } from 'react';
import {
  B2B_TIERS,
  PRODUCTS,
  VAULT_DROPS,
  VIP_TIERS,
  formatMoney,
} from '../data/products';
import type { FinishId, Product } from '../data/products';
import {
  generateSecureToken,
  isValidEmail,
  sanitizeText,
} from '../utils/security';

export type EnterpriseTab = 'vault' | 'b2b' | 'vip';

interface EnterpriseSectionProps {
  activeTab: EnterpriseTab;
  onTabChange: (tab: EnterpriseTab) => void;
  onQuickView: (product: Product, finish: FinishId) => void;
  onQuickAdd: (product: Product, finish: FinishId, variantIndex: number) => void;
  onRequestQuote: (product: Product) => void;
  onNotify: (msg: string) => void;
}

const VIP_MEMBERSHIP_KEY = 'mia_steel_vip_tier_v1';

export function EnterpriseSection({
  activeTab,
  onTabChange,
  onQuickView,
  onQuickAdd,
  onRequestQuote,
  onNotify,
}: EnterpriseSectionProps) {

  // B2B Quote State
  const [bulkUnits, setBulkUnits] = useState<number>(100);
  const [company, setCompany] = useState<string>('');
  const [b2bEmail, setB2bEmail] = useState<string>('');
  const [b2bNotes, setB2bNotes] = useState<string>('');
  const [b2bError, setB2bError] = useState<string>('');
  const [b2bRef, setB2bRef] = useState<string>('');

  // VIP Club State
  const [joinedTier, setJoinedTier] = useState<string>(() => {
    try {
      return window.localStorage.getItem(VIP_MEMBERSHIP_KEY) ?? '';
    } catch {
      return '';
    }
  });

  // Affiliate State
  const [affName, setAffName] = useState<string>('');
  const [affEmail, setAffEmail] = useState<string>('');
  const [affChannel, setAffChannel] = useState<string>('');
  const [affError, setAffError] = useState<string>('');
  const [affRef, setAffRef] = useState<string>('');

  const dropItems = VAULT_DROPS.map((drop) => ({
    ...drop,
    product: PRODUCTS.find((p) => p.id === drop.productId),
  })).filter(
    (entry): entry is typeof entry & { product: Product } =>
      Boolean(entry.product)
  );

  const estimatedTier =
    bulkUnits >= 500
      ? { label: 'Empire · Custom Factory', pct: 44, terms: 'Net-45 + global freight' }
      : bulkUnits >= 100
      ? { label: 'Studio · Trade Partner', pct: 38, terms: 'Net-30 approved credit' }
      : { label: 'Stockist · Wholesale Starter', pct: 28, terms: 'Prepaid · 14-day dispatch' };

  const estimatedWholesaleUnit = Math.round(48 * (1 - estimatedTier.pct / 100));
  const estimatedOrderValue = estimatedWholesaleUnit * bulkUnits;

  const handleB2bSubmit = (e: FormEvent) => {
    e.preventDefault();
    const cleanCompany = sanitizeText(company, 100);
    const cleanEmail = sanitizeText(b2bEmail, 120);
    const cleanNotes = sanitizeText(b2bNotes, 320);

    if (cleanCompany.length < 2) {
      setB2bError('Please enter your company, studio, or hotel name.');
      return;
    }
    if (!isValidEmail(cleanEmail)) {
      setB2bError('Please enter a valid business email address.');
      return;
    }

    let ref = 'B2B-2026';
    try {
      ref = generateSecureToken('B2B', 4);
    } catch {
      ref = `B2B-${Date.now().toString().slice(-6)}`;
    }
    setB2bError('');
    setB2bRef(ref);
    setCompany('');
    setB2bEmail('');
    setB2bNotes(cleanNotes ? '' : '');
    onNotify(`Wholesale inquiry ${ref} logged for ${cleanCompany}.`);
  };

  const handleJoinVip = (tierName: string) => {
    setJoinedTier(tierName);
    try {
      window.localStorage.setItem(VIP_MEMBERSHIP_KEY, tierName);
    } catch {
      // ignore storage errors
    }
    onNotify(
      tierName === 'Sovereign'
        ? 'Sovereign VIP reserved. Use code MIAVIP20 on orders over $250.'
        : tierName === 'Obsidian'
        ? 'Obsidian VIP reserved. Early Vault Drop access unlocked.'
        : 'Silver Club activated. Use code FORGE10 for 10% off.'
    );
  };

  const handleAffiliateSubmit = (e: FormEvent) => {
    e.preventDefault();
    const cleanName = sanitizeText(affName, 80);
    const cleanEmail = sanitizeText(affEmail, 120);
    const cleanChannel = sanitizeText(affChannel, 120);

    if (cleanName.length < 2) {
      setAffError('Please enter your name or brand handle.');
      return;
    }
    if (!isValidEmail(cleanEmail)) {
      setAffError('Please enter a valid email address.');
      return;
    }
    if (cleanChannel.length < 3) {
      setAffError('Share your primary channel, portfolio, or store URL.');
      return;
    }

    let ref = 'AFF-2026';
    try {
      ref = generateSecureToken('AFF', 4);
    } catch {
      ref = `AFF-${Date.now().toString().slice(-6)}`;
    }
    setAffError('');
    setAffRef(ref);
    setAffName('');
    setAffEmail('');
    setAffChannel('');
    onNotify(`Creator application ${ref} received. Welcome to MIA STEEL.`);
  };

  return (
    <div id="vault" className="enterprise-band fx-section fx-foundry">
      <div className="container enterprise-hub-top">
        <div className="chapter-divider is-dark">
          <span className="chapter-num">07</span>
          <span className="chapter-rule" aria-hidden="true" />
          <span className="chapter-tag">Foundry Hub · Business &amp; Drops</span>
        </div>

        <div className="enterprise-tab-bar" role="tablist" aria-label="Business divisions">
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'vault'}
            className={`enterprise-tab-btn${activeTab === 'vault' ? ' is-active' : ''}`}
            onClick={() => onTabChange('vault')}
          >
            <span>01</span> Vault Drops
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'b2b'}
            className={`enterprise-tab-btn${activeTab === 'b2b' ? ' is-active' : ''}`}
            onClick={() => onTabChange('b2b')}
          >
            <span>02</span> Wholesale &amp; B2B
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'vip'}
            className={`enterprise-tab-btn${activeTab === 'vip' ? ' is-active' : ''}`}
            onClick={() => onTabChange('vip')}
          >
            <span>03</span> VIP Club &amp; Creators
          </button>
        </div>
      </div>

      {/* VAULT DROPS */}
      <section className={`vault-section fx-panel${activeTab === 'vault' ? ' is-active' : ''}`} hidden={activeTab !== 'vault'}>
        <div className="container">
          <div className="vault-header">
            <div>
              <p className="enterprise-kicker">Limited Release · Preview Lineup</p>
              <h2 className="enterprise-title">The Vault Drops.</h2>
              <p className="enterprise-sub">
                Small-batch forged editions planned for seasonal release. Stock
                bars below show illustrative preview allocations — not live
                warehouse counts.
              </p>
            </div>
            <div className="vault-countdown" aria-label="Batch preview notice">
              <span className="vault-countdown-label">Release status</span>
              <p className="vault-honest-status">
                Preview batch · No live countdown or artificial scarcity
              </p>
            </div>
          </div>

          <div className="vault-grid">
            {dropItems.map(({ product, dropLabel, totalUnits, remainingUnits }) => {
              const variant = product.variants[product.defaultVariantIndex];
              const pctRemaining = Math.max(
                4,
                Math.round((remainingUnits / totalUnits) * 100)
              );
              const finish = product.finishes[0];
              return (
                <article key={product.id} className="vault-card">
                  <div className="vault-media">
                    <img
                      src={product.image}
                      alt={product.imageAlt}
                      loading="lazy"
                      decoding="async"
                      referrerPolicy="no-referrer"
                    />
                    <span className="vault-drop-tag">{dropLabel}</span>
                  </div>
                  <div className="vault-body">
                    <div className="vault-title-row">
                      <h3>{product.name}</h3>
                      <span className="vault-price">{formatMoney(variant.price)}</span>
                    </div>
                    <p className="vault-desc">{product.shortDesc}</p>
                    <div className="vault-stock-wrap">
                      <div className="vault-stock-labels">
                        <span>
                          Sample allocation: {remainingUnits} of {totalUnits}
                        </span>
                        <span>{pctRemaining}% shown</span>
                      </div>
                      <div className="vault-stock-track" aria-hidden="true">
                        <div
                          className="vault-stock-fill"
                          style={{ width: `${pctRemaining}%` }}
                        />
                      </div>
                    </div>
                    <div className="vault-actions">
                      {product.isQuoteOnly ? (
                        <button
                          type="button"
                          className="btn enterprise-btn-primary btn-sm"
                          onClick={() => onRequestQuote(product)}
                        >
                          Reserve Quote
                        </button>
                      ) : (
                        <button
                          type="button"
                          className="btn enterprise-btn-primary btn-sm"
                          onClick={() =>
                            onQuickAdd(
                              product,
                              finish,
                              product.defaultVariantIndex
                            )
                          }
                        >
                          Claim Piece
                        </button>
                      )}
                      <button
                        type="button"
                        className="btn enterprise-btn-ghost btn-sm"
                        onClick={() => onQuickView(product, finish)}
                      >
                        Inspect
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* B2B WHOLESALE & ARCHITECTURAL DESK */}
      <section
        id="wholesale"
        className={`wholesale-section fx-panel${activeTab === 'b2b' ? ' is-active' : ''}`}
        hidden={activeTab !== 'b2b'}
      >
        <div className="container">
          <div className="wholesale-grid">
            <div className="wholesale-info">
              <p className="enterprise-kicker">B2B &amp; Trade Program</p>
              <h2 className="enterprise-title">
                Built for hotels, gyms &amp; architects.
              </h2>
              <p className="enterprise-sub">
                Bulk corporate gifting, custom laser-etched drinkware, hospitality
                kitchen supply, and architectural steel door contracts at direct
                factory tiers.
              </p>

              <div className="b2b-tier-list">
                {B2B_TIERS.map((tier) => (
                  <article key={tier.name} className="b2b-tier-card">
                    <div className="b2b-tier-top">
                      <h3>{tier.name}</h3>
                      <span className="b2b-moq">{tier.moq}</span>
                    </div>
                    <p className="b2b-discount">{tier.discount}</p>
                    <p className="b2b-meta">
                      {tier.terms} · {tier.perks}
                    </p>
                  </article>
                ))}
              </div>
            </div>

            <div className="wholesale-form-card">
              <h3 className="enterprise-card-title">
                Wholesale Quote &amp; Bulk Estimator
              </h3>

              <div className="bulk-estimator">
                <div className="bulk-est-head">
                  <span>Select quantity tier (units)</span>
                  <strong>{bulkUnits} units</strong>
                </div>
                <div className="bulk-btn-row">
                  {[25, 100, 250, 500].map((qty) => (
                    <button
                      key={qty}
                      type="button"
                      className={`bulk-chip${bulkUnits === qty ? ' is-active' : ''}`}
                      onClick={() => setBulkUnits(qty)}
                    >
                      {qty}+
                    </button>
                  ))}
                </div>
                <div className="bulk-est-summary">
                  <div>
                    <span className="bulk-est-label">Assigned Tier</span>
                    <strong>{estimatedTier.label}</strong>
                  </div>
                  <div>
                    <span className="bulk-est-label">Est. Flask / Tumbler Batch</span>
                    <strong>{formatMoney(estimatedOrderValue)}</strong>
                  </div>
                </div>
                <p className="bulk-est-terms">
                  {estimatedTier.terms} · Save approx. {estimatedTier.pct}% vs retail
                </p>
              </div>

              {b2bRef ? (
                <div className="enterprise-confirm">
                  <strong>Preview inquiry saved · Ref {b2bRef}</strong>
                  <p>
                    This storefront runs locally right now — your reference ID is
                    ready to share with a live sales desk once email/backend
                    delivery is connected.
                  </p>
                  <button
                    type="button"
                    className="btn enterprise-btn-ghost btn-sm"
                    onClick={() => setB2bRef('')}
                  >
                    Submit another inquiry
                  </button>
                </div>
              ) : (
                <form className="enterprise-form" onSubmit={handleB2bSubmit} noValidate>
                  <label className="enterprise-field">
                    <span>Company / Studio Name</span>
                    <input
                      type="text"
                      maxLength={100}
                      value={company}
                      onChange={(e) => setCompany(e.target.value)}
                      placeholder="Meridian Hospitality Group"
                      required
                    />
                  </label>
                  <label className="enterprise-field">
                    <span>Business Email</span>
                    <input
                      type="email"
                      maxLength={120}
                      value={b2bEmail}
                      onChange={(e) => setB2bEmail(e.target.value)}
                      placeholder="procurement@company.com"
                      required
                    />
                  </label>
                  <label className="enterprise-field">
                    <span>Project Scope &amp; Products</span>
                    <textarea
                      rows={3}
                      maxLength={320}
                      value={b2bNotes}
                      onChange={(e) => setB2bNotes(e.target.value)}
                      placeholder="e.g. 200 custom engraved 40oz tumblers + 4 pivot doors"
                    />
                  </label>
                  {b2bError ? (
                    <p className="enterprise-error" role="alert">
                      {b2bError}
                    </p>
                  ) : null}
                  <button
                    type="submit"
                    className="btn enterprise-btn-primary btn-full"
                  >
                    Request Wholesale Quote
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* VIP MEMBERSHIP CLUB + CREATOR / AFFILIATE PROGRAM */}
      <section
        id="vip"
        className={`vip-section fx-panel${activeTab === 'vip' ? ' is-active' : ''}`}
        hidden={activeTab !== 'vip'}
      >
        <div className="container">
          <div className="vip-header">
            <p className="enterprise-kicker">Membership &amp; Partnerships</p>
            <h2 className="enterprise-title">MIA STEEL Members Club.</h2>
            <p className="enterprise-sub">
              Unlock priority Vault Drops, direct concierge access for doors &amp;
              prefab pods, and preferred annual pricing.
            </p>
          </div>

          <div className="vip-tier-grid">
            {VIP_TIERS.map((tier) => {
              const isJoined = joinedTier === tier.name;
              return (
                <article
                  key={tier.name}
                  className={`vip-card${tier.featured ? ' is-featured' : ''}`}
                >
                  <div className="vip-card-head">
                    <span className="vip-tier-name">{tier.name}</span>
                    {tier.featured ? (
                      <span className="vip-popular-tag">Most Popular</span>
                    ) : null}
                  </div>
                  <p className="vip-price">{tier.price}</p>
                  <ul className="vip-perks">
                    {tier.perks.map((perk) => (
                      <li key={perk}>{perk}</li>
                    ))}
                  </ul>
                  <button
                    type="button"
                    className={`btn btn-full btn-sm ${
                      tier.featured
                        ? 'enterprise-btn-primary'
                        : 'enterprise-btn-ghost'
                    }`}
                    onClick={() => handleJoinVip(tier.name)}
                  >
                    {isJoined ? `${tier.name} Active` : `Select ${tier.name}`}
                  </button>
                </article>
              );
            })}
          </div>

          <div className="affiliate-panel">
            <div className="affiliate-copy">
              <p className="enterprise-kicker">Creator &amp; Affiliate Desk</p>
              <h3>Earn 12%–18% commission on every referral.</h3>
              <p>
                Built for architects, strength coaches, home-design creators, and
                reviewers. Receive custom trackable links, early product seeding,
                and monthly direct payouts.
              </p>
            </div>
            {affRef ? (
              <div className="enterprise-confirm affiliate-confirm">
                <strong>Preview application saved · Ref {affRef}</strong>
                <p>
                  Recorded in this browser preview. Connect a backend service to
                  route live partner applications and payouts.
                </p>
              </div>
            ) : (
              <form
                className="affiliate-form"
                onSubmit={handleAffiliateSubmit}
                noValidate
              >
                <input
                  type="text"
                  maxLength={80}
                  value={affName}
                  onChange={(e) => setAffName(e.target.value)}
                  placeholder="Your name or handle"
                  aria-label="Creator name or handle"
                />
                <input
                  type="email"
                  maxLength={120}
                  value={affEmail}
                  onChange={(e) => setAffEmail(e.target.value)}
                  placeholder="Email address"
                  aria-label="Creator email address"
                />
                <input
                  type="text"
                  maxLength={120}
                  value={affChannel}
                  onChange={(e) => setAffChannel(e.target.value)}
                  placeholder="Primary channel or website URL"
                  aria-label="Channel or website URL"
                />
                <button
                  type="submit"
                  className="btn enterprise-btn-primary btn-sm"
                >
                  Apply Now
                </button>
                {affError ? (
                  <p className="enterprise-error affiliate-err" role="alert">
                    {affError}
                  </p>
                ) : null}
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
