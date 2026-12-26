import { useEffect, useState } from 'react';
import type { FormEvent } from 'react';
import {
  EXPRESS_SHIPPING_FEE,
  FLAT_SHIPPING_FEE,
  FREE_SHIPPING_THRESHOLD,
  FREIGHT_DELIVERY_FEE,
  PROMO_CODES,
  formatMoney,
} from '../data/products';
import type { BagItem, SavedOrder } from '../data/products';

interface CheckoutModalProps {
  open: boolean;
  bag: BagItem[];
  appliedPromo: string | null;
  onClose: () => void;
  onCompleteOrder: (order: SavedOrder) => void;
}

type PaymentMethod = 'Card' | 'Bank Transfer' | 'Cash on Delivery';

export function CheckoutModal({
  open,
  bag,
  appliedPromo,
  onClose,
  onCompleteOrder,
}: CheckoutModalProps) {
  const [step, setStep] = useState<'shipping' | 'payment' | 'done'>('shipping');
  const [name, setName] = useState<string>('');
  const [email, setEmail] = useState<string>('');
  const [phone, setPhone] = useState<string>('');
  const [address, setAddress] = useState<string>('');
  const [city, setCity] = useState<string>('');
  const [postal, setPostal] = useState<string>('');
  const [delivery, setDelivery] = useState<'standard' | 'express'>('standard');
  const [payment, setPayment] = useState<PaymentMethod>('Card');
  const [error, setError] = useState<string>('');
  const [confirmed, setConfirmed] = useState<SavedOrder | null>(null);

  useEffect(() => {
    if (!open) return;
    setStep('shipping');
    setError('');
    setConfirmed(null);
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  const subtotal = bag.reduce((sum, item) => sum + item.price * item.qty, 0);
  const hasFreight = bag.some((item) => item.isFreight);
  const promoDef = appliedPromo ? PROMO_CODES[appliedPromo] : null;
  const discount =
    promoDef && subtotal >= promoDef.minSubtotal
      ? Math.round((subtotal * promoDef.pct) / 100)
      : 0;
  const shipping = hasFreight
    ? FREIGHT_DELIVERY_FEE
    : delivery === 'express'
    ? EXPRESS_SHIPPING_FEE
    : subtotal - discount >= FREE_SHIPPING_THRESHOLD
    ? 0
    : FLAT_SHIPPING_FEE;
  const total = Math.max(0, subtotal - discount + shipping);

  const handleShippingNext = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !address.trim() || !city.trim()) {
      setError('Please complete your name, email, street address, and city.');
      return;
    }
    setError('');
    setStep('payment');
  };

  const handlePlaceOrder = (e: FormEvent) => {
    e.preventDefault();
    const orderRef = `MS-${Math.floor(10000 + Math.random() * 89999)}`;
    const newOrder: SavedOrder = {
      orderRef,
      createdAt: new Date().toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
      }),
      customerName: name.trim(),
      email: email.trim(),
      city: city.trim(),
      address: address.trim(),
      paymentMethod: payment,
      deliveryMethod: hasFreight
        ? 'Curbside Steel Freight'
        : delivery === 'express'
        ? 'Express Air (1–2 days)'
        : 'Standard Ground (3–5 days)',
      subtotal,
      discount,
      shipping,
      total,
      items: bag,
    };
    setConfirmed(newOrder);
    setStep('done');
    onCompleteOrder(newOrder);
  };

  return (
    <div
      className="modal-backdrop is-open"
      role="presentation"
      onClick={onClose}
    >
      <div
        className="checkout-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="checkout-modal-title"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="checkout-modal-header">
          <div>
            <p className="section-kicker">
              {step === 'done'
                ? 'Order Confirmed'
                : step === 'shipping'
                ? 'Step 1 of 2 · Shipping'
                : 'Step 2 of 2 · Payment'}
            </p>
            <h2 id="checkout-modal-title" className="checkout-title">
              {step === 'done' ? 'Thank you for your order.' : 'Checkout'}
            </h2>
          </div>
          <button
            type="button"
            className="icon-btn"
            aria-label="Close checkout"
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
        </div>

        {step === 'done' && confirmed ? (
          <div className="checkout-confirmation">
            <div className="confirm-ref-banner">
              Order {confirmed.orderRef} Confirmed — Preparing Shipment
            </div>
            <p className="confirm-copy">
              A confirmation copy has been recorded for{' '}
              <strong>{confirmed.email}</strong>. Orders ship to{' '}
              {confirmed.address}, {confirmed.city} via{' '}
              {confirmed.deliveryMethod}.
            </p>
            <div className="spec-list modal-spec-list">
              {confirmed.items.map((item) => (
                <div
                  key={`${item.productId}-${item.finish}-${item.size}`}
                  className="spec-row"
                >
                  <span className="spec-key">
                    {item.qty}× {item.name} ({item.size})
                  </span>
                  <span className="spec-val">
                    {formatMoney(item.price * item.qty)}
                  </span>
                </div>
              ))}
              {confirmed.discount > 0 ? (
                <div className="spec-row">
                  <span className="spec-key">Promo discount</span>
                  <span className="spec-val">
                    −{formatMoney(confirmed.discount)}
                  </span>
                </div>
              ) : null}
              <div className="spec-row">
                <span className="spec-key">Delivery</span>
                <span className="spec-val">
                  {confirmed.shipping === 0
                    ? 'Free'
                    : formatMoney(confirmed.shipping)}
                </span>
              </div>
              <div className="spec-row">
                <span className="spec-key">
                  <strong>Total ({confirmed.paymentMethod})</strong>
                </span>
                <span className="spec-val">
                  <strong>{formatMoney(confirmed.total)}</strong>
                </span>
              </div>
            </div>
            <button
              type="button"
              className="btn btn-primary btn-full"
              onClick={onClose}
            >
              Continue Shopping
            </button>
          </div>
        ) : (
          <div className="checkout-grid">
            {step === 'shipping' ? (
              <form className="checkout-form" onSubmit={handleShippingNext}>
                <div className="form-row-2">
                  <label className="form-field">
                    <span>Full Name</span>
                    <input
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Alex Mercer"
                      required
                    />
                  </label>
                  <label className="form-field">
                    <span>Email</span>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="alex@example.com"
                      required
                    />
                  </label>
                </div>

                <label className="form-field">
                  <span>Phone Number</span>
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+1 (555) 234-5678"
                  />
                </label>

                <label className="form-field">
                  <span>Street Address</span>
                  <input
                    type="text"
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    placeholder="420 Alpine Ridge Way"
                    required
                  />
                </label>

                <div className="form-row-2">
                  <label className="form-field">
                    <span>City</span>
                    <input
                      type="text"
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      placeholder="Denver"
                      required
                    />
                  </label>
                  <label className="form-field">
                    <span>Postal Code</span>
                    <input
                      type="text"
                      value={postal}
                      onChange={(e) => setPostal(e.target.value)}
                      placeholder="80202"
                    />
                  </label>
                </div>

                {!hasFreight ? (
                  <div className="delivery-choice-row">
                    <button
                      type="button"
                      className={`choice-card${
                        delivery === 'standard' ? ' is-active' : ''
                      }`}
                      onClick={() => setDelivery('standard')}
                    >
                      <span>Standard (3–5 days)</span>
                      <strong>
                        {subtotal - discount >= FREE_SHIPPING_THRESHOLD
                          ? 'Free'
                          : formatMoney(FLAT_SHIPPING_FEE)}
                      </strong>
                    </button>
                    <button
                      type="button"
                      className={`choice-card${
                        delivery === 'express' ? ' is-active' : ''
                      }`}
                      onClick={() => setDelivery('express')}
                    >
                      <span>Express (1–2 days)</span>
                      <strong>{formatMoney(EXPRESS_SHIPPING_FEE)}</strong>
                    </button>
                  </div>
                ) : (
                  <p className="checkout-note">
                    Your order contains architectural steel doors — scheduled
                    curbside freight delivery ({formatMoney(FREIGHT_DELIVERY_FEE)}
                    ) will be arranged by phone.
                  </p>
                )}

                {error ? <p className="form-error">{error}</p> : null}

                <button type="submit" className="btn btn-primary btn-full">
                  Continue to Payment
                </button>
              </form>
            ) : (
              <form className="checkout-form" onSubmit={handlePlaceOrder}>
                <div className="payment-methods">
                  {(['Card', 'Bank Transfer', 'Cash on Delivery'] as PaymentMethod[]).map(
                    (method) => (
                      <button
                        key={method}
                        type="button"
                        className={`choice-card${
                          payment === method ? ' is-active' : ''
                        }`}
                        onClick={() => setPayment(method)}
                      >
                        <span>{method}</span>
                      </button>
                    )
                  )}
                </div>

                {payment === 'Card' ? (
                  <div className="demo-card-fields">
                    <label className="form-field">
                      <span>Cardholder Name</span>
                      <input type="text" defaultValue={name} placeholder="Name on card" />
                    </label>
                    <label className="form-field">
                      <span>Card Number (Demo Storefront)</span>
                      <input type="text" placeholder="4242 •••• •••• 4242" />
                    </label>
                    <div className="form-row-2">
                      <label className="form-field">
                        <span>Expiry</span>
                        <input type="text" placeholder="08 / 29" />
                      </label>
                      <label className="form-field">
                        <span>CVC</span>
                        <input type="text" placeholder="842" />
                      </label>
                    </div>
                  </div>
                ) : payment === 'Bank Transfer' ? (
                  <p className="checkout-note">
                    Bank wire instructions will be included on your confirmed
                    order receipt after submission.
                  </p>
                ) : (
                  <p className="checkout-note">
                    Pay {formatMoney(total)} directly to the courier upon
                    delivery. Please keep your phone reachable at dispatch.
                  </p>
                )}

                <div className="checkout-btn-pair">
                  <button
                    type="button"
                    className="btn btn-ghost"
                    onClick={() => setStep('shipping')}
                  >
                    Back
                  </button>
                  <button type="submit" className="btn btn-primary modal-add-cta">
                    Place Order — {formatMoney(total)}
                  </button>
                </div>
              </form>
            )}

            <aside className="checkout-summary">
              <h3 className="checkout-summary-title">Order Summary</h3>
              <div className="checkout-summary-items">
                {bag.map((item) => (
                  <div
                    key={`${item.productId}-${item.finish}-${item.size}`}
                    className="checkout-summary-item"
                  >
                    <span>
                      {item.qty}× {item.name}
                    </span>
                    <span>{formatMoney(item.price * item.qty)}</span>
                  </div>
                ))}
              </div>
              <div className="drawer-summary-row">
                <span>Subtotal</span>
                <span className="drawer-total">{formatMoney(subtotal)}</span>
              </div>
              {discount > 0 ? (
                <div className="drawer-summary-row promo-discount-row">
                  <span>Discount ({appliedPromo})</span>
                  <span className="drawer-total">−{formatMoney(discount)}</span>
                </div>
              ) : null}
              <div className="drawer-summary-row">
                <span>{hasFreight ? 'Steel Freight' : 'Shipping'}</span>
                <span className="drawer-total">
                  {shipping === 0 ? 'Free' : formatMoney(shipping)}
                </span>
              </div>
              <div className="drawer-total-row">
                <span>Total</span>
                <span className="drawer-total">{formatMoney(total)}</span>
              </div>
            </aside>
          </div>
        )}
      </div>
    </div>
  );
}
