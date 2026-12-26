import { useMemo, useState } from 'react';
import { FINISH_META, TECH_PRODUCTS, formatMoney } from '../data/products';
import type { FinishId, Product } from '../data/products';

interface DeskTechShowcaseProps {
  wishlistIds: string[];
  onSelectItem: (product: Product, finish: FinishId) => void;
  onQuickAdd: (product: Product, finish: FinishId, variantIndex: number) => void;
  onAddBundle: (items: { product: Product; finish: FinishId; variantIndex: number }[]) => void;
  onToggleWishlist: (productId: string) => void;
  onViewAllTech: () => void;
}

export function DeskTechShowcase({
  wishlistIds,
  onSelectItem,
  onQuickAdd,
  onAddBundle,
  onToggleWishlist,
  onViewAllTech,
}: DeskTechShowcaseProps) {
  const [selectedFinishes, setSelectedFinishes] = useState<Record<string, FinishId>>({});
  const [bundleIds, setBundleIds] = useState<string[]>([
    'cnc-mech-keyboard',
    'precision-metal-mouse',
    'thunderbolt-steel-hub',
  ]);

  const getFinish = (product: Product): FinishId =>
    selectedFinishes[product.id] ?? product.finishes[0];

  const toggleBundleItem = (id: string) => {
    setBundleIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const coreTech = useMemo(() => TECH_PRODUCTS.slice(0, 6), []);

  const bundleSummary = useMemo(() => {
    const chosen = coreTech.filter((p) => bundleIds.includes(p.id));
    const subtotal = chosen.reduce(
      (sum, item) => sum + item.variants[item.defaultVariantIndex].price,
      0
    );
    return { chosen, subtotal };
  }, [coreTech, bundleIds]);

  const leadItem = coreTech[0];
  const sideItem = coreTech[1];
  const gridItems = coreTech.slice(2);

  const handleAddSetup = () => {
    if (bundleSummary.chosen.length === 0) return;
    onAddBundle(
      bundleSummary.chosen.map((product) => ({
        product,
        finish: getFinish(product),
        variantIndex: product.defaultVariantIndex,
      }))
    );
  };

  return (
    <section id="desktech" className="tech-lab-room fx-section fx-tech">
      <div className="container">
        <div className="chapter-divider">
          <span className="chapter-num">05</span>
          <span className="chapter-rule" aria-hidden="true" />
          <span className="chapter-tag">
            Studio Desk Lab · {coreTech.length} Core Pieces ({TECH_PRODUCTS.length} Total)
          </span>
        </div>

        <div className="tech-header-row">
          <div>
            <p className="section-kicker">Computer &amp; Desk Accessories</p>
            <h2 className="tech-title">Machined for quiet focus.</h2>
            <p className="tech-sub">
              Bead-blasted 6063 aluminum peripherals, solid stainless rotary
              controls, glare-free desk illumination, and Thunderbolt 4
              connectivity engineered to share the exact mineral palette of your
              flagship gear.
            </p>
          </div>
          <button
            type="button"
            className="btn btn-ghost btn-sm"
            onClick={onViewAllTech}
          >
            View All {TECH_PRODUCTS.length} in Catalog
          </button>
        </div>

        {/* Interactive Desk Setup Configurator */}
        <div className="tech-builder-bar" aria-label="Build your desk setup">
          <div className="tech-builder-list">
            {coreTech.map((item) => {
              const checked = bundleIds.includes(item.id);
              const price = item.variants[item.defaultVariantIndex].price;
              return (
                <button
                  key={item.id}
                  type="button"
                  className={`tech-builder-chip${checked ? ' is-selected' : ''}`}
                  aria-pressed={checked}
                  onClick={() => toggleBundleItem(item.id)}
                >
                  <span className="tech-chip-check" aria-hidden="true">
                    {checked ? '✓' : '+'}
                  </span>
                  <span className="tech-chip-name">{item.name}</span>
                  <span className="tech-chip-price">{formatMoney(price)}</span>
                </button>
              );
            })}
          </div>

          <div className="tech-builder-summary">
            <div className="tech-builder-totals">
              <span className="tech-builder-count">
                {bundleSummary.chosen.length} selected
              </span>
              <strong className="tech-builder-sum">
                {formatMoney(bundleSummary.subtotal)}
              </strong>
            </div>
            <button
              type="button"
              className="btn btn-primary btn-sm"
              disabled={bundleSummary.chosen.length === 0}
              onClick={handleAddSetup}
            >
              Add Setup to Bag
            </button>
          </div>
        </div>

        {/* Asymmetric Editorial Bento Grid */}
        {leadItem && sideItem ? (
          <div className="tech-bento-top">
            <article className="tech-card tech-card-hero">
              <div className="tech-media">
                <button
                  type="button"
                  className="tech-media-btn"
                  onClick={() => onSelectItem(leadItem, getFinish(leadItem))}
                  aria-label={`Inspect ${leadItem.name}`}
                >
                  <img
                    src={leadItem.image}
                    alt={leadItem.imageAlt}
                    loading="lazy"
                    decoding="async"
                    referrerPolicy="no-referrer"
                  />
                </button>
                <button
                  type="button"
                  className={`tech-wish-btn${
                    wishlistIds.includes(leadItem.id) ? ' is-active' : ''
                  }`}
                  aria-pressed={wishlistIds.includes(leadItem.id)}
                  aria-label={`Save ${leadItem.name} to wishlist`}
                  onClick={() => onToggleWishlist(leadItem.id)}
                >
                  <svg width="16" height="16" viewBox="0 0 256 256" fill={wishlistIds.includes(leadItem.id) ? 'currentColor' : 'none'} aria-hidden="true">
                    <path d="M128 216S28 160 28 92a52 52 0 0 1 100-20 52 52 0 0 1 100 20c0 68-100 124-100 124Z" stroke="currentColor" strokeWidth="20" strokeLinejoin="round" />
                  </svg>
                </button>
              </div>
              <div className="tech-card-body">
                <div className="tech-meta-line">
                  <span>{leadItem.sku}</span>
                  <span aria-hidden="true">·</span>
                  <span>{leadItem.material}</span>
                  <span aria-hidden="true">·</span>
                  <span>{leadItem.rating.toFixed(1)} ★ ({leadItem.reviewCount}*)</span>
                </div>
                <div className="tech-title-row">
                  <button
                    type="button"
                    className="tech-card-name"
                    onClick={() => onSelectItem(leadItem, getFinish(leadItem))}
                  >
                    {leadItem.name}
                  </button>
                  <span className="tech-card-price">
                    {formatMoney(leadItem.variants[leadItem.defaultVariantIndex].price)}
                  </span>
                </div>
                <p className="tech-card-desc">{leadItem.shortDesc}</p>
                <div className="tech-card-footer">
                  <div className="tech-swatches" role="group" aria-label={`Finishes for ${leadItem.name}`}>
                    {leadItem.finishes.map((fid) => (
                      <button
                        key={fid}
                        type="button"
                        className={`tech-swatch${getFinish(leadItem) === fid ? ' is-active' : ''}`}
                        title={FINISH_META[fid].name}
                        aria-label={`${FINISH_META[fid].name} finish`}
                        aria-pressed={getFinish(leadItem) === fid}
                        onClick={() =>
                          setSelectedFinishes((prev) => ({ ...prev, [leadItem.id]: fid }))
                        }
                      >
                        <span style={{ background: FINISH_META[fid].dot }} />
                      </button>
                    ))}
                  </div>
                  <div className="tech-card-actions">
                    <button
                      type="button"
                      className="btn btn-primary btn-sm"
                      onClick={() =>
                        onQuickAdd(leadItem, getFinish(leadItem), leadItem.defaultVariantIndex)
                      }
                    >
                      Add to Bag
                    </button>
                    <button
                      type="button"
                      className="btn btn-ghost btn-sm"
                      onClick={() => onSelectItem(leadItem, getFinish(leadItem))}
                    >
                      Specs
                    </button>
                  </div>
                </div>
              </div>
            </article>

            <article className="tech-card">
              <div className="tech-media">
                <button
                  type="button"
                  className="tech-media-btn"
                  onClick={() => onSelectItem(sideItem, getFinish(sideItem))}
                  aria-label={`Inspect ${sideItem.name}`}
                >
                  <img
                    src={sideItem.image}
                    alt={sideItem.imageAlt}
                    loading="lazy"
                    decoding="async"
                    referrerPolicy="no-referrer"
                  />
                </button>
                <button
                  type="button"
                  className={`tech-wish-btn${
                    wishlistIds.includes(sideItem.id) ? ' is-active' : ''
                  }`}
                  aria-pressed={wishlistIds.includes(sideItem.id)}
                  aria-label={`Save ${sideItem.name} to wishlist`}
                  onClick={() => onToggleWishlist(sideItem.id)}
                >
                  <svg width="16" height="16" viewBox="0 0 256 256" fill={wishlistIds.includes(sideItem.id) ? 'currentColor' : 'none'} aria-hidden="true">
                    <path d="M128 216S28 160 28 92a52 52 0 0 1 100-20 52 52 0 0 1 100 20c0 68-100 124-100 124Z" stroke="currentColor" strokeWidth="20" strokeLinejoin="round" />
                  </svg>
                </button>
              </div>
              <div className="tech-card-body">
                <div className="tech-meta-line">
                  <span>{sideItem.material}</span>
                  <span aria-hidden="true">·</span>
                  <span>{sideItem.rating.toFixed(1)} ★ ({sideItem.reviewCount}*)</span>
                </div>
                <div className="tech-title-row">
                  <button
                    type="button"
                    className="tech-card-name"
                    onClick={() => onSelectItem(sideItem, getFinish(sideItem))}
                  >
                    {sideItem.name}
                  </button>
                  <span className="tech-card-price">
                    {formatMoney(sideItem.variants[sideItem.defaultVariantIndex].price)}
                  </span>
                </div>
                <p className="tech-card-desc">{sideItem.shortDesc}</p>
                <div className="tech-card-footer">
                  <div className="tech-swatches" role="group" aria-label={`Finishes for ${sideItem.name}`}>
                    {sideItem.finishes.map((fid) => (
                      <button
                        key={fid}
                        type="button"
                        className={`tech-swatch${getFinish(sideItem) === fid ? ' is-active' : ''}`}
                        title={FINISH_META[fid].name}
                        aria-label={`${FINISH_META[fid].name} finish`}
                        aria-pressed={getFinish(sideItem) === fid}
                        onClick={() =>
                          setSelectedFinishes((prev) => ({ ...prev, [sideItem.id]: fid }))
                        }
                      >
                        <span style={{ background: FINISH_META[fid].dot }} />
                      </button>
                    ))}
                  </div>
                  <button
                    type="button"
                    className="btn btn-primary btn-sm"
                    onClick={() =>
                      onQuickAdd(sideItem, getFinish(sideItem), sideItem.defaultVariantIndex)
                    }
                  >
                    Add
                  </button>
                </div>
              </div>
            </article>
          </div>
        ) : null}

        <div className="tech-bento-bottom">
          {gridItems.map((item) => {
            const finish = getFinish(item);
            const isWishlisted = wishlistIds.includes(item.id);
            const price = item.variants[item.defaultVariantIndex].price;
            return (
              <article key={item.id} className="tech-card">
                <div className="tech-media">
                  <button
                    type="button"
                    className="tech-media-btn"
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
                  <button
                    type="button"
                    className={`tech-wish-btn${isWishlisted ? ' is-active' : ''}`}
                    aria-pressed={isWishlisted}
                    aria-label={`Save ${item.name} to wishlist`}
                    onClick={() => onToggleWishlist(item.id)}
                  >
                    <svg width="15" height="15" viewBox="0 0 256 256" fill={isWishlisted ? 'currentColor' : 'none'} aria-hidden="true">
                      <path d="M128 216S28 160 28 92a52 52 0 0 1 100-20 52 52 0 0 1 100 20c0 68-100 124-100 124Z" stroke="currentColor" strokeWidth="20" strokeLinejoin="round" />
                    </svg>
                  </button>
                </div>
                <div className="tech-card-body">
                  <div className="tech-meta-line">
                    <span>{item.material}</span>
                    <span aria-hidden="true">·</span>
                    <span>{item.rating.toFixed(1)} ★</span>
                  </div>
                  <div className="tech-title-row">
                    <button
                      type="button"
                      className="tech-card-name"
                      onClick={() => onSelectItem(item, finish)}
                    >
                      {item.name}
                    </button>
                    <span className="tech-card-price">{formatMoney(price)}</span>
                  </div>
                  <div className="tech-card-footer">
                    <div className="tech-swatches" role="group" aria-label={`Finishes for ${item.name}`}>
                      {item.finishes.map((fid) => (
                        <button
                          key={fid}
                          type="button"
                          className={`tech-swatch${finish === fid ? ' is-active' : ''}`}
                          title={FINISH_META[fid].name}
                          aria-label={`${FINISH_META[fid].name} finish`}
                          aria-pressed={finish === fid}
                          onClick={() =>
                            setSelectedFinishes((prev) => ({ ...prev, [item.id]: fid }))
                          }
                        >
                          <span style={{ background: FINISH_META[fid].dot }} />
                        </button>
                      ))}
                    </div>
                    <button
                      type="button"
                      className="btn btn-primary btn-sm"
                      onClick={() => onQuickAdd(item, finish, item.defaultVariantIndex)}
                    >
                      Add
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        <p className="tech-footnote">
          *Hardware specs, ratings, and pricing shown are illustrative preview
          targets. Click any item to inspect dimensions, connectivity notes, and
          finish options.
        </p>
      </div>
    </section>
  );
}
