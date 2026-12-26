import { useMemo, useState } from 'react';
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

  const categoryCounts = useMemo(() => {
    const counts: Record<CategoryId, number> = {
      all: PRODUCTS.length,
      drinkware: 0,
      utensils: 0,
      electric: 0,
      doors: 0,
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
        product.sku.toLowerCase().includes(q)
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

  return (
    <section id="catalog" className="catalog-section">
      <div className="container">
        <div className="catalog-header">
          <div>
            <p className="section-kicker">Collection · 15 Engineered Pieces</p>
            <h2 className="section-title">Everything forged in steel.</h2>
            <p className="section-sub">
              From vacuum-insulated drinkware and forged kitchenware to brushed
              electric appliances and architectural steel design doors.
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
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search kettle, saucepan, door..."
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
            <p className="catalog-empty-title">No steel pieces match your search.</p>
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
              const defaultVariant = product.variants[product.defaultVariantIndex];
              return (
                <article key={product.id} className="product-card">
                  <button
                    type="button"
                    className="product-media-btn"
                    onClick={() => onQuickView(product, activeFinish)}
                    aria-label={`View details for ${product.name}`}
                  >
                    <img
                      src={product.image}
                      alt={product.imageAlt}
                      className="product-card-img"
                      loading="lazy"
                      decoding="async"
                      referrerPolicy="no-referrer"
                    />
                    {product.badge ? (
                      <span className="product-media-tag">{product.badge}</span>
                    ) : null}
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
