import { useEffect } from 'react';
import { PRODUCTS, formatMoney } from '../data/products';
import type { FinishId, Product } from '../data/products';

interface WishlistDrawerProps {
  open: boolean;
  wishlistIds: string[];
  onClose: () => void;
  onRemove: (productId: string) => void;
  onMoveToBag: (product: Product, finish: FinishId, variantIndex: number) => void;
  onRequestQuote: (product: Product) => void;
  onInspect: (product: Product, finish: FinishId) => void;
  onBrowseCatalog: () => void;
}

export function WishlistDrawer({
  open,
  wishlistIds,
  onClose,
  onRemove,
  onMoveToBag,
  onRequestQuote,
  onInspect,
  onBrowseCatalog,
}: WishlistDrawerProps) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  const savedProducts = wishlistIds
    .map((id) => PRODUCTS.find((p) => p.id === id))
    .filter((p): p is Product => Boolean(p));

  return (
    <>
      <div
        className={`drawer-backdrop${open ? ' is-open' : ''}`}
        aria-hidden={!open}
        onClick={onClose}
      />
      <aside
        className={`bag-drawer wishlist-drawer${open ? ' is-open' : ''}`}
        role="dialog"
        aria-modal="true"
        aria-hidden={!open}
        aria-labelledby="wishlist-drawer-title"
      >
        <div className="drawer-header">
          <div>
            <h2 id="wishlist-drawer-title" className="drawer-title">
              Saved ({savedProducts.length})
            </h2>
            <p className="drawer-subtitle">Your private shortlist</p>
          </div>
          <button
            type="button"
            className="icon-btn"
            aria-label="Close wishlist"
            onClick={onClose}
          >
            <svg width="19" height="19" viewBox="0 0 256 256" fill="none" aria-hidden="true">
              <line x1="200" y1="56" x2="56" y2="200" stroke="currentColor" strokeWidth="20" strokeLinecap="round" />
              <line x1="200" y1="200" x2="56" y2="56" stroke="currentColor" strokeWidth="20" strokeLinecap="round" />
            </svg>
          </button>
        </div>

        <div className="drawer-body">
          {savedProducts.length === 0 ? (
            <div className="drawer-empty">
              <p>No saved pieces yet. Tap the heart on any item to shortlist it.</p>
              <button
                type="button"
                className="btn btn-primary btn-sm"
                onClick={() => {
                  onClose();
                  onBrowseCatalog();
                }}
              >
                Browse Collection
              </button>
            </div>
          ) : (
            <div className="drawer-items">
              {savedProducts.map((product) => {
                const variant = product.variants[product.defaultVariantIndex];
                const defaultFinish = product.finishes[0];
                return (
                  <div key={product.id} className="bag-item">
                    <button
                      type="button"
                      className="bag-item-thumb-wrap wishlist-thumb-btn"
                      onClick={() => {
                        onClose();
                        onInspect(product, defaultFinish);
                      }}
                      aria-label={`Inspect ${product.name}`}
                    >
                      <img
                        src={product.image}
                        alt={product.imageAlt}
                        className="bag-item-photo-thumb"
                        referrerPolicy="no-referrer"
                      />
                    </button>
                    <div className="bag-item-info">
                      <div className="bag-item-title-line">
                        <span className="bag-item-name">{product.name}</span>
                        <span className="bag-item-line-price">
                          {formatMoney(variant.price)}
                        </span>
                      </div>
                      <div className="bag-item-meta">
                        {product.categoryLabel} · {variant.label}
                      </div>
                      <div className="wishlist-item-actions">
                        {product.isQuoteOnly ? (
                          <button
                            type="button"
                            className="btn btn-primary btn-sm"
                            onClick={() => {
                              onClose();
                              onRequestQuote(product);
                            }}
                          >
                            Request Quote
                          </button>
                        ) : (
                          <button
                            type="button"
                            className="btn btn-primary btn-sm"
                            onClick={() =>
                              onMoveToBag(
                                product,
                                defaultFinish,
                                product.defaultVariantIndex
                              )
                            }
                          >
                            Move to Bag
                          </button>
                        )}
                        <button
                          type="button"
                          className="bag-remove-btn"
                          onClick={() => onRemove(product.id)}
                        >
                          Remove
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </aside>
    </>
  );
}
