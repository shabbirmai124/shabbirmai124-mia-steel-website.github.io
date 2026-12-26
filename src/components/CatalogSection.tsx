import { useMemo, useState } from 'react';
import type { CSSProperties, PointerEvent as ReactPointerEvent } from 'react';
import {
  CATEGORY_TABS,
  FINISH_META,
  PRODUCTS,
  formatMoney,
} from '../data/products';
import type { CategoryId, FinishId, Product } from '../data/products';

type SortOption = 'featured' | 'price-asc' | 'price-desc' | 'rating';

interface CatalogSectionProps {
  activeCategory: CategoryId;
  onCategoryChange: (category: CategoryId) => void;
  onQuickView: (product: Product, finish: FinishId) => void;
  onQuickAdd: (product: Product, finish: FinishId, variantIndex: number) => void;
}

export function CatalogSection({
  activeCategory,
  onCategoryChange,
  onQuickView,
  onQuickAdd,
}: CatalogSectionProps) {
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [sortBy, setSortBy] = useState<SortOption>('featured');
  const [selectedFinishes, setSelectedFinishes] = useState<
    Record<string, FinishId>
  >({});
  const [brokenImages, setBrokenImages] = useState<Record<string, boolean>>({});

  const categoryCounts = useMemo(() => {
    const counts: Record<CategoryId, number> = {
      all: PRODUCTS.length,
      bottles: 0,
      hoodies: 0,
      apparel: 0,
      kitchen: 0,
      appliances: 0,
      doors: 0,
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

    if (sortBy === 'price-asc') {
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
  }, [activeCategory, searchQuery, sortBy]);

  const getProductFinish = (product: Product): FinishId =>
    selectedFinishes[product.id] ?? product.finishes[0];

  const handleResetFilters = () => {
    setSearchQuery('');
    onCategoryChange('all');
    setSortBy('featured');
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
    <section id="catalog" className="catalog-section">
      <div className="container">
        <div className="catalog-header">
          <div>
            <p className="section-kicker">
              Collection · {PRODUCTS.length} Certified Products
            </p>
            <h2 className="section-title">Everything built to last.</h2>
            <p className="section-sub">
              Insulated 40oz tumblers, oversized wearable blanket hoodies,
              sculpted activewear, smart titanium wearables, espresso stations,
              cold plunges, cookware, and architectural steel doors.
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
                placeholder="Search tumbler, hoodie, watch, espresso..."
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
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="rating">Highest Rated</option>
              </select>
            </label>
          </div>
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
            <p className="catalog-empty-title">No products match your search.</p>
            <p className="catalog-empty-sub">
              Try a different keyword or reset the category filter.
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
          <div className="product-grid">
            {filteredProducts.map((product) => {
              const activeFinish = getProductFinish(product);
              const defaultVariant =
                product.variants[product.defaultVariantIndex];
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
                    className="product-media-btn"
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
                    ) : null}
                    <span className="product-auth-tag">
                      <svg width="11" height="11" viewBox="0 0 256 256" fill="none" aria-hidden="true">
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
                      Certified Authentic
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
                      <span className="product-card-price">
                        {formatMoney(defaultVariant.price)}
                      </span>
                    </div>

                    <p className="product-card-desc">{product.shortDesc}</p>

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
                          {defaultVariant.label}
                        </span>
                      </div>
                      <span className="product-rating">
                        {product.rating.toFixed(1)} ★ ({product.reviewCount})
                      </span>
                    </div>

                    <div className="product-card-actions">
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
        )}
      </div>
    </section>
  );
}
