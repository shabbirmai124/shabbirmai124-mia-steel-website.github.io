import { useState } from 'react';
import type { FormEvent, MouseEvent as ReactMouseEvent } from 'react';
import type { CategoryId } from '../data/products';

interface SiteFooterProps {
  onSelectCategory: (category: CategoryId) => void;
  onScrollTo: (e: ReactMouseEvent<HTMLAnchorElement>, sectionId: string) => void;
  onNotify: (msg: string) => void;
}

const NEWSLETTER_KEY = 'mia_steel_newsletter_v1';

export function SiteFooter({
  onSelectCategory,
  onScrollTo,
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
    if (!email.trim() || !email.includes('@')) {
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
            <span className="trust-label">Standard shipping on drinkware & kitchen</span>
          </div>
          <div className="trust-item">
            <span className="trust-value">10–15 Year</span>
            <span className="trust-label">Warranty on steel doors & cookware</span>
          </div>
          <div className="trust-item">
            <span className="trust-value">2 Year</span>
            <span className="trust-label">Coverage on all electric appliances</span>
          </div>
          <div className="trust-item">
            <span className="trust-value">304 / 316 Steel</span>
            <span className="trust-label">Certified food-grade & architectural alloy</span>
          </div>
        </div>
      </section>

      <footer className="site-footer store-footer">
        <div className="container footer-columns">
          <div className="footer-brand-col">
            <span className="footer-brand-lg">MIA STEEL</span>
            <p className="footer-about">
              Precision stainless steel vessels, forged cookware, countertop
              appliances, and architectural steel doors engineered for decades
              of daily use.
            </p>
            {subscribed ? (
              <p className="footer-sub-confirm">
                You are subscribed. Welcome code: <strong>MIA10</strong>
              </p>
            ) : (
              <form className="footer-newsletter" onSubmit={handleSubscribe}>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Email for new releases"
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
            <a href="#catalog" onClick={(e) => jumpToCategory(e, 'drinkware')}>
              Drinkware & Flasks
            </a>
            <a href="#catalog" onClick={(e) => jumpToCategory(e, 'utensils')}>
              Utensils & Cookware
            </a>
            <a href="#catalog" onClick={(e) => jumpToCategory(e, 'electric')}>
              Electric Appliances
            </a>
            <a href="#catalog" onClick={(e) => jumpToCategory(e, 'doors')}>
              Steel Design Doors
            </a>
          </div>

          <div className="footer-link-col">
            <h3 className="footer-col-title">Explore</h3>
            <a href="#showcase" onClick={(e) => onScrollTo(e, 'showcase')}>
              Alpine Showcase
            </a>
            <a href="#doors" onClick={(e) => onScrollTo(e, 'doors')}>
              Architectural Doors
            </a>
            <a href="#thermal" onClick={(e) => onScrollTo(e, 'thermal')}>
              Thermal Test
            </a>
            <a href="#order" onClick={(e) => onScrollTo(e, 'order')}>
              Flask Configurator
            </a>
          </div>

          <div className="footer-link-col">
            <h3 className="footer-col-title">Support</h3>
            <span className="footer-static-item">hello@miasteel.example</span>
            <span className="footer-static-item">Mon–Fri · 9:00–18:00</span>
            <span className="footer-static-item">30-Day Returns</span>
            <span className="footer-static-item">Code MIA10 · 10% Off</span>
          </div>
        </div>

        <div className="container footer-bottom-row">
          <span>© 2026 MIA STEEL. All rights reserved.</span>
          <span>18/8 Food-Grade · 304/316 Architectural Steel</span>
        </div>
      </footer>
    </>
  );
}
