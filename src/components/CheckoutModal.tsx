import { useEffect, useRef, useState } from 'react';
import type { FormEvent } from 'react';
import {
  EXPRESS_SHIPPING_FEE,
  FLAT_SHIPPING_FEE,
  FREE_SHIPPING_THRESHOLD,
  FREIGHT_DELIVERY_FEE,
  formatMoney,
} from '../data/products';
import type { BagItem, SavedOrder } from '../data/products';
import {
  computeOrderReceiptHash,
  generateSecureOrderRef,
  generateSecureToken,
  isValidEmail,
  isValidPhone,
  sanitizeText,
  verifyAndCalculateTotals,
} from '../utils/security';

interface CheckoutModalProps {
  open: boolean;
  bag: BagItem[];
  appliedPromo: string | null;
  demoCardsEnabled: boolean;
  demoCardVisaEnabled: boolean;
  demoCardMastercardEnabled: boolean;
  onClose: () => void;
  onCompleteOrder: (order: SavedOrder) => void;
}

type PaymentMethod =
  | 'Demo Card'
  | 'Invoice Link'
  | 'Bank Transfer'
  | 'Cash on Delivery';

type DemoCardBrand = 'visa' | 'mastercard';

export function CheckoutModal({
  open,
  bag,
  appliedPromo,
  demoCardsEnabled,
  demoCardVisaEnabled,
  demoCardMastercardEnabled,
  onClose,
  onCompleteOrder,
}: CheckoutModalProps) {
  const canUseVisa = demoCardsEnabled && demoCardVisaEnabled;
  const canUseMc = demoCardsEnabled && demoCardMastercardEnabled;
  const anyDemoCard = canUseVisa || canUseMc;

  const [step, setStep] = useState<'shipping' | 'payment' | 'done'>('shipping');
  const [name, setName] = useState<string>('');
  const [email, setEmail] = useState<string>('');
  const [phone, setPhone] = useState<string>('');
  const [address, setAddress] = useState<string>('');
  const [city, setCity] = useState<string>('');
  const [postal, setPostal] = useState<string>('');
  const [delivery, setDelivery] = useState<'standard' | 'express'>('standard');
  const [payment, setPayment] = useState<PaymentMethod>(
    anyDemoCard ? 'Demo Card' : 'Invoice Link'
  );
  const [demoBrand, setDemoBrand] = useState<DemoCardBrand>(
    canUseVisa ? 'visa' : 'mastercard'
  );
  const [error, setError] = useState<string>('');
  const [confirmed, setConfirmed] = useState<SavedOrder | null>(null);
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);

  const submittingRef = useRef<boolean>(false);
  const idempotencyKeyRef = useRef<string>('');
  const submittedKeyRef = useRef<string>('');

  useEffect(() => {
    if (!open) return;
    setStep('shipping');
    setError('');
    setConfirmed(null);
    setIsSubmitting(false);
    setPayment(anyDemoCard ? 'Demo Card' : 'Invoice Link');
    setDemoBrand(canUseVisa ? 'visa' : 'mastercard');
    submittingRef.current = false;
    try {
      idempotencyKeyRef.current = generateSecureToken('IDEM', 12);
    } catch {
      idempotencyKeyRef.current = '';
    }
    submittedKeyRef.current = '';
  }, [open, anyDemoCard, canUseVisa]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && !submittingRef.current) onClose();
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  const totals = verifyAndCalculateTotals(bag, appliedPromo, delivery);
  const { items: verifiedBag, subtotal, hasFreight, discount, shipping, total } =
    totals;

  const handleShippingNext = (e: FormEvent) => {
    e.preventDefault();
    const cleanName = sanitizeText(name, 80);
    const cleanEmail = sanitizeText(email, 120);
    const cleanPhone = sanitizeText(phone, 24);
    const cleanAddress = sanitizeText(address, 160);
    const cleanCity = sanitizeText(city, 80);
    const cleanPostal = sanitizeText(postal, 20);

    if (cleanName.length < 2 || cleanAddress.length < 4 || cleanCity.length < 2) {
      setError('Please enter your full name, street address, and city.');
      return;
    }
    if (!isValidEmail(cleanEmail)) {
      setError('Please enter a valid email address.');
      return;
    }
    if (!isValidPhone(cleanPhone)) {
      setError('Please enter a valid phone number (digits, +, spaces, hyphens).');
      return;
    }
    if (verifiedBag.length === 0 || total <= 0) {
      setError('Your bag contains no valid catalog items.');
      return;
    }

    setName(cleanName);
    setEmail(cleanEmail);
    setPhone(cleanPhone);
    setAddress(cleanAddress);
    setCity(cleanCity);
    setPostal(cleanPostal);
    setError('');
    setStep('payment');
  };

  const handlePlaceOrder = async (e: FormEvent) => {
    e.preventDefault();
    if (submittingRef.current || verifiedBag.length === 0 || total <= 0) return;
    if (
      idempotencyKeyRef.current &&
      submittedKeyRef.current === idempotencyKeyRef.current
    ) {
      return;
    }

    submittingRef.current = true;
    setIsSubmitting(true);
    setError('');

    try {
      const orderRef = generateSecureOrderRef();
      const transactionId = generateSecureToken('TXN', 8);
      const idempotencyKey =
        idempotencyKeyRef.current || generateSecureToken('IDEM', 12);

      const baseOrder: Omit<SavedOrder, 'receiptHash'> = {
        orderRef,
        transactionId,
        idempotencyKey,
        hashAlgorithm: 'SHA-256',
        createdAt: new Date().toISOString().slice(0, 10),
        customerName: sanitizeText(name, 80),
        email: sanitizeText(email, 120),
        city: sanitizeText(city, 80),
        address: sanitizeText(address, 160),
        paymentMethod:
          payment === 'Demo Card' && anyDemoCard
            ? demoBrand === 'visa'
              ? 'Demo Visa ••4242 (No charge)'
              : 'Demo Mastercard ••5555 (No charge)'
            : payment,
        deliveryMethod: hasFreight
          ? 'Curbside Steel Freight'
          : delivery === 'express'
          ? 'Express Air (1–2 days)'
          : 'Standard Ground (3–5 days)',
        subtotal,
        discount,
        shipping,
        total,
        items: verifiedBag,
      };

      const receiptHash = await computeOrderReceiptHash(baseOrder);
      const finalizedOrder: SavedOrder = receiptHash
        ? { ...baseOrder, receiptHash }
        : { ...baseOrder };

      submittedKeyRef.current = idempotencyKey;
      setConfirmed(finalizedOrder);
      setStep('done');
      onCompleteOrder(finalizedOrder);
    } catch {
      setError('Unable to finalize transaction in this browser context.');
    } finally {
      submittingRef.current = false;
      setIsSubmitting(false);
    }
  };

  return (
    <div
      className="modal-backdrop is-open"
      role="presentation"
      onClick={() => {
        if (!submittingRef.current) onClose();
      }}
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
                ? 'Verified Receipt · Preview Order'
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
            disabled={isSubmitting}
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

            {confirmed.transactionId || confirmed.receiptHash ? (
              <div className="receipt-hash-box">
                <div className="receipt-hash-row">
                  <span className="receipt-hash-label">Transaction ID</span>
                  <span className="receipt-hash-val">
                    {confirmed.transactionId}
                  </span>
                </div>
                {confirmed.receiptHash ? (
                  <div className="receipt-hash-row">
                    <span className="receipt-hash-label">
                      Verification Code
                    </span>
                    <span className="receipt-hash-digest">
                      {confirmed.receiptHash}
                    </span>
                  </div>
                ) : null}
              </div>
            ) : null}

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
              <form
                className="checkout-form"
                onSubmit={handleShippingNext}
                noValidate
              >
                <div className="form-row-2">
                  <label className="form-field">
                    <span>Full Name</span>
                    <input
                      type="text"
                      maxLength={80}
                      autoComplete="name"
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
                      maxLength={120}
                      autoComplete="email"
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
                    maxLength={24}
                    autoComplete="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+61 400 123 456"
                  />
                </label>

                <label className="form-field">
                  <span>Street Address</span>
                  <input
                    type="text"
                    maxLength={160}
                    autoComplete="street-address"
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
                      maxLength={80}
                      autoComplete="address-level2"
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      placeholder="Melbourne"
                      required
                    />
                  </label>
                  <label className="form-field">
                    <span>Postal Code</span>
                    <input
                      type="text"
                      maxLength={20}
                      autoComplete="postal-code"
                      value={postal}
                      onChange={(e) => setPostal(e.target.value)}
                      placeholder="3000"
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

                {error ? (
                  <p className="form-error" role="alert">
                    {error}
                  </p>
                ) : null}

                <button type="submit" className="btn btn-primary btn-full">
                  Continue to Payment
                </button>
              </form>
            ) : (
              <form className="checkout-form" onSubmit={handlePlaceOrder}>
                <div className="payment-methods">
                  {(
                    [
                      ...(anyDemoCard ? (['Demo Card'] as PaymentMethod[]) : []),
                      'Invoice Link',
                      'Bank Transfer',
                      'Cash on Delivery',
                    ] as PaymentMethod[]
                  ).map((method) => (
                    <button
                      key={method}
                      type="button"
                      className={`choice-card${
                        payment === method ? ' is-active' : ''
                      }`}
                      onClick={() => setPayment(method)}
                    >
                      <span>{method === 'Demo Card' ? 'Demo Card' : method}</span>
                    </button>
                  ))}
                </div>

                {payment === 'Demo Card' && anyDemoCard ? (
                  <div className="demo-cards-wrap">
                    <div className="demo-cards-grid" role="radiogroup" aria-label="Select demo test card">
                      {canUseVisa ? (
                        <button
                          type="button"
                          role="radio"
                          aria-checked={demoBrand === 'visa'}
                          className={`demo-card-visual is-visa${demoBrand === 'visa' ? ' is-active' : ''}`}
                          onClick={() => setDemoBrand('visa')}
                        >
                          <div className="demo-card-top">
                            <span className="demo-card-pill">DEMO ONLY</span>
                            <svg className="brand-visa-svg" width="46" height="15" viewBox="0 0 60 20" aria-hidden="true">
                              <text x="0" y="16" fill="currentColor" fontFamily="DM Sans, sans-serif" fontWeight="800" fontSize="19" letterSpacing="1.2">VISA</text>
                            </svg>
                          </div>
                          <div className="demo-card-number">•••• •••• •••• 4242</div>
                          <div className="demo-card-meta">
                            <span>SAMPLE HOLDER</span>
                            <span>12/29 · TEST</span>
                          </div>
                        </button>
                      ) : null}

                      {canUseMc ? (
                        <button
                          type="button"
                          role="radio"
                          aria-checked={demoBrand === 'mastercard'}
                          className={`demo-card-visual is-mc${demoBrand === 'mastercard' ? ' is-active' : ''}`}
                          onClick={() => setDemoBrand('mastercard')}
                        >
                          <div className="demo-card-top">
                            <span className="demo-card-pill">DEMO ONLY</span>
                            <svg width="34" height="21" viewBox="0 0 36 22" aria-hidden="true">
                              <circle cx="13" cy="11" r="9" fill="#EB001B" />
                              <circle cx="23" cy="11" r="9" fill="#F79E1B" fillOpacity="0.88" />
                            </svg>
                          </div>
                          <div className="demo-card-number">•••• •••• •••• 5555</div>
                          <div className="demo-card-meta">
                            <span>SAMPLE HOLDER</span>
                            <span>10/30 · TEST</span>
                          </div>
                        </button>
                      ) : null}
                    </div>
                    <p className="checkout-note">
                      <strong>Sandbox demo card selected:</strong>{' '}
                      {demoBrand === 'visa'
                        ? 'Demo Visa (ending 4242)'
                        : 'Demo Mastercard (ending 5555)'}
                      . No real card numbers, CVVs, or live charges are ever
                      collected — this checkout is for learning and preview only.
                    </p>
                  </div>
                ) : payment === 'Invoice Link' ? (
                  <p className="checkout-note">
                    This learning storefront never collects raw payment card
                    numbers in the browser. Confirming saves a local order
                    record with a tamper-check verification code for{' '}
                    <strong>{email}</strong> (no real charge is made).
                  </p>
                ) : payment === 'Bank Transfer' ? (
                  <p className="checkout-note">
                    Saves a local preview order with your reference ID and
                    verification code. Connect a live payment provider before
                    accepting real transfers.
                  </p>
                ) : (
                  <p className="checkout-note">
                    Records a local preview order for {formatMoney(total)} with
                    a tamper-check verification code (no live courier is
                    dispatched from this preview).
                  </p>
                )}

                {error ? (
                  <p className="form-error" role="alert">
                    {error}
                  </p>
                ) : null}

                <div className="checkout-btn-pair">
                  <button
                    type="button"
                    className="btn btn-ghost"
                    disabled={isSubmitting}
                    onClick={() => setStep('shipping')}
                  >
                    Back
                  </button>
                  <button
                    type="submit"
                    className="btn btn-primary modal-add-cta"
                    disabled={isSubmitting}
                  >
                    {isSubmitting
                      ? 'Sealing Transaction...'
                      : `Confirm Order — ${formatMoney(total)}`}
                  </button>
                </div>
              </form>
            )}

            <aside className="checkout-summary">
              <h3 className="checkout-summary-title">Order Summary</h3>
              <div className="checkout-summary-items">
                {verifiedBag.map((item) => (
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
                  <span>Discount ({totals.promoCode})</span>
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
              <div className="checkout-security-box">
                <p className="checkout-enc-line">
                  <svg width="13" height="13" viewBox="0 0 256 256" fill="none" aria-hidden="true">
                    <rect x="44" y="108" width="168" height="112" rx="16" stroke="currentColor" strokeWidth="22" />
                    <path d="M84 108V76a44 44 0 0 1 88 0v32" stroke="currentColor" strokeWidth="22" strokeLinecap="round" />
                  </svg>
                  No card numbers collected · Local preview checkout
                </p>
                <div className="payment-icon-row" aria-label="Demo payment marks">
                  <span className="pay-chip pay-chip-visa">VISA · DEMO</span>
                  <span className="pay-chip pay-chip-mc">
                    <svg width="18" height="11" viewBox="0 0 36 22" aria-hidden="true">
                      <circle cx="13" cy="11" r="9" fill="#EB001B" />
                      <circle cx="23" cy="11" r="9" fill="#F79E1B" fillOpacity="0.88" />
                    </svg>
                    MASTERCARD · DEMO
                  </span>
                  <span>NO REAL CHARGE</span>
                </div>
              </div>
            </aside>
          </div>
        )}
      </div>
    </div>
  );
}
