import { useState } from 'react';
import { ACTIVEWEAR_PRODUCTS, formatMoney } from '../data/products';
import type { FinishId, Product } from '../data/products';

interface ActivewearShowcaseProps {
  onSelectItem: (product: Product, finish: FinishId) => void;
  onViewAllActivewear: () => void;
}

export function ActivewearShowcase({
  onSelectItem,
  onViewAllActivewear,
}: ActivewearShowcaseProps) {
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const featuredItems = ACTIVEWEAR_PRODUCTS.slice(0, 5);
  const activeItem = featuredItems[activeIndex] ?? featuredItems[0];
  const baseVariant = activeItem.variants[activeItem.defaultVariantIndex];

  return (
    <section id="activewear" className="doors-section activewear-section">
      <div className="container">
        <div className="doors-split">
          <div className="doors-visual-card">
            <img
              src={activeItem.image}
              alt={activeItem.imageAlt}
              className="doors-hero-img"
              loading="lazy"
              decoding="async"
              referrerPolicy="no-referrer"
            />
            <div className="doors-visual-scrim">
              <span className="doors-visual-meta">
                {activeItem.sku} · {activeItem.material}
              </span>
              <h3 className="doors-visual-title">{activeItem.name}</h3>
            </div>
          </div>

          <div className="doors-copy">
            <p className="section-kicker">Performance Activewear · New Drop</p>
            <h2 className="section-title">Sculpted for strength.</h2>
            <p className="section-sub">
              Seamless compression tees, squat-proof ribbed leggings, 500 GSM
              oversized training hoodies, tapered joggers, and steel-lever gym
              gear built with quiet architectural discipline.
            </p>

            <div
              className="doors-selector-list"
              role="tablist"
              aria-label="Performance activewear collection"
            >
              {featuredItems.map((item, idx) => {
                const isSelected = idx === activeIndex;
                const price = item.variants[item.defaultVariantIndex].price;
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    className={`door-row-btn${isSelected ? ' is-active' : ''}`}
                    onClick={() => setActiveIndex(idx)}
                  >
                    <div className="door-row-left">
                      <span className="door-row-index">0{idx + 1}</span>
                      <div>
                        <span className="door-row-name">{item.name}</span>
                        <span className="door-row-spec">
                          {item.material} · {item.warranty}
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
                  onSelectItem(activeItem, activeItem.finishes[0])
                }
              >
                Shop Piece — {formatMoney(baseVariant.price)}
              </button>
              <button
                type="button"
                className="btn btn-ghost"
                onClick={onViewAllActivewear}
              >
                View All Activewear
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
