import { useState } from 'react';
import type { FormEvent, RefObject } from 'react';
import {
  FINISH_META,
  FLAT_SHIPPING_FEE,
  FREE_SHIPPING_THRESHOLD,
  FREIGHT_DELIVERY_FEE,
  PROMO_CODES,
  formatMoney,
} from '../data/products';
import type { BagItem, SavedOrder } from '../data/products';

interface CartDrawerProps {
  drawerRef: RefObject<HTMLElement | null>;
  closeBtnRef: RefObject<HTMLButtonElement | null>;
  open: boolean;
  bag: BagItem[];
  orders: SavedOrder[];
  appliedPromo: string | null;
  onClose: () => void;
  onUpdateQty: (idx: number, delta: number) => void;
  onRemoveItem: (idx: number) => void;
  onApplyPromo: (code: string | null) => { ok: boolean; message: string };
  onProceedCheckout: () => void;
  onBrowseCatalog: () => void;
}

export function CartDrawer({
  drawerRef,
  closeBtnRef,
  open,
  bag,
  orders,
  appliedPromo,
  onClose,
  onUpdateQty,
  onRemoveItem,
  onApplyPromo,
  onProceedCheckout,
  onBrowseCatalog,
}: CartDrawerProps) {
  const [view, setView] = useState<'bag' | 'orders'>('bag');
  const [promoInput, setPromoInput] = useState<string>('');
  const [promoMsg, setPromoMsg] = useState<{ text: string; ok: boolean } | null>(
    null
  );

  const totalQty = bag.reduce((sum, item) => sum + item.qty, 0);
  const subtotal = bag.reduce((sum, item) => sum + item.price * item.qty, 0);
  const hasFreight = bag.some((item) => item.isFreight);

  const promoDef = appliedPromo ? PROMO_CODES[appliedPromo] : null;
  const promoEligible =
    promoDef && subtotal >= promoDef.minSubtotal ? promoDef : null;
  const discount = promoEligible
    ? Math.round((subtotal * promoEligible.pct) / 100)
    : 0;

  const shippingCost =
    subtotal === 0
      ? 0
      : hasFreight
      ? FREIGHT_DELIVERY_FEE
      : subtotal - discount >= FREE_SHIPPING_THRESHOLD
      ? 0
      : FLAT_SHIPPING_FEE;

  const remainingForFree = Math.max(
    0,
    FREE_SHIPPING_THRESHOLD - (subtotal - discount)
  );
  const orderTotal = Math.max(0, subtotal - discount + shippingCost);

  const handlePromoSubmit = (e: FormEvent) => {
    e.preventDefault();
    const cleaned = promoInput.trim().toUpperCase();
    if (!cleaned) {
      setPromoMsg({ text: 'Enter a promo code such as MIA10.', ok: false });
      return;
    }
    const res = onApplyPromo(cleaned);
    setPromoMsg({ text: res.message, ok: res.ok });
    if (res.ok) setPromoInput('');
  };

  return (
    <>
      <div
        className={`drawer-backdrop${open ? ' is-open' : ''}`}
        id="drawer-backdrop"
        aria-hidden={!open}
        onClick={onClose}
      />
      <aside
        ref={drawerRef}
        className={`bag-drawer${open ? ' is-open' : ''}`}
        id="bag-drawer"
        role="dialog"
        aria-modal="true"
        aria-hidden={!open}
        aria-labelledby="drawer-title"
      >
        <div className="drawer-header">
          <div>
            <h2 id="drawer-title" className="drawer-title">
              {view === 'bag' ? `Bag (${totalQty})` : `Orders (${orders.length})`}
            </h2>
            {orders.length > 0 ? (
              <div className="drawer-mode-switch">
                <button
                  type="button"
                  className={`drawer-mode-btn${view === 'bag' ? ' is-active' : ''}`}
                  onClick={() => setView('bag')}
                >
                  Shopping Bag
                </button>
                <span aria-hidden="true">·</span>
                <button
                  type="button"
                  className={`drawer-mode-btn${
                    view === 'orders' ? ' is-active' : ''
                  }`}
                  onClick={() => setView('orders')}
                >
                  Order History
                </button>
              </div>
            ) : null}
          </div>
          <button
            ref={closeBtnRef}
            type="button"
            className="icon-btn"
            id="drawer-close"
            aria-label="Close bag"
            onClick={onClose}
          >
            <svg
              width="19"
              height="19"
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
        </div>

        <div className="drawer-body" id="drawer-body">
          {view === 'orders' ? (
            <div className="order-history-list">
              {orders.length === 0 ? (
                <div className="drawer-empty">
                  <p>No completed orders yet.</p>
                </div>
              ) : (
                orders.map((order) => (
                  <div key={order.orderRef} className="order-history-card">
                    <div className="order-history-top">
                      <span className="order-history-ref">{order.orderRef}</span>
                      <span className="order-history-total">
                        {formatMoney(order.total)}
                      </span>
                    </div>
                    <p className="order-history-meta">
                      {order.createdAt} · {order.items.length} item
                      {order.items.length === 1 ? '' : 's'} ·{' '}
                      {order.paymentMethod}
                    </p>
                    <p className="order-history-items">
                      {order.items
                        .map((i) => `${i.qty}× ${i.name}`)
                        .join(', ')}
                    </p>
                  </div>
                ))
              )}
            </div>
          ) : (
            <>
              <div
                className="drawer-empty"
                id="drawer-empty"
                hidden={bag.length > 0}
              >
                <p>Your bag is empty.</p>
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

              <div
                className="drawer-items"
                id="drawer-items"
                hidden={bag.length === 0}
              >
                {bag.map((item, idx) => (
                  <div
                    key={`${item.productId}-${item.finish}-${item.size}`}
                    className="bag-item"
                  >
                    <div className="bag-item-thumb-wrap">
                      {item.isFlaskCutout ? (
                        <div
                          className="flask-media-frame is-thumb"
                          data-finish={item.finish}
                        >
                          <img
                            src={item.image}
                            alt={item.name}
                            className="bag-item-thumb-img"
                            referrerPolicy="no-referrer"
                          />
                        </div>
                      ) : (
                        <img
                          src={item.image}
                          alt={item.name}
                          className="bag-item-photo-thumb"
                          referrerPolicy="no-referrer"
                        />
                      )}
                    </div>
                    <div className="bag-item-info">
                      <div className="bag-item-title-line">
                        <span className="bag-item-name">{item.name}</span>
                        <span className="bag-item-line-price">
                          {formatMoney(item.price * item.qty)}
                        </span>
                      </div>
                      <div className="bag-item-meta">
                        {FINISH_META[item.finish].name} · {item.size}
                      </div>
                      <div className="bag-qty-row">
                        <button
                          type="button"
                          className="qty-btn"
                          aria-label={`Decrease quantity of ${item.name}`}
                          onClick={() => onUpdateQty(idx, -1)}
                        >
                          −
                        </button>
                        <span className="bag-qty">{item.qty}</span>
                        <button
                          type="button"
                          className="qty-btn"
                          aria-label={`Increase quantity of ${item.name}`}
                          onClick={() => onUpdateQty(idx, 1)}
                        >
                          +
                        </button>
                        <button
                          type="button"
                          className="bag-remove-btn"
                          onClick={() => onRemoveItem(idx)}
                        >
                          Remove
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </>
          )}
        </div>

        {view === 'bag' ? (
          <div
            className="drawer-footer"
            id="drawer-footer"
            hidden={bag.length === 0}
          >
            <div className="drawer-shipping-bar">
              {hasFreight
                ? 'Curbside architectural freight delivery included for steel doors'
                : remainingForFree > 0
                ? `Add ${formatMoney(remainingForFree)} more for free shipping`
                : 'Complimentary standard shipping unlocked'}
            </div>

            <form className="promo-form" onSubmit={handlePromoSubmit}>
              <input
                type="text"
                className="promo-input"
                placeholder="Promo code (MIA10)"
                value={promoInput}
                onChange={(e) => setPromoInput(e.target.value)}
                aria-label="Promo code"
              />
              <button type="submit" className="btn btn-ghost btn-sm">
                Apply
              </button>
            </form>
            {appliedPromo ? (
              <div className="promo-applied-line">
                <span>
                  {appliedPromo} applied
                  {promoEligible
                    ? ` (−${promoEligible.pct}%)`
                    : ` (needs $${promoDef?.minSubtotal}+)`}
                </span>
                <button
                  type="button"
                  className="bag-remove-btn"
                  onClick={() => {
                    onApplyPromo(null);
                    setPromoMsg(null);
                  }}
                >
                  Clear
                </button>
              </div>
            ) : promoMsg ? (
              <p
                className={`promo-msg${promoMsg.ok ? ' is-ok' : ' is-err'}`}
              >
                {promoMsg.text}
              </p>
            ) : null}

            <div className="drawer-summary-row">
              <span>Subtotal</span>
              <span className="drawer-total">{formatMoney(subtotal)}</span>
            </div>
            {discount > 0 ? (
              <div className="drawer-summary-row promo-discount-row">
                <span>Promo discount</span>
                <span className="drawer-total">−{formatMoney(discount)}</span>
              </div>
            ) : null}
            <div className="drawer-summary-row">
              <span>{hasFreight ? 'Freight delivery' : 'Shipping'}</span>
              <span className="drawer-total">
                {shippingCost === 0 ? 'Free' : formatMoney(shippingCost)}
              </span>
            </div>
            <div className="drawer-total-row">
              <span>Total</span>
              <span className="drawer-total">{formatMoney(orderTotal)}</span>
            </div>
            <button
              type="button"
              className="btn btn-primary btn-full"
              id="checkout-btn"
              onClick={onProceedCheckout}
            >
              Proceed to Checkout — {formatMoney(orderTotal)}
            </button>
          </div>
        ) : null}
      </aside>
    </>
  );
}
