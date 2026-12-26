import { useState } from 'react';
import { STEEL_DOOR_PRODUCTS, formatMoney } from '../data/products';
import type { FinishId, Product } from '../data/products';

interface DoorsShowcaseProps {
  onSelectDoor: (product: Product, finish: FinishId) => void;
  onViewAllDoors: () => void;
}

export function DoorsShowcase({
  onSelectDoor,
  onViewAllDoors,
}: DoorsShowcaseProps) {
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const activeDoor = STEEL_DOOR_PRODUCTS[activeIndex] ?? STEEL_DOOR_PRODUCTS[0];
  const baseVariant = activeDoor.variants[0];

  return (
    <section
      id="doors"
      className="doors-section doors-room fx-section fx-doors"
    >
      <div className="container">
        <div className="chapter-divider">
          <span className="chapter-num">04</span>
          <span className="chapter-rule" aria-hidden="true" />
          <span className="chapter-tag">Architectural Studio</span>
        </div>
        <div className="doors-split">
          <div className="doors-visual-card room-media-doors">
            <img
              key={activeDoor.id}
              src={activeDoor.image}
              alt={activeDoor.imageAlt}
              className="doors-hero-img fx-swap-curtain"
              loading="lazy"
              decoding="async"
              referrerPolicy="no-referrer"
            />
            <div className="doors-visual-scrim">
              <span className="doors-visual-meta">
                {activeDoor.sku} · {activeDoor.material}
              </span>
              <h3 className="doors-visual-title">{activeDoor.name}</h3>
            </div>
          </div>

          <div className="doors-copy">
            <p className="section-kicker">Architectural Metalwork</p>
            <h2 className="section-title">Designer steel doors.</h2>
            <p className="section-sub">
              Marine-grade 304 and 316 stainless steel entry doors, fluted glass
              interior partitions, and UV-coated courtyard gates built to exact
              architectural tolerances.
            </p>

            <div
              className="doors-selector-list"
              role="tablist"
              aria-label="Steel design doors"
            >
              {STEEL_DOOR_PRODUCTS.map((door, idx) => {
                const isSelected = idx === activeIndex;
                return (
                  <button
                    key={door.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    className={`door-row-btn${isSelected ? ' is-active' : ''}`}
                    onClick={() => setActiveIndex(idx)}
                  >
                    <div className="door-row-left">
                      <span className="door-row-index">0{idx + 1}</span>
                      <div>
                        <span className="door-row-name">{door.name}</span>
                        <span className="door-row-spec">
                          {door.variants[0].label} · {door.leadTime}
                        </span>
                      </div>
                    </div>
                    <span className="door-row-price">
                      {formatMoney(door.variants[0].price)}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="doors-actions">
              <button
                type="button"
                className="btn btn-primary"
                onClick={() =>
                  onSelectDoor(activeDoor, activeDoor.finishes[0])
                }
              >
                Configure Door — {formatMoney(baseVariant.price)}
              </button>
              <button
                type="button"
                className="btn btn-ghost"
                onClick={onViewAllDoors}
              >
                View All Doors
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
