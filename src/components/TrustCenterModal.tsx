import { useEffect } from 'react';

export type TrustTab = 'privacy' | 'terms' | 'refund' | 'shipping' | 'security';

interface TrustCenterModalProps {
  open: boolean;
  activeTab: TrustTab;
  onTabChange: (tab: TrustTab) => void;
  onClose: () => void;
}

const TABS: { id: TrustTab; label: string; title: string }[] = [
  { id: 'security', label: 'Data Protection', title: 'Data Protection & Security' },
  { id: 'privacy', label: 'Privacy Policy', title: 'Privacy Policy' },
  { id: 'terms', label: 'Terms of Service', title: 'Terms of Service' },
  { id: 'refund', label: 'Refund Policy', title: 'Refund & 30-Night Trial' },
  { id: 'shipping', label: 'Shipping Policy', title: 'Shipping & Freight Policy' },
];

export function TrustCenterModal({
  open,
  activeTab,
  onTabChange,
  onClose,
}: TrustCenterModalProps) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  const current = TABS.find((t) => t.id === activeTab) ?? TABS[0];

  return (
    <div
      className="modal-backdrop is-open"
      role="presentation"
      onClick={onClose}
    >
      <div
        className="checkout-modal trust-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="trust-modal-title"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="checkout-modal-header">
          <div>
            <p className="section-kicker">Official MIA STEEL Trust Center</p>
            <h2 id="trust-modal-title" className="checkout-title">
              {current.title}
            </h2>
          </div>
          <button
            type="button"
            className="icon-btn"
            aria-label="Close Trust Center"
            onClick={onClose}
          >
            <svg width="18" height="18" viewBox="0 0 256 256" fill="none" aria-hidden="true">
              <line x1="200" y1="56" x2="56" y2="200" stroke="currentColor" strokeWidth="20" strokeLinecap="round" />
              <line x1="200" y1="200" x2="56" y2="56" stroke="currentColor" strokeWidth="20" strokeLinecap="round" />
            </svg>
          </button>
        </div>

        <div className="trust-tabs" role="tablist" aria-label="Trust center policies">
          {TABS.map((tab) => (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={activeTab === tab.id}
              className={`catalog-tab${activeTab === tab.id ? ' is-active' : ''}`}
              onClick={() => onTabChange(tab.id)}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="trust-content">
          {activeTab === 'security' ? (
            <>
              <p>
                MIA STEEL uses defense-in-depth protections designed for modern
                direct-to-consumer e-commerce:
              </p>
              <ul className="trust-list">
                <li>
                  <strong>Web Crypto SHA-256 Sealing:</strong> Your saved cart and
                  every completed order receipt are hashed using native browser
                  SHA-256 digests to detect unauthorized local edits.
                </li>
                <li>
                  <strong>Catalog-Verified Pricing:</strong> Totals, promo
                  discounts, and shipping tiers are recalculated against the
                  official product registry before every checkout step.
                </li>
                <li>
                  <strong>Zero Raw Card Collection:</strong> This browser
                  storefront never asks for or stores raw card numbers, CVVs, or
                  banking credentials. Live card payments are processed via
                  hosted PCI-DSS payment links when connected.
                </li>
                <li>
                  <strong>Fraud Prevention &amp; Idempotency:</strong> Cryptographic
                  random order references, unique transaction IDs, and
                  double-submit locks prevent duplicate charges or replays.
                </li>
                <li>
                  <strong>Salted Account Hashing:</strong> Local member sign-in
                  hashes passphrases with unique random salts via SHA-256 rather
                  than storing plaintext passwords.
                </li>
              </ul>
            </>
          ) : activeTab === 'privacy' ? (
            <>
              <p>
                We respect your privacy and collect only what is necessary to
                fulfill your order, validate product authenticity, and support
                warranty requests.
              </p>
              <ul className="trust-list">
                <li>
                  <strong>Local-First Browser Session:</strong> Cart items,
                  order history receipts, and newsletter state stay in your own
                  browser storage until cloud accounts are connected.
                </li>
                <li>
                  <strong>No Third-Party Data Sale:</strong> MIA STEEL never
                  sells customer emails, shipping addresses, or purchase history.
                </li>
                <li>
                  <strong>Referrer Protection:</strong> Strict{' '}
                  <code>no-referrer</code> policies prevent external media
                  requests from leaking browsing URLs.
                </li>
                <li>
                  <strong>Deletion Rights:</strong> Clear your browser storage
                  at any time or email privacy@miasteel.example to remove order
                  records.
                </li>
              </ul>
            </>
          ) : activeTab === 'terms' ? (
            <>
              <p>
                By placing an order or verifying a serial code on MIA STEEL, you
                agree to our transparent storefront policies:
              </p>
              <ul className="trust-list">
                <li>
                  <strong>Authentic Goods:</strong> Every item sold directly
                  through this official store carries genuine MIA STEEL serial
                  verification and manufacturer warranty coverage.
                </li>
                <li>
                  <strong>Pricing Accuracy:</strong> All totals reflect USD
                  catalog prices at checkout. Promotional codes apply one per
                  order and must meet stated minimum subtotals.
                </li>
                <li>
                  <strong>Custom Steel Doors:</strong> Architectural steel doors
                  and cold plunges are crated to order. Dimensions should be
                  confirmed with your installer before production begins.
                </li>
                <li>
                  <strong>Independent Design:</strong> All product names,
                  finishes, and photography represent original MIA STEEL goods.
                </li>
              </ul>
            </>
          ) : activeTab === 'refund' ? (
            <>
              <p>
                Buy with confidence—every official order is backed by our hassle-free
                buyer protection program:
              </p>
              <ul className="trust-list">
                <li>
                  <strong>30-Night Comfort Trial:</strong> Test our Oversized
                  Sherpa Blanket Hoodies, Reversible Hoodies, and Weighted
                  Blankets at home for 30 nights. Return clean for a full refund
                  or colorway exchange.
                </li>
                <li>
                  <strong>30-Day Standard Returns:</strong> Unused bottles,
                  activewear (tags attached), kitchenware, watches, and
                  accessories may be returned within 30 days of delivery.
                </li>
                <li>
                  <strong>Anti-Counterfeit Guarantee:</strong> Any serial code
                  reported as unrecognized is reviewed by our quality team with
                  priority replacement support for official purchases.
                </li>
                <li>
                  <strong>Long-Term Warranties:</strong> Lifetime structural
                  warranty on flasks &amp; carry-ons, 10–15 years on steel doors,
                  10 years on cookware, 5 years on watches, and 2 years on
                  appliances.
                </li>
              </ul>
            </>
          ) : (
            <>
              <p>
                Fast global dispatch with transparent flat-rate and freight
                tiers:
              </p>
              <ul className="trust-list">
                <li>
                  <strong>Standard Ground (3–5 Days):</strong> $8 flat rate, or{' '}
                  <strong>Free on orders over $75</strong> across bottles,
                  blanket hoodies, apparel, kitchenware, appliances, and
                  accessories.
                </li>
                <li>
                  <strong>Express Air (1–2 Days):</strong> $18 priority dispatch
                  with end-to-end tracking included.
                </li>
                <li>
                  <strong>Architectural Steel Freight:</strong> Steel doors and
                  cold plunge tubs ship in reinforced wooden crates via
                  scheduled curbside freight for a flat $140 (5–18 business days
                  depending on build spec).
                </li>
                <li>
                  <strong>Digital Gift Cards:</strong> Delivered instantly with a
                  unique cryptographic redemption code.
                </li>
              </ul>
            </>
          )}
        </div>

        <button type="button" className="btn btn-primary btn-full" onClick={onClose}>
          Close Policy
        </button>
      </div>
    </div>
  );
}
