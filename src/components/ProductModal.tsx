import { useEffect, useMemo, useState } from 'react';
import type { PointerEvent as ReactPointerEvent } from 'react';
import {
  FINISH_META,
  FLASK_CUTOUT_IMG,
  PRODUCTS,
  formatMoney,
} from '../data/products';
import type { FinishId, Product } from '../data/products';

type DetailTab = 'specs' | 'shipping' | 'honesty';

interface ProductModalProps {
  product: Product | null;
  initialFinish: FinishId;
  isWishlisted: boolean;
  onClose: () => void;
  onSelectRelated: (product: Product, finish: FinishId) => void;
  onToggleWishlist: (productId: string) => void;
  onRequestQuote: (product: Product) => void;
  onAddToBag: (
    product: Product,
    finish: FinishId,
    variantIndex: number,
    qty: number
  ) => void;
}

export function ProductModal({
  product,
  initialFinish,
  isWishlisted,
  onClose,
  onSelectRelated,
  onToggleWishlist,
  onRequestQuote,
  onAddToBag,
}: ProductModalProps) {
  const [finish, setFinish] = useState<FinishId>(initialFinish);
  const [variantIdx, setVariantIdx] = useState<number>(0);
  const [qty, setQty] = useState<number>(1);
  const [detailTab, setDetailTab] = useState<DetailTab>('specs');
  const [zoomed, setZoomed] = useState<boolean>(false);
  const [imgFailed, setImgFailed] = useState<boolean>(false);
  const [zoomOrigin, setZoomOrigin] = useState<{ x: number; y: number }>({
    x: 50,
    y: 50,
  });

  useEffect(() => {
    if (!product) return;
    setFinish(
      product.finishes.includes(initialFinish)
        ? initialFinish
        : product.finishes[0]
    );
    setVariantIdx(product.defaultVariantIndex);
    setQty(1);
    setDetailTab('specs');
    setZoomed(false);
    setImgFailed(false);
  }, [product, initialFinish]);

  useEffect(() => {
    if (!product) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [product, onClose]);

  const relatedProducts = useMemo(() => {
    if (!product) return [];
    return PRODUCTS.filter(
      (item) => item.category === product.category && item.id !== product.id
    ).slice(0, 3);
  }, [product]);

  if (!product) return null;

  const variant = product.variants[variantIdx] ?? product.variants[0];
  const lineTotal = variant.price * qty;
  const savings =
    product.compareAtPrice && product.compareAtPrice > variant.price
      ? product.compareAtPrice - variant.price
      : 0;

  const handleZoomMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (!zoomed) return;
    const rect = e.currentTarget.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    setZoomOrigin({
      x: Math.max(0, Math.min(100, ((e.clientX - rect.left) / rect.width) * 100)),
      y: Math.max(0, Math.min(100, ((e.clientY - rect.top) / rect.height) * 100)),
    });
  };

  return (
    <div
      className="modal-backdrop is-open"
      role="presentation"
      onClick={onClose}
    >
      <div
        className="product-modal pdp-sheet"
        role="dialog"
        aria-modal="true"
        aria-labelledby="product-modal-title"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          className="icon-btn modal-close-btn pdp-close-btn"
          aria-label="Close product details"
          onClick={onClose}
        >
          <svg
            width="18"
            height="18"
            viewBox="0 0 256 256"
            fill="none"
            aria-hidden="true"
          >
            <line
              x1="200"
              y1="56"
              x2="56"
              y2="200"
              stroke="currentColor"
              strokeWidth="22"
              strokeLinecap="round"
            />
            <line
              x1="200"
              y1="200"
              x2="56"
              y2="56"
              stroke="currentColor"
              strokeWidth="22"
              strokeLinecap="round"
            />
          </svg>
        </button>

        <div className="pdp-split">
          {/* Left Sticky Gallery Column */}
          <div className="pdp-gallery-col">
            <div
              className={`pdp-media-frame${zoomed ? ' is-zoomed' : ''}`}
              data-finish={!product.isFlaskCutout ? finish : undefined}
              onClick={() => setZoomed((z) => !z)}
              onPointerMove={handleZoomMove}
              onPointerLeave={() => setZoomed(false)}
              role="button"
              tabIndex={0}
              aria-label={zoomed ? 'Reset image zoom' : 'Zoom product image'}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  setZoomed((z) => !z);
                }
              }}
            >
              {imgFailed ? (
                <div className="product-img-fallback" aria-hidden="true">
                  <span>{product.sku}</span>
                  <strong>{product.name}</strong>
                </div>
              ) : product.isFlaskCutout ? (
                <div
                  className="flask-media-frame is-order"
                  data-finish={finish}
                  style={{ maxHeight: '360px' }}
                >
                  <img
                    src={FLASK_CUTOUT_IMG}
                    alt={`${product.name} in ${FINISH_META[finish].name}`}
                    className="order-flask-img"
                    decoding="async"
                    referrerPolicy="no-referrer"
                    onError={() => setImgFailed(true)}
                  />
                  <div className="flask-sheen" aria-hidden="true" />
                </div>
              ) : (
                <img
                  src={product.image}
                  alt={product.imageAlt}
                  className="pdp-hero-img"
                  style={{
                    transform: zoomed ? 'scale(1.85)' : 'scale(1)',
                    transformOrigin: `${zoomOrigin.x}% ${zoomOrigin.y}%`,
                  }}
                  referrerPolicy="no-referrer"
                  onError={() => setImgFailed(true)}
                />
              )}
              {!product.isFlaskCutout && !imgFailed ? (
                <span className="pdp-finish-preview-tag" aria-live="polite">
                  <span
                    className="pdp-finish-preview-dot"
                    style={{ background: FINISH_META[finish].dot }}
                    aria-hidden="true"
                  />
                  {FINISH_META[finish].name} tint preview
                </span>
              ) : null}
              <span className="modal-zoom-hint">
                {zoomed ? 'Click to reset' : 'Click to zoom'}
              </span>
            </div>

            <div className="pdp-gallery-facts">
              <div>
                <span>Material Target</span>
                <strong>{product.material}</strong>
              </div>
              <div>
                <span>Warranty Target</span>
                <strong>{product.warranty}</strong>
              </div>
              <div>
                <span>Lead Time</span>
                <strong>{product.leadTime}</strong>
              </div>
              <div>
                <span>Sample Serial</span>
                <strong className="spec-mono">{product.serialCode}</strong>
              </div>
            </div>
          </div>

          {/* Right Scrollable Purchase Module */}
          <div className="pdp-info-col">
            <div className="pdp-info-scroll">
              <div className="pdp-breadcrumb">
                <span>Catalog</span>
                <span aria-hidden="true">/</span>
                <span>{product.categoryLabel}</span>
                <span aria-hidden="true">/</span>
                <span>{product.sku}</span>
              </div>

              <h2 id="product-modal-title" className="pdp-title">
                {product.name}
              </h2>

              <div className="pdp-price-bar">
                <span className="pdp-price">{formatMoney(variant.price)}</span>
                {savings > 0 && product.compareAtPrice ? (
                  <>
                    <span className="pdp-compare">
                      {formatMoney(product.compareAtPrice)}
                    </span>
                    <span className="pdp-savings">
                      Save {formatMoney(savings)}
                    </span>
                  </>
                ) : null}
                <span
                  className="pdp-rating"
                  title="Illustrative preview rating"
                >
                  {product.rating.toFixed(1)} ★ ({product.reviewCount}*)
                </span>
              </div>

              {variant.price >= 2000 ? (
                <p className="modal-financing-note">
                  Illustrative 60-month estimate: ~
                  {formatMoney(Math.round(variant.price / 60))}/mo (no live
                  lender connected).
                </p>
              ) : null}

              <p className="pdp-desc">{product.description}</p>

              {/* Finish Selection */}
              <div className="pdp-config-block">
                <span className="config-label">
                  Finish — {FINISH_META[finish].name} ({FINISH_META[finish].coat})
                </span>
                <div className="option-row">
                  {product.finishes.map((fid) => (
                    <button
                      key={fid}
                      type="button"
                      className={`pill-option pill-option-sm${
                        finish === fid ? ' is-active' : ''
                      }`}
                      aria-pressed={finish === fid}
                      onClick={() => setFinish(fid)}
                    >
                      <span
                        className="dot"
                        style={{ background: FINISH_META[fid].dot }}
                      />
                      {FINISH_META[fid].name}
                    </button>
                  ))}
                </div>
              </div>

              {/* Variant Selection */}
              <div className="pdp-config-block">
                <span className="config-label">
                  {product.category === 'doors'
                    ? 'Door Size'
                    : product.category === 'apparel'
                    ? 'Apparel Size'
                    : product.category === 'hoodies'
                    ? 'Size & Fit'
                    : product.category === 'appliances'
                    ? 'Voltage / Edition'
                    : 'Size / Configuration'}
                </span>
                <div className="option-row">
                  {product.variants.map((v, idx) => (
                    <button
                      key={v.label}
                      type="button"
                      className={`pill-option pill-option-sm${
                        variantIdx === idx ? ' is-active' : ''
                      }`}
                      aria-pressed={variantIdx === idx}
                      onClick={() => setVariantIdx(idx)}
                    >
                      {v.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Clean Detail Tabs */}
              <div className="pdp-tabs" role="tablist" aria-label="Product information">
                <button
                  type="button"
                  role="tab"
                  aria-selected={detailTab === 'specs'}
                  className={`pdp-tab${detailTab === 'specs' ? ' is-active' : ''}`}
                  onClick={() => setDetailTab('specs')}
                >
                  Specifications
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={detailTab === 'shipping'}
                  className={`pdp-tab${detailTab === 'shipping' ? ' is-active' : ''}`}
                  onClick={() => setDetailTab('shipping')}
                >
                  Shipping &amp; Care
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={detailTab === 'honesty'}
                  className={`pdp-tab${detailTab === 'honesty' ? ' is-active' : ''}`}
                  onClick={() => setDetailTab('honesty')}
                >
                  Preview Note
                </button>
              </div>

              {detailTab === 'specs' ? (
                <div className="spec-list pdp-spec-panel">
                  {variant.dimensions ? (
                    <div className="spec-row">
                      <span className="spec-key">Dimensions</span>
                      <span className="spec-val">{variant.dimensions}</span>
                    </div>
                  ) : null}
                  {variant.weight ? (
                    <div className="spec-row">
                      <span className="spec-key">Weight</span>
                      <span className="spec-val">{variant.weight}</span>
                    </div>
                  ) : null}
                  {variant.power ? (
                    <div className="spec-row">
                      <span className="spec-key">Power Rating</span>
                      <span className="spec-val">{variant.power}</span>
                    </div>
                  ) : null}
                  {product.specs.map((spec) => (
                    <div key={spec.label} className="spec-row">
                      <span className="spec-key">{spec.label}</span>
                      <span className="spec-val">{spec.value}</span>
                    </div>
                  ))}
                </div>
              ) : detailTab === 'shipping' ? (
                <div className="pdp-text-panel">
                  <p>
                    <strong>Dispatch target:</strong> {product.leadTime}. Orders
                    over $75 qualify for free standard shipping in this preview
                    cart calculator; freight items quote individually.
                  </p>
                  <p>
                    <strong>Warranty &amp; returns concept:</strong>{' '}
                    {product.warranty}. Blanket hoodies and apparel carry a
                    30-day unworn exchange policy concept.
                  </p>
                </div>
              ) : (
                <div className="pdp-text-panel">
                  <p>
                    *This product detail sheet displays illustrative preview
                    pricing, target materials, and sample ratings. No real card
                    payment or external warehouse fulfillment is executed on
                    this storefront preview.
                  </p>
                  <p>
                    Check the sample code{' '}
                    <span className="spec-mono">{product.serialCode}</span> in
                    the Verification Lab section to test local serial lookups.
                  </p>
                </div>
              )}

              {/* Related Products */}
              {relatedProducts.length > 0 ? (
                <div className="pdp-related">
                  <span className="config-label">More in {product.categoryLabel}</span>
                  <div className="pdp-related-grid">
                    {relatedProducts.map((rel) => (
                      <button
                        key={rel.id}
                        type="button"
                        className="pdp-related-card"
                        onClick={() => onSelectRelated(rel, rel.finishes[0])}
                      >
                        <img
                          src={rel.image}
                          alt={rel.imageAlt}
                          loading="lazy"
                          referrerPolicy="no-referrer"
                        />
                        <div>
                          <strong>{rel.name}</strong>
                          <span>
                            {formatMoney(
                              rel.variants[rel.defaultVariantIndex].price
                            )}
                          </span>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              ) : null}
            </div>

            {/* Always-Visible Pinned Bottom Action Bar */}
            <div className="pdp-sticky-bar">
              {product.isQuoteOnly ? (
                <button
                  type="button"
                  className="btn btn-primary modal-add-cta"
                  onClick={() => {
                    onClose();
                    onRequestQuote(product);
                  }}
                >
                  Request Custom Quote
                </button>
              ) : (
                <>
                  <div className="modal-qty-picker" aria-label="Quantity">
                    <button
                      type="button"
                      className="qty-btn"
                      aria-label="Decrease quantity"
                      onClick={() => setQty((q) => Math.max(1, q - 1))}
                    >
                      −
                    </button>
                    <span className="bag-qty">{qty}</span>
                    <button
                      type="button"
                      className="qty-btn"
                      aria-label="Increase quantity"
                      onClick={() => setQty((q) => Math.min(20, q + 1))}
                    >
                      +
                    </button>
                  </div>
                  <button
                    type="button"
                    className="btn btn-primary modal-add-cta"
                    onClick={() => {
                      onAddToBag(product, finish, variantIdx, qty);
                      onClose();
                    }}
                  >
                    Add to Bag — {formatMoney(lineTotal)}
                  </button>
                </>
              )}
              <button
                type="button"
                className={`btn btn-ghost modal-wish-btn${
                  isWishlisted ? ' is-active' : ''
                }`}
                aria-pressed={isWishlisted}
                onClick={() => onToggleWishlist(product.id)}
              >
                {isWishlisted ? 'Saved' : 'Save'}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
