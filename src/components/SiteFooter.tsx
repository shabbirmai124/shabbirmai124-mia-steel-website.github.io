import { useState } from 'react';
import type { FormEvent, MouseEvent as ReactMouseEvent } from 'react';
import type { CategoryId } from '../data/products';
import type { TrustTab } from './TrustCenterModal';
import { isValidEmail, sanitizeText } from '../utils/security';

interface SiteFooterProps {
  onSelectCategory: (category: CategoryId) => void;
  onScrollTo: (e: ReactMouseEvent<HTMLAnchorElement>, sectionId: string) => void;
  onOpenTrustCenter: (tab: TrustTab) => void;
  onReportCounterfeit: () => void;
  onNotify: (msg: string) => void;
}

const NEWSLETTER_KEY = 'mia_steel_newsletter_v1';

export function SiteFooter({
  onSelectCategory,
  onScrollTo,
  onOpenTrustCenter,
  onReportCounterfeit,
  onNotify,
}: SiteFooterProps) {
  const [email, setEmail] = useState<string>('');
  const [subscribed, setSubscribed] = useState<boolean>(() => {
    try {
      return window.localStorage.getItem(NEWSLETTER_KEY) === 'true';
    } catch {
      return false;
    }
  });

  const handleSubscribe = (e: FormEvent) => {
    e.preventDefault();
    const cleaned = sanitizeText(email, 120);
    if (!isValidEmail(cleaned)) {
      onNotify('Please enter a valid email address.');
      return;
    }
    setSubscribed(true);
    setEmail('');
    try {
      window.localStorage.setItem(NEWSLETTER_KEY, 'true');
    } catch {
      // ignore storage errors
    }
    onNotify('Saved locally in this browser. Sample promo code: FORGE10.');
  };

  const jumpToCategory = (
    e: ReactMouseEvent<HTMLAnchorElement>,
    category: CategoryId
  ) => {
    onSelectCategory(category);
    onScrollTo(e, 'catalog');
  };

  return (
    <>
      <section className="trust-strip" aria-label="Service policies">
        <div className="container trust-grid">
          <div className="trust-item">
            <span className="trust-value">Free over $75</span>
            <span className="trust-label">Standard shipping policy on essentials</span>
          </div>
          <div className="trust-item">
            <span className="trust-value">30-Night Trial</span>
            <span className="trust-label">Comfort guarantee policy on hoodies</span>
          </div>
          <div className="trust-item">
            <span className="trust-value">100% Honest</span>
            <span className="trust-label">Transparent preview data &amp; buyer shield</span>
          </div>
          <div className="trust-item">
            <span className="trust-value">No Raw Cards</span>
            <span className="trust-label">Card details never collected in browser</span>
          </div>
        </div>
      </section>

      <footer className="site-footer store-footer">
        <div className="container footer-columns footer-columns-6">
          <div className="footer-brand-col">
            <span className="footer-brand-lg">MIA STEEL</span>
            <p className="footer-about">
              Insulated 18/8 vessels, wearable blanket hoodies, activewear,
              lounge &amp; recovery pieces, kitchenware, appliances, architectural
              doors, safes, and modular studio pods. Storefront preview using
              illustrative pricing and local browser storage.
            </p>
            <div className="footer-verified-line">
              <svg width="14" height="14" viewBox="0 0 256 256" fill="none" aria-hidden="true">
                <path
                  d="M128 24 40 58v66c0 54 37.5 103.5 88 118 50.5-14.5 88-64 88-118V58L128 24Z"
                  stroke="currentColor"
                  strokeWidth="22"
                  strokeLinejoin="round"
                />
                <polyline
                  points="88 130 116 158 170 104"
                  stroke="currentColor"
                  strokeWidth="22"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              <span>Buyer Shield · Preview Storefront</span>
            </div>
            {subscribed ? (
              <p className="footer-sub-confirm">
                Saved locally. Try promo code <strong>FORGE10</strong> or{' '}
                <strong>MIAVIP20</strong>.
              </p>
            ) : (
              <form className="footer-newsletter" onSubmit={handleSubscribe}>
                <input
                  type="email"
                  maxLength={120}
                  value={email}
                  onChange={(e) => setEmail(e.target.value.slice(0, 120))}
                  placeholder="Email for release notes"
                  aria-label="Email address for newsletter"
                />
                <button type="submit" className="btn btn-primary btn-sm">
                  Join
                </button>
              </form>
            )}
          </div>

          <div className="footer-link-col">
            <h3 className="footer-col-title">Shop</h3>
            <a href="#catalog" onClick={(e) => jumpToCategory(e, 'bottles')}>
              Bottles &amp; Tumblers
            </a>
            <a href="#catalog" onClick={(e) => jumpToCategory(e, 'hoodies')}>
              Blanket Hoodies
            </a>
            <a href="#catalog" onClick={(e) => jumpToCategory(e, 'apparel')}>
              Athletic Apparel
            </a>
            <a href="#catalog" onClick={(e) => jumpToCategory(e, 'lounge')}>
              Lounge &amp; Beauty
            </a>
            <a href="#catalog" onClick={(e) => jumpToCategory(e, 'recovery')}>
              Recovery &amp; Pods
            </a>
            <a href="#catalog" onClick={(e) => jumpToCategory(e, 'kitchen')}>
              Kitchen &amp; Knives
            </a>
            <a href="#catalog" onClick={(e) => jumpToCategory(e, 'tech')}>
              Desk &amp; Tech
            </a>
          </div>

          <div className="footer-link-col">
            <h3 className="footer-col-title">Luxury &amp; B2B</h3>
            <a href="#catalog" onClick={(e) => jumpToCategory(e, 'appliances')}>
              Appliances &amp; Plunge
            </a>
            <a href="#catalog" onClick={(e) => jumpToCategory(e, 'doors')}>
              Doors &amp; Vaults
            </a>
            <a href="#catalog" onClick={(e) => jumpToCategory(e, 'accessories')}>
              Watches &amp; Bundles
            </a>
            <a href="#vault" onClick={(e) => onScrollTo(e, 'vault')}>
              Vault Drops
            </a>
            <a href="#wholesale" onClick={(e) => onScrollTo(e, 'wholesale')}>
              Wholesale Desk
            </a>
            <a href="#vip" onClick={(e) => onScrollTo(e, 'vip')}>
              Members Club
            </a>
          </div>

          <div className="footer-link-col">
            <h3 className="footer-col-title">Explore</h3>
            <a href="#activewear" onClick={(e) => onScrollTo(e, 'activewear')}>
              Activewear Drop
            </a>
            <a href="#blankets" onClick={(e) => onScrollTo(e, 'blankets')}>
              Comfort Collection
            </a>
            <a href="#doors" onClick={(e) => onScrollTo(e, 'doors')}>
              Architectural Doors
            </a>
            <a href="#about" onClick={(e) => onScrollTo(e, 'about')}>
              About Us
            </a>
            <a href="#authenticity" onClick={(e) => onScrollTo(e, 'authenticity')}>
              Serial Checker
            </a>
            <a href="#reviews" onClick={(e) => onScrollTo(e, 'reviews')}>
              Reviews (Demo)
            </a>
            <a href="#faq" onClick={(e) => onScrollTo(e, 'faq')}>
              FAQ
            </a>
          </div>

          <div className="footer-link-col">
            <h3 className="footer-col-title">Trust Center</h3>
            <button
              type="button"
              className="footer-link-btn"
              onClick={() => onOpenTrustCenter('security')}
            >
              Data Protection
            </button>
            <button
              type="button"
              className="footer-link-btn"
              onClick={() => onOpenTrustCenter('privacy')}
            >
              Privacy Policy
            </button>
            <button
              type="button"
              className="footer-link-btn"
              onClick={() => onOpenTrustCenter('terms')}
            >
              Terms of Service
            </button>
            <button
              type="button"
              className="footer-link-btn"
              onClick={() => onOpenTrustCenter('refund')}
            >
              Refund Policy
            </button>
            <button
              type="button"
              className="footer-link-btn"
              onClick={() => onOpenTrustCenter('shipping')}
            >
              Shipping Policy
            </button>
            <button
              type="button"
              className="footer-link-btn"
              onClick={onReportCounterfeit}
            >
              Report a Counterfeit
            </button>
          </div>

          <div className="footer-link-col">
            <h3 className="footer-col-title">Support</h3>
            <span className="footer-static-item">hello@miasteel.example</span>
            <span className="footer-static-item">Demo / Preview Mode</span>
            <span className="footer-static-item">No Live Payments</span>
            <span className="footer-static-item">Code FORGE10 · 10% Off</span>
            <span className="footer-static-item">Code MIAVIP20 · $250+</span>
          </div>
        </div>

        <div className="container footer-bottom-row">
          <span>© 2026 MIA STEEL · Preview storefront with honest disclosures.</span>
          <div className="payment-icon-row" aria-label="Supported payment methods when live">
            <span>VISA</span>
            <span>MASTERCARD</span>
            <span>AMEX</span>
            <span>PAYPAL</span>
            <span>APPLE PAY</span>
            <span>STRIPE</span>
          </div>
        </div>
      </footer>
    </>
  );
}
