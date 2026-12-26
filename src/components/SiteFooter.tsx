import { useState } from 'react';
import type { FormEvent, MouseEvent as ReactMouseEvent } from 'react';
import type { CategoryId } from '../data/products';
import type { TrustTab } from './TrustCenterModal';
import { isValidEmail, sanitizeText } from '../utils/security';

interface SiteFooterProps {
  onSelectCategory: (category: CategoryId) => void;
  onScrollTo: (e: ReactMouseEvent<HTMLAnchorElement>, sectionId: string) => void;
  onOpenTrustCenter: (tab: TrustTab) => void;
  onNotify: (msg: string) => void;
}

const NEWSLETTER_KEY = 'mia_steel_newsletter_v1';

export function SiteFooter({
  onSelectCategory,
  onScrollTo,
  onOpenTrustCenter,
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
    onNotify('Subscribed to MIA STEEL releases. Use code MIA10 for 10% off.');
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
      <section className="trust-strip" aria-label="Service guarantees">
        <div className="container trust-grid">
          <div className="trust-item">
            <span className="trust-value">Free over $75</span>
            <span className="trust-label">Standard shipping across daily essentials</span>
          </div>
          <div className="trust-item">
            <span className="trust-value">30-Night Trial</span>
            <span className="trust-label">Comfort guarantee on blanket hoodies</span>
          </div>
          <div className="trust-item">
            <span className="trust-value">SHA-256 Sealed</span>
            <span className="trust-label">Tamper-evident cart &amp; order receipts</span>
          </div>
          <div className="trust-item">
            <span className="trust-value">10–15 Year</span>
            <span className="trust-label">Warranty on steel doors &amp; cookware</span>
          </div>
        </div>
      </section>

      <footer className="site-footer store-footer">
        <div className="container footer-columns footer-columns-5">
          <div className="footer-brand-col">
            <span className="footer-brand-lg">MIA STEEL</span>
            <p className="footer-about">
              Insulated 18/8 vessels, Australian-inspired wearable blanket
              hoodies, sculpted activewear, smart titanium wearables, barista
              appliances, cold plunges, and architectural steel doors.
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
              <span>Verified Seller · Official Store</span>
            </div>
            {subscribed ? (
              <p className="footer-sub-confirm">
                You are subscribed. Welcome code: <strong>MIA10</strong>
              </p>
            ) : (
              <form className="footer-newsletter" onSubmit={handleSubscribe}>
                <input
                  type="email"
                  maxLength={120}
                  value={email}
                  onChange={(e) => setEmail(e.target.value.slice(0, 120))}
                  placeholder="Email for new drops"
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
            <a href="#catalog" onClick={(e) => jumpToCategory(e, 'kitchen')}>
              Kitchen &amp; Cookware
            </a>
            <a href="#catalog" onClick={(e) => jumpToCategory(e, 'appliances')}>
              Appliances &amp; Plunge
            </a>
            <a href="#catalog" onClick={(e) => jumpToCategory(e, 'doors')}>
              Steel Doors
            </a>
            <a href="#catalog" onClick={(e) => jumpToCategory(e, 'accessories')}>
              Watches &amp; Gear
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
            <a href="#authenticity" onClick={(e) => onScrollTo(e, 'authenticity')}>
              Authenticity Checker
            </a>
            <a href="#reviews" onClick={(e) => onScrollTo(e, 'reviews')}>
              Verified Reviews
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
          </div>

          <div className="footer-link-col">
            <h3 className="footer-col-title">Support</h3>
            <span className="footer-static-item">hello@miasteel.example</span>
            <span className="footer-static-item">Mon–Fri · 9:00–18:00</span>
            <span className="footer-static-item">SSL 256-Bit Protected</span>
            <span className="footer-static-item">Code MIA10 · 10% Off</span>
          </div>
        </div>

        <div className="container footer-bottom-row">
          <span>© 2026 MIA STEEL. All rights reserved.</span>
          <div className="payment-icon-row" aria-label="Accepted payment methods">
            <span>VISA</span>
            <span>MASTERCARD</span>
            <span>PAYPAL</span>
            <span>APPLE PAY</span>
            <span>STRIPE</span>
          </div>
        </div>
      </footer>
    </>
  );
}
