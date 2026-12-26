import { useEffect, useState } from 'react';
import type { PointerEvent as ReactPointerEvent } from 'react';
import { FINISH_META, FLASK_CUTOUT_IMG, formatMoney } from '../data/products';
import type { FinishId, Product } from '../data/products';

interface ProductModalProps {
  product: Product | null;
  initialFinish: FinishId;
  isWishlisted: boolean;
  onClose: () => void;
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
  onToggleWishlist,
  onRequestQuote,
  onAddToBag,
}: ProductModalProps) {
  const [finish, setFinish] = useState<FinishId>(initialFinish);
  const [variantIdx, setVariantIdx] = useState<number>(0);
  const [qty, setQty] = useState<number>(1);
  const [zoomed, setZoomed] = useState<boolean>(false);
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
    setZoomed(false);
  }, [product, initialFinish]);

  useEffect(() => {
    if (!product) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [product, onClose]);

  if (!product) return null;

  const variant = product.variants[variantIdx] ?? product.variants[0];
  const lineTotal = variant.price * qty;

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
        className="product-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="product-modal-title"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          className="icon-btn modal-close-btn"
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
              strokeWidth="20"
              strokeLinecap="round"
            />
            <line
              x1="200"
              y1="200"
              x2="56"
              y2="56"
              stroke="currentColor"
              strokeWidth="20"
              strokeLinecap="round"
            />
          </svg>
        </button>

        <div className="product-modal-grid">
          <div
            className={`product-modal-media${zoomed ? ' is-zoomed' : ''}`}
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
            {product.isFlaskCutout ? (
              <div
                className="flask-media-frame is-order"
                data-finish={finish}
                style={{ maxHeight: '420px' }}
              >
                <img
                  src={FLASK_CUTOUT_IMG}
                  alt={`${product.name} in ${FINISH_META[finish].name}`}
                  className="order-flask-img"
                  decoding="async"
                  referrerPolicy="no-referrer"
                />
                <div className="flask-sheen" aria-hidden="true" />
              </div>
            ) : (
              <img
                src={product.image}
                alt={product.imageAlt}
                className="product-modal-img"
                style={{
                  transform: zoomed ? 'scale(1.85)' : 'scale(1)',
                  transformOrigin: `${zoomOrigin.x}% ${zoomOrigin.y}%`,
                }}
                referrerPolicy="no-referrer"
              />
            )}
            <span className="modal-zoom-hint">
              {zoomed ? 'Click to reset zoom' : 'Click image to zoom'}
            </span>
          </div>

          <div className="product-modal-body">
            <div className="product-meta-line">
              <span>{product.categoryLabel}</span>
              <span aria-hidden="true">·</span>
              <span>SKU {product.sku}</span>
              <span aria-hidden="true">·</span>
              <span>
                {product.rating.toFixed(1)} ★ ({product.reviewCount})
              </span>
            </div>

            <h2 id="product-modal-title" className="product-modal-title">
              {product.name}
            </h2>
            <div className="modal-price-row">
              <p className="product-modal-price">{formatMoney(variant.price)}</p>
              {product.compareAtPrice && product.compareAtPrice > variant.price ? (
                <span className="product-compare-price modal-compare-price">
                  {formatMoney(product.compareAtPrice)}
                </span>
              ) : null}
            </div>
            {variant.price >= 2000 ? (
              <p className="modal-financing-note">
                Illustrative 60-month estimate: ~{formatMoney(Math.round(variant.price / 60))}/mo
                (no live lender connected).
              </p>
            ) : null}
            <p className="product-modal-desc">{product.description}</p>

            <p className="product-modal-stock">
              {product.inStock ? 'Preview status: In stock' : 'Backorder'} · {product.leadTime}{' '}
              · {product.warranty}
            </p>

            <div className="config-group modal-config-tight">
              <span className="config-label">
                Finish — {FINISH_META[finish].name}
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

            <div className="config-group modal-config-tight">
              <span className="config-label">
                {product.category === 'doors'
                  ? 'Door Size'
                  : product.category === 'apparel'
                  ? 'Apparel Size'
                  : product.category === 'hoodies'
                  ? 'Size & Pack'
                  : product.category === 'appliances'
                  ? 'Capacity & Power'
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

            <div className="spec-list modal-spec-list">
              <div className="spec-row">
                <span className="spec-key">Sample Serial Code</span>
                <span className="spec-val spec-mono">{product.serialCode}</span>
              </div>
              {variant.dimensions ? (
                <div className="spec-row">
                  <span className="spec-key">Dimensions</span>
                  <span className="spec-val">{variant.dimensions}</span>
                </div>
              ) : null}
              {variant.power ? (
                <div className="spec-row">
                  <span className="spec-key">Power Rating</span>
                  <span className="spec-val">{variant.power}</span>
                </div>
              ) : null}
              {variant.weight ? (
                <div className="spec-row">
                  <span className="spec-key">Weight</span>
                  <span className="spec-val">{variant.weight}</span>
                </div>
              ) : null}
              {product.specs.map((spec) => (
                <div key={spec.label} className="spec-row">
                  <span className="spec-key">{spec.label}</span>
                  <span className="spec-val">{spec.value}</span>
                </div>
              ))}
            </div>

            <div className="product-modal-actions">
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
