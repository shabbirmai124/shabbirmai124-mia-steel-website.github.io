import { useMemo, useState } from 'react';
import {
  ACTIVEWEAR_PRODUCTS,
  FINISH_META,
  formatMoney,
} from '../data/products';
import type { FinishId, Product } from '../data/products';

type StudioFilterId =
  | 'all'
  | 'tops'
  | 'bottoms'
  | 'outerwear'
  | 'hardware';

const STUDIO_FILTERS: { id: StudioFilterId; label: string }[] = [
  { id: 'all', label: 'All Training' },
  { id: 'tops', label: 'Tops & Compression' },
  { id: 'bottoms', label: 'Leggings & Shorts' },
  { id: 'outerwear', label: 'Hoodies & Jackets' },
  { id: 'hardware', label: 'Gym Hardware' },
];

function matchesStudioFilter(product: Product, filter: StudioFilterId): boolean {
  if (filter === 'all') return true;
  if (filter === 'tops') {
    return (
      product.id === 'seamless-compression-tee' ||
      product.id === 'sculpt-sports-bra' ||
      product.id === 'ribbed-muscle-tank'
    );
  }
  if (filter === 'bottoms') {
    return (
      product.id === 'high-waist-sculpt-leggings' ||
      product.id === 'flared-studio-leggings' ||
      product.id === 'apex-training-shorts' ||
      product.id === 'performance-joggers'
    );
  }
  if (filter === 'outerwear') {
    return (
      product.id === 'heavyweight-pump-hoodie' ||
      product.id === 'seamless-zip-jacket'
    );
  }
  return (
    product.id === 'gym-duffle-bag' ||
    product.id === 'steel-lever-lifting-belt' ||
    product.id === 'steel-lifting-straps-kit'
  );
}

function getShortSizeLabel(label: string): string {
  const first = label.split(/[·/]/)[0]?.trim() ?? label;
  if (first === 'Standard Pair') return 'Std';
  if (first === 'Pro Long Kit') return 'Long';
  if (first === 'Small') return 'S';
  if (first === 'Medium') return 'M';
  if (first === 'Large') return 'L';
  return first;
}

interface ActivewearShowcaseProps {
  wishlistIds: string[];
  onSelectItem: (product: Product, finish: FinishId) => void;
  onQuickAdd: (product: Product, finish: FinishId, variantIndex: number) => void;
  onToggleWishlist: (productId: string) => void;
  onViewAllActivewear: () => void;
}

export function ActivewearShowcase({
  wishlistIds,
  onSelectItem,
  onQuickAdd,
  onToggleWishlist,
  onViewAllActivewear,
}: ActivewearShowcaseProps) {
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const [studioFilter, setStudioFilter] = useState<StudioFilterId>('all');
  const [selectedSizes, setSelectedSizes] = useState<Record<string, number>>({});
  const [selectedFinishes, setSelectedFinishes] = useState<Record<string, FinishId>>({});

  const coreActivewear = useMemo(() => ACTIVEWEAR_PRODUCTS.slice(0, 12), []);
  const spotlightItems = coreActivewear.slice(0, 4);
  const activeItem = spotlightItems[activeIndex] ?? spotlightItems[0];
  const activeBaseVariant = activeItem.variants[activeItem.defaultVariantIndex];

  const filteredStudioItems = useMemo(
    () =>
      coreActivewear.filter((item) =>
        matchesStudioFilter(item, studioFilter)
      ),
    [coreActivewear, studioFilter]
  );

  const getFinish = (product: Product): FinishId =>
    selectedFinishes[product.id] ?? product.finishes[0];

  const getVariantIndex = (product: Product): number =>
    selectedSizes[product.id] ?? product.defaultVariantIndex;

  return (
    <section
      id="activewear"
      className="doors-section activewear-room fx-section fx-activewear"
    >
      <div className="container">
        <div className="chapter-divider">
          <span className="chapter-num">02</span>
          <span className="chapter-rule" aria-hidden="true" />
          <span className="chapter-tag">
            Athletic Studio · {coreActivewear.length} Flagship Pieces
          </span>
        </div>

        {/* Top Spotlight Split */}
        <div className="doors-split">
          <div className="doors-visual-card room-media-activewear">
            <img
              key={activeItem.id}
              src={activeItem.image}
              alt={activeItem.imageAlt}
              className="doors-hero-img fx-swap-slide"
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
            <p className="section-kicker">Performance Activewear · Training Drop</p>
            <h2 className="section-title">Sculpted for strength.</h2>
            <p className="section-sub">
              An architectural take on modern gymwear — seamless compression
              knits, squat-proof ribbed &amp; flared leggings, zip warmup
              jackets, 500 GSM pump hoodies, and 304 stainless lifting hardware.
            </p>

            <div className="studio-spec-strip" aria-label="Target build specifications">
              <div>
                <strong>Zero-Sheer</strong>
                <span>Dense knit spec</span>
              </div>
              <div>
                <strong>4-Way Knit</strong>
                <span>Seamless stretch</span>
              </div>
              <div>
                <strong>500 GSM</strong>
                <span>Heavy fleece</span>
              </div>
              <div>
                <strong>304 Steel</strong>
                <span>Buckles &amp; D-rings</span>
              </div>
            </div>

            <div
              className="doors-selector-list"
              role="tablist"
              aria-label="Featured training silhouettes"
            >
              {spotlightItems.map((item, idx) => {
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
                  onQuickAdd(
                    activeItem,
                    getFinish(activeItem),
                    activeItem.defaultVariantIndex
                  )
                }
              >
                Quick Add — {formatMoney(activeBaseVariant.price)}
              </button>
              <button
                type="button"
                className="btn btn-ghost"
                onClick={() => onSelectItem(activeItem, getFinish(activeItem))}
              >
                Full Details
              </button>
            </div>
          </div>
        </div>

        {/* Full Gym-Floor Collection Grid with Inline Size Selector & Quick Add */}
        <div className="studio-collection-head">
          <div>
            <p className="section-kicker">Shop the Full Training Line</p>
            <h3 className="studio-collection-title">
              Pick your fit, select your size, add in one tap.
            </h3>
          </div>
          <div
            className="studio-filter-bar"
            role="tablist"
            aria-label="Filter training collection"
          >
            {STUDIO_FILTERS.map((filter) => {
              const count = coreActivewear.filter((item) =>
                matchesStudioFilter(item, filter.id)
              ).length;
              const isActive = studioFilter === filter.id;
              return (
                <button
                  key={filter.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  className={`studio-filter-btn${isActive ? ' is-active' : ''}`}
                  onClick={() => setStudioFilter(filter.id)}
                >
                  {filter.label}
                  <span>{count}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="studio-grid">
          {filteredStudioItems.map((item) => {
            const finish = getFinish(item);
            const variantIdx = getVariantIndex(item);
            const variant = item.variants[variantIdx] ?? item.variants[0];
            const isWishlisted = wishlistIds.includes(item.id);
            return (
              <article key={item.id} className="studio-card">
                <div className="studio-card-media">
                  <button
                    type="button"
                    className="studio-card-img-btn"
                    onClick={() => onSelectItem(item, finish)}
                    aria-label={`Inspect ${item.name}`}
                  >
                    <img
                      src={item.image}
                      alt={item.imageAlt}
                      loading="lazy"
                      decoding="async"
                      referrerPolicy="no-referrer"
                    />
                  </button>

                  {item.badge || item.isNew ? (
                    <span className="studio-card-tag">
                      {item.badge ?? 'New'}
                    </span>
                  ) : null}

                  <button
                    type="button"
                    className={`studio-wish-btn${isWishlisted ? ' is-active' : ''}`}
                    aria-label={
                      isWishlisted
                        ? `Remove ${item.name} from wishlist`
                        : `Save ${item.name} to wishlist`
                    }
                    aria-pressed={isWishlisted}
                    onClick={() => onToggleWishlist(item.id)}
                  >
                    <svg
                      width="15"
                      height="15"
                      viewBox="0 0 256 256"
                      fill={isWishlisted ? 'currentColor' : 'none'}
                      aria-hidden="true"
                    >
                      <path
                        d="M128 216S28 160 28 92a52 52 0 0 1 100-20 52 52 0 0 1 100 20c0 68-100 124-100 124Z"
                        stroke="currentColor"
                        strokeWidth="22"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </button>

                  <div className="studio-quick-size-bar">
                    <span className="studio-quick-size-label">Size:</span>
                    <div className="studio-size-pills" role="group" aria-label={`Select size for ${item.name}`}>
                      {item.variants.map((v, idx) => (
                        <button
                          key={v.label}
                          type="button"
                          className={`studio-size-pill${idx === variantIdx ? ' is-active' : ''}`}
                          aria-pressed={idx === variantIdx}
                          title={v.label}
                          onClick={() =>
                            setSelectedSizes((prev) => ({
                              ...prev,
                              [item.id]: idx,
                            }))
                          }
                        >
                          {getShortSizeLabel(v.label)}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="studio-card-body">
                  <div className="studio-card-meta">
                    <span>{item.material}</span>
                    <span title="Illustrative preview rating">
                      {item.rating.toFixed(1)} ★ ({item.reviewCount}*)
                    </span>
                  </div>

                  <div className="studio-card-title-row">
                    <button
                      type="button"
                      className="studio-card-title"
                      onClick={() => onSelectItem(item, finish)}
                    >
                      {item.name}
                    </button>
                    <div className="studio-card-price-wrap">
                      <span className="studio-card-price">
                        {formatMoney(variant.price)}
                      </span>
                      {item.compareAtPrice && item.compareAtPrice > variant.price ? (
                        <span className="studio-card-compare">
                          {formatMoney(item.compareAtPrice)}
                        </span>
                      ) : null}
                    </div>
                  </div>

                  <div className="studio-card-swatches" role="group" aria-label={`Colors for ${item.name}`}>
                    {item.finishes.map((fid) => (
                      <button
                        key={fid}
                        type="button"
                        className={`studio-swatch${finish === fid ? ' is-active' : ''}`}
                        title={FINISH_META[fid].name}
                        aria-label={`${FINISH_META[fid].name} finish`}
                        aria-pressed={finish === fid}
                        onClick={() =>
                          setSelectedFinishes((prev) => ({
                            ...prev,
                            [item.id]: fid,
                          }))
                        }
                      >
                        <span style={{ background: FINISH_META[fid].dot }} />
                      </button>
                    ))}
                    <span className="studio-finish-name">
                      {FINISH_META[finish].name}
                    </span>
                  </div>

                  <div className="studio-card-actions">
                    <button
                      type="button"
                      className="btn btn-primary btn-sm studio-add-btn"
                      onClick={() => onQuickAdd(item, finish, variantIdx)}
                    >
                      Add {getShortSizeLabel(variant.label)} · {formatMoney(variant.price)}
                    </button>
                    <button
                      type="button"
                      className="btn btn-ghost btn-sm"
                      onClick={() => onSelectItem(item, finish)}
                    >
                      Details
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        <div className="studio-footer-row">
          <p className="studio-honest-note">
            *Prices, ratings, and stock states are illustrative preview data.
            Click any piece to inspect full sizing specs and serial verification info.
          </p>
          <button
            type="button"
            className="btn btn-ghost btn-sm"
            onClick={onViewAllActivewear}
          >
            Browse All {ACTIVEWEAR_PRODUCTS.length} Training Pieces
          </button>
        </div>
      </div>
    </section>
  );
}
