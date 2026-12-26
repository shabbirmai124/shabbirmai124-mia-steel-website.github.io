import { useEffect, useMemo, useState } from 'react';
import type { CSSProperties, PointerEvent as ReactPointerEvent } from 'react';
import {
  CATEGORY_TABS,
  FINISH_META,
  PRODUCTS,
  formatMoney,
} from '../data/products';
import type { CategoryId, FinishId, Product } from '../data/products';

type SortOption = 'featured' | 'newest' | 'price-asc' | 'price-desc' | 'rating';

const PAGE_SIZE = 12;

interface CatalogSectionProps {
  activeCategory: CategoryId;
  wishlistIds: string[];
  onCategoryChange: (category: CategoryId) => void;
  onQuickView: (product: Product, finish: FinishId) => void;
  onQuickAdd: (product: Product, finish: FinishId, variantIndex: number) => void;
  onRequestQuote: (product: Product) => void;
  onToggleWishlist: (productId: string) => void;
}

export function CatalogSection({
  activeCategory,
  wishlistIds,
  onCategoryChange,
  onQuickView,
  onQuickAdd,
  onRequestQuote,
  onToggleWishlist,
}: CatalogSectionProps) {
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [sortBy, setSortBy] = useState<SortOption>('featured');
  const [maxPrice, setMaxPrice] = useState<number>(60000);
  const [inStockOnly, setInStockOnly] = useState<boolean>(false);
  const [visibleCount, setVisibleCount] = useState<number>(PAGE_SIZE);
  const [selectedFinishes, setSelectedFinishes] = useState<
    Record<string, FinishId>
  >({});
  const [brokenImages, setBrokenImages] = useState<Record<string, boolean>>({});

  useEffect(() => {
    setVisibleCount(PAGE_SIZE);
  }, [activeCategory, searchQuery, sortBy, maxPrice, inStockOnly]);

  const categoryCounts = useMemo(() => {
    const counts: Record<CategoryId, number> = {
      all: PRODUCTS.length,
      bottles: 0,
      hoodies: 0,
      apparel: 0,
      lounge: 0,
      recovery: 0,
      kitchen: 0,
      appliances: 0,
      doors: 0,
      tech: 0,
      accessories: 0,
    };
    for (const p of PRODUCTS) {
      counts[p.category] += 1;
    }
    return counts;
  }, []);

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    let list = PRODUCTS.filter((product) => {
      if (activeCategory !== 'all' && product.category !== activeCategory) {
        return false;
      }
      if (inStockOnly && !product.inStock) {
        return false;
      }
      const price = product.variants[product.defaultVariantIndex].price;
      if (price > maxPrice) {
        return false;
      }
      if (!q) return true;
      return (
        product.name.toLowerCase().includes(q) ||
        product.categoryLabel.toLowerCase().includes(q) ||
        product.material.toLowerCase().includes(q) ||
        product.shortDesc.toLowerCase().includes(q) ||
        product.sku.toLowerCase().includes(q) ||
        product.serialCode.toLowerCase().includes(q)
      );
    });

    if (sortBy === 'featured' && activeCategory === 'all' && !q) {
      // Interleave categories so performance activewear and every division show on page 1
      const buckets = new Map<string, Product[]>();
      const order: CategoryId[] = [
        'apparel',
        'tech',
        'bottles',
        'hoodies',
        'lounge',
        'recovery',
        'kitchen',
        'appliances',
        'doors',
        'accessories',
      ];
      for (const cat of order) buckets.set(cat, []);
      for (const item of list) {
        const bucket = buckets.get(item.category);
        if (bucket) bucket.push(item);
      }
      const interleaved: Product[] = [];
      let added = true;
      while (added) {
        added = false;
        for (const cat of order) {
          const next = buckets.get(cat)?.shift();
          if (next) {
            interleaved.push(next);
            added = true;
          }
        }
      }
      list = interleaved;
    } else if (sortBy === 'newest') {
      list = [...list].sort((a, b) => Number(Boolean(b.isNew)) - Number(Boolean(a.isNew)));
    } else if (sortBy === 'price-asc') {
      list = [...list].sort(
        (a, b) =>
          a.variants[a.defaultVariantIndex].price -
          b.variants[b.defaultVariantIndex].price
      );
    } else if (sortBy === 'price-desc') {
      list = [...list].sort(
        (a, b) =>
          b.variants[b.defaultVariantIndex].price -
          a.variants[a.defaultVariantIndex].price
      );
    } else if (sortBy === 'rating') {
      list = [...list].sort(
        (a, b) => b.rating - a.rating || b.reviewCount - a.reviewCount
      );
    }

    return list;
  }, [activeCategory, searchQuery, sortBy, maxPrice, inStockOnly]);

  const displayedProducts = filteredProducts.slice(0, visibleCount);
  const remainingCount = Math.max(0, filteredProducts.length - displayedProducts.length);

  const getProductFinish = (product: Product): FinishId =>
    selectedFinishes[product.id] ?? product.finishes[0];

  const handleResetFilters = () => {
    setSearchQuery('');
    onCategoryChange('all');
    setSortBy('featured');
    setMaxPrice(60000);
    setInStockOnly(false);
    setVisibleCount(PAGE_SIZE);
  };

  const handleCardMove = (e: ReactPointerEvent<HTMLElement>) => {
    if (e.pointerType !== 'mouse') return;
    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    const rotY = (px - 0.5) * 6;
    const rotX = (0.5 - py) * 5;
    card.style.setProperty('--tilt-x', `${rotX.toFixed(2)}deg`);
    card.style.setProperty('--tilt-y', `${rotY.toFixed(2)}deg`);
    card.style.setProperty('--sheen-px', `${(px * 100).toFixed(1)}%`);
    card.style.setProperty('--sheen-py', `${(py * 100).toFixed(1)}%`);
  };

  const handleCardLeave = (e: ReactPointerEvent<HTMLElement>) => {
    const card = e.currentTarget;
    card.style.setProperty('--tilt-x', '0deg');
    card.style.setProperty('--tilt-y', '0deg');
    card.style.setProperty('--sheen-px', '50%');
    card.style.setProperty('--sheen-py', '50%');
  };

  return (
    <section id="catalog" className="catalog-section fx-section fx-catalog">
      <div className="container">
        <div className="chapter-divider">
          <span className="chapter-num">01</span>
          <span className="chapter-rule" aria-hidden="true" />
          <span className="chapter-tag">
            Master Catalog · {PRODUCTS.length} Pieces
          </span>
        </div>
        <div className="catalog-header">
          <div>
            <p className="section-kicker">
              Collection · {PRODUCTS.length} Catalog Items (Preview Pricing)
            </p>
            <h2 className="section-title">Everything built to last.</h2>
            <p className="section-sub">
              Insulated tumblers, oversized wearable blanket hoodies, seamless
              activewear, lounge &amp; recovery gear, kitchen steel, espresso
              stations, architectural doors, safes, and modular pods. Ratings
              shown are illustrative preview figures.
            </p>
          </div>
          <div className="catalog-controls-row">
            <label className="catalog-search" aria-label="Search products">
              <svg
                width="16"
                height="16"
                viewBox="0 0 256 256"
                fill="none"
                aria-hidden="true"
              >
                <circle
                  cx="116"
                  cy="116"
                  r="76"
                  stroke="currentColor"
                  strokeWidth="20"
                />
                <line
                  x1="172"
                  y1="172"
                  x2="224"
                  y2="224"
                  stroke="currentColor"
                  strokeWidth="20"
                  strokeLinecap="round"
                />
              </svg>
              <input
                type="search"
                maxLength={80}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value.slice(0, 80))}
                placeholder="Search keyboard, tumbler, hoodie, pod..."
                className="catalog-search-input"
              />
            </label>

            <label className="catalog-sort-wrap">
              <span className="sr-only">Sort products</span>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortOption)}
                className="catalog-sort-select"
                aria-label="Sort products"
              >
                <option value="featured">Sort: Featured</option>
                <option value="newest">Newest Additions</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="rating">Sample Rating: High</option>
              </select>
            </label>
          </div>
        </div>

        <div className="catalog-secondary-bar">
          <div className="catalog-price-filter">
            <label htmlFor="catalog-max-price">
              Max Price:{' '}
              <strong>
                {maxPrice >= 60000 ? 'Any' : formatMoney(maxPrice)}
              </strong>
            </label>
            <input
              id="catalog-max-price"
              type="range"
              min={50}
              max={60000}
              step={50}
              value={maxPrice}
              onChange={(e) => setMaxPrice(Number(e.target.value))}
            />
          </div>

          <label className="catalog-stock-toggle">
            <input
              type="checkbox"
              checked={inStockOnly}
              onChange={(e) => setInStockOnly(e.target.checked)}
            />
            <span>In stock only</span>
          </label>

          <span className="catalog-result-count">
            Showing {displayedProducts.length} of {filteredProducts.length}
          </span>
        </div>

        <div
          className="catalog-tabs"
          role="tablist"
          aria-label="Product categories"
        >
          {CATEGORY_TABS.map((tab) => {
            const isActive = activeCategory === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                className={`catalog-tab${isActive ? ' is-active' : ''}`}
                onClick={() => onCategoryChange(tab.id)}
              >
                {tab.label}
                <span className="catalog-tab-count">
                  {categoryCounts[tab.id]}
                </span>
              </button>
            );
          })}
        </div>

        {filteredProducts.length === 0 ? (
          <div className="catalog-empty">
            <p className="catalog-empty-title">No products match your filters.</p>
            <p className="catalog-empty-sub">
              Try widening the price slider, another keyword, or reset filters.
            </p>
            <button
              type="button"
              className="btn btn-ghost btn-sm"
              onClick={handleResetFilters}
            >
              Clear filters
            </button>
          </div>
        ) : (
          <>
            <div className="product-grid">
              {displayedProducts.map((product) => {
                const activeFinish = getProductFinish(product);
                const defaultVariant =
                  product.variants[product.defaultVariantIndex];
                const isWishlisted = wishlistIds.includes(product.id);
                return (
                  <article
                    key={product.id}
                    className="product-card product-card-3d"
                    style={
                      {
                        '--tilt-x': '0deg',
                        '--tilt-y': '0deg',
                        '--sheen-px': '50%',
                        '--sheen-py': '50%',
                      } as CSSProperties
                    }
                    onPointerMove={handleCardMove}
                    onPointerLeave={handleCardLeave}
                  >
                    <div className="product-card-sheen" aria-hidden="true" />
                    <button
                      type="button"
                      className={`product-wish-btn${
                        isWishlisted ? ' is-active' : ''
                      }`}
                      aria-label={
                        isWishlisted
                          ? `Remove ${product.name} from saved items`
                          : `Save ${product.name} to wishlist`
                      }
                      aria-pressed={isWishlisted}
                      onClick={() => onToggleWishlist(product.id)}
                    >
                      <svg
                        width="16"
                        height="16"
                        viewBox="0 0 256 256"
                        fill={isWishlisted ? 'currentColor' : 'none'}
                        aria-hidden="true"
                      >
                        <path
                          d="M128 216S28 160 28 92a52 52 0 0 1 100-20 52 52 0 0 1 100 20c0 68-100 124-100 124Z"
                          stroke="currentColor"
                          strokeWidth="20"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </button>

                    <button
                      type="button"
                      className="product-media-btn"
                      data-finish={activeFinish}
                      onClick={() => onQuickView(product, activeFinish)}
                      aria-label={`View details for ${product.name}`}
                    >
                      {brokenImages[product.id] ? (
                        <div className="product-img-fallback" aria-hidden="true">
                          <span>{product.sku}</span>
                          <strong>{product.name}</strong>
                        </div>
                      ) : (
                        <img
                          src={product.image}
                          alt={product.imageAlt}
                          className="product-card-img"
                          loading="lazy"
                          decoding="async"
                          referrerPolicy="no-referrer"
                          onError={() =>
                            setBrokenImages((prev) => ({
                              ...prev,
                              [product.id]: true,
                            }))
                          }
                        />
                      )}
                      {product.badge ? (
                        <span className="product-media-tag">{product.badge}</span>
                      ) : product.isNew ? (
                        <span className="product-media-tag">New</span>
                      ) : null}
                      <span className="product-auth-tag">
                        <svg
                          width="11"
                          height="11"
                          viewBox="0 0 256 256"
                          fill="none"
                          aria-hidden="true"
                        >
                          <path
                            d="M128 24 40 58v66c0 54 37.5 103.5 88 118 50.5-14.5 88-64 88-118V58L128 24Z"
                            stroke="currentColor"
                            strokeWidth="26"
                            strokeLinejoin="round"
                          />
                          <polyline
                            points="88 130 116 158 170 104"
                            stroke="currentColor"
                            strokeWidth="26"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                        Serial Ready
                      </span>
                    </button>

                    <div className="product-card-body">
                      <div className="product-meta-line">
                        <span>{product.categoryLabel}</span>
                        <span aria-hidden="true">·</span>
                        <span>{product.material}</span>
                      </div>

                      <div className="product-title-row">
                        <button
                          type="button"
                          className="product-card-title"
                          onClick={() => onQuickView(product, activeFinish)}
                        >
                          {product.name}
                        </button>
                        <div className="product-price-stack">
                          <span className="product-card-price">
                            {formatMoney(defaultVariant.price)}
                          </span>
                          {product.compareAtPrice &&
                          product.compareAtPrice > defaultVariant.price ? (
                            <span className="product-compare-price">
                              {formatMoney(product.compareAtPrice)}
                            </span>
                          ) : null}
                        </div>
                      </div>

                      <p className="product-card-desc">{product.shortDesc}</p>

                      {product.lowStockCount ? (
                        <p className="product-low-stock">
                          Sample batch note: {product.lowStockCount} allocated
                        </p>
                      ) : null}

                      <div className="product-option-bar">
                        <div
                          className="product-swatch-row"
                          role="group"
                          aria-label={`${product.name} finishes`}
                        >
                          {product.finishes.map((fid) => (
                            <button
                              key={fid}
                              type="button"
                              className={`mini-swatch${
                                activeFinish === fid ? ' is-active' : ''
                              }`}
                              title={FINISH_META[fid].name}
                              aria-label={`${FINISH_META[fid].name} finish`}
                              aria-pressed={activeFinish === fid}
                              onClick={() =>
                                setSelectedFinishes((prev) => ({
                                  ...prev,
                                  [product.id]: fid,
                                }))
                              }
                            >
                              <span
                                style={{ background: FINISH_META[fid].dot }}
                              />
                            </button>
                          ))}
                          <span className="product-variant-hint">
                            {FINISH_META[activeFinish].name} · {defaultVariant.label}
                          </span>
                        </div>
                        <span
                          className="product-rating"
                          title="Illustrative preview rating"
                        >
                          {product.rating.toFixed(1)} ★ ({product.reviewCount}*)
                        </span>
                      </div>

                      <div className="product-card-actions">
                        {product.isQuoteOnly ? (
                          <button
                            type="button"
                            className="btn btn-primary btn-sm product-add-btn"
                            onClick={() => onRequestQuote(product)}
                          >
                            Request Quote
                          </button>
                        ) : (
                          <button
                            type="button"
                            className="btn btn-primary btn-sm product-add-btn"
                            onClick={() =>
                              onQuickAdd(
                                product,
                                activeFinish,
                                product.defaultVariantIndex
                              )
                            }
                          >
                            Add to Bag
                          </button>
                        )}
                        <button
                          type="button"
                          className="btn btn-ghost btn-sm"
                          onClick={() => onQuickView(product, activeFinish)}
                        >
                          Details
                        </button>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>

            {remainingCount > 0 ? (
              <div className="catalog-load-more">
                <button
                  type="button"
                  className="btn btn-ghost"
                  onClick={() => setVisibleCount((c) => c + PAGE_SIZE)}
                >
                  Load More ({remainingCount} remaining)
                </button>
              </div>
            ) : null}

            <p className="catalog-honest-footnote">
              *Prices, stock counts, and review ratings shown in this catalog
              are illustrative preview data — no live inventory or third-party
              verified purchase feed is connected yet.
            </p>
          </>
        )}
      </div>
    </section>
  );
}
