import { useState } from 'react';
import { BLANKET_PRODUCTS, formatMoney } from '../data/products';
import type { FinishId, Product } from '../data/products';

interface BlanketsShowcaseProps {
  onSelectBlanket: (product: Product, finish: FinishId) => void;
  onViewAllBlankets: () => void;
}

export function BlanketsShowcase({
  onSelectBlanket,
  onViewAllBlankets,
}: BlanketsShowcaseProps) {
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const featuredBlankets = BLANKET_PRODUCTS.slice(0, 5);
  const activeBlanket = featuredBlankets[activeIndex] ?? featuredBlankets[0];
  const baseVariant = activeBlanket.variants[activeBlanket.defaultVariantIndex];

  return (
    <section
      id="blankets"
      className="doors-section blankets-room fx-section fx-blankets"
    >
      <div className="container">
        <div className="chapter-divider">
          <span className="chapter-num">03</span>
          <span className="chapter-rule" aria-hidden="true" />
          <span className="chapter-tag">Comfort Lounge</span>
        </div>
        <div className="doors-split blankets-split">
          <div className="doors-copy">
            <p className="section-kicker">Australian Comfort Line · Lounge</p>
            <h2 className="section-title">Luxury wearable &amp; wool blankets.</h2>
            <p className="section-sub">
              Engineered for unmatched softness and year-round warmth—pairing
              oversized plush sherpa blanket hoodies with reversible fleece
              layers, traceable 18.5-micron Australian merino wool throws, and
              cooling weighted recovery blankets.
            </p>

            <div
              className="doors-selector-list"
              role="tablist"
              aria-label="Luxury blanket collection"
            >
              {featuredBlankets.map((blanket, idx) => {
                const isSelected = idx === activeIndex;
                const price =
                  blanket.variants[blanket.defaultVariantIndex].price;
                return (
                  <button
                    key={blanket.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    className={`door-row-btn${isSelected ? ' is-active' : ''}`}
                    onClick={() => setActiveIndex(idx)}
                  >
                    <div className="door-row-left">
                      <span className="door-row-index">0{idx + 1}</span>
                      <div>
                        <span className="door-row-name">{blanket.name}</span>
                        <span className="door-row-spec">
                          {blanket.material} · {blanket.warranty}
                        </span>
                      </div>
                    </div>
                    <span className="door-row-price">{formatMoney(price)}</span>
                  </button>
                );
              })}
            </div>

            <div className="doors-actions">
              <button
                type="button"
                className="btn btn-primary"
                onClick={() =>
                  onSelectBlanket(activeBlanket, activeBlanket.finishes[0])
                }
              >
                Shop Blanket — {formatMoney(baseVariant.price)}
              </button>
              <button
                type="button"
                className="btn btn-ghost"
                onClick={onViewAllBlankets}
              >
                View All Blankets
              </button>
            </div>
          </div>

          <div className="doors-visual-card room-media-blankets">
            <img
              key={activeBlanket.id}
              src={activeBlanket.image}
              alt={activeBlanket.imageAlt}
              className="doors-hero-img fx-swap-soft"
              loading="lazy"
              decoding="async"
              referrerPolicy="no-referrer"
            />
            <div className="doors-visual-scrim">
              <span className="doors-visual-meta">
                {activeBlanket.sku} · {activeBlanket.material}
              </span>
              <h3 className="doors-visual-title">{activeBlanket.name}</h3>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
