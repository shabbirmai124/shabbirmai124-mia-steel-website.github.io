import { useEffect, useState } from 'react';
import type { FormEvent } from 'react';
import { FINISH_META, formatMoney } from '../data/products';
import type { FinishId, Product } from '../data/products';
import {
  generateSecureToken,
  isValidEmail,
  isValidPhone,
  sanitizeText,
} from '../utils/security';

interface QuoteModalProps {
  product: Product | null;
  onClose: () => void;
  onNotify: (msg: string) => void;
}

export function QuoteModal({ product, onClose, onNotify }: QuoteModalProps) {
  const [name, setName] = useState<string>('');
  const [email, setEmail] = useState<string>('');
  const [phone, setPhone] = useState<string>('');
  const [city, setCity] = useState<string>('');
  const [dimensions, setDimensions] = useState<string>('');
  const [timeline, setTimeline] = useState<string>('1–3 months');
  const [finish, setFinish] = useState<FinishId>('basalt');
  const [termMonths, setTermMonths] = useState<36 | 60>(60);
  const [error, setError] = useState<string>('');
  const [quoteRef, setQuoteRef] = useState<string>('');

  useEffect(() => {
    if (!product) return;
    setFinish(product.finishes[0]);
    setDimensions(product.variants[product.defaultVariantIndex]?.dimensions ?? '');
    setError('');
    setQuoteRef('');
  }, [product]);

  useEffect(() => {
    if (!product) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [product, onClose]);

  if (!product) return null;

  const basePrice = product.variants[product.defaultVariantIndex]?.price ?? 0;
  const estMonthly = Math.round(basePrice / termMonths);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const cleanName = sanitizeText(name, 80);
    const cleanEmail = sanitizeText(email, 120);
    const cleanPhone = sanitizeText(phone, 24);
    const cleanCity = sanitizeText(city, 80);

    if (cleanName.length < 2 || cleanCity.length < 2) {
      setError('Please enter your name and installation city.');
      return;
    }
    if (!isValidEmail(cleanEmail)) {
      setError('Please enter a valid email address.');
      return;
    }
    if (!isValidPhone(cleanPhone)) {
      setError('Please enter a valid phone number.');
      return;
    }

    let ref = 'QT-2026';
    try {
      ref = generateSecureToken('QT', 4);
    } catch {
      ref = `QT-${Date.now().toString().slice(-6)}`;
    }
    setError('');
    setQuoteRef(ref);
    onNotify(`Custom quote request ${ref} logged for ${product.name}.`);
  };

  return (
    <div
      className="modal-backdrop is-open"
      role="presentation"
      onClick={onClose}
    >
      <div
        className="checkout-modal quote-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="quote-modal-title"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="checkout-modal-header">
          <div>
            <p className="section-kicker">
              Architectural Concierge · {product.sku}
            </p>
            <h2 id="quote-modal-title" className="checkout-title">
              Request Custom Quote
            </h2>
          </div>
          <button
            type="button"
            className="icon-btn"
            aria-label="Close quote modal"
            onClick={onClose}
          >
            <svg width="18" height="18" viewBox="0 0 256 256" fill="none" aria-hidden="true">
              <line x1="200" y1="56" x2="56" y2="200" stroke="currentColor" strokeWidth="20" strokeLinecap="round" />
              <line x1="200" y1="200" x2="56" y2="56" stroke="currentColor" strokeWidth="20" strokeLinecap="round" />
            </svg>
          </button>
        </div>

        <div className="quote-product-strip">
          <img
            src={product.image}
            alt={product.imageAlt}
            className="quote-thumb"
            referrerPolicy="no-referrer"
          />
          <div>
            <strong>{product.name}</strong>
            <p>
              Starting from {formatMoney(basePrice)} · {product.leadTime}
            </p>
          </div>
        </div>

        {basePrice >= 2000 ? (
          <div className="financing-box">
            <div>
              <span className="receipt-hash-label">Estimated Monthly Option</span>
              <p className="financing-figure">
                From <strong>{formatMoney(estMonthly)}/mo</strong> over {termMonths} mo
              </p>
            </div>
            <div className="financing-toggle">
              <button
                type="button"
                className={`pill-option pill-option-sm${termMonths === 36 ? ' is-active' : ''}`}
                onClick={() => setTermMonths(36)}
              >
                36 mo
              </button>
              <button
                type="button"
                className={`pill-option pill-option-sm${termMonths === 60 ? ' is-active' : ''}`}
                onClick={() => setTermMonths(60)}
              >
                60 mo
              </button>
            </div>
          </div>
        ) : null}

        {quoteRef ? (
          <div className="checkout-confirmation">
            <div className="confirm-ref-banner">
              Quote Reference {quoteRef} — Engineering Review Queued
            </div>
            <p className="confirm-copy">
              Our architectural desk has received your specification for{' '}
              <strong>{product.name}</strong> ({FINISH_META[finish].name}). Expect
              CAD drawings, crated freight pricing, and installation lead times
              within one business day.
            </p>
            <button
              type="button"
              className="btn btn-primary btn-full"
              onClick={onClose}
            >
              Done
            </button>
          </div>
        ) : (
          <form className="checkout-form" onSubmit={handleSubmit} noValidate>
            <div className="form-row-2">
              <label className="form-field">
                <span>Full Name</span>
                <input
                  type="text"
                  maxLength={80}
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
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="studio@example.com"
                  required
                />
              </label>
            </div>

            <div className="form-row-2">
              <label className="form-field">
                <span>Phone (optional)</span>
                <input
                  type="tel"
                  maxLength={24}
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+61 400 123 456"
                />
              </label>
              <label className="form-field">
                <span>Project City</span>
                <input
                  type="text"
                  maxLength={80}
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  placeholder="Sydney"
                  required
                />
              </label>
            </div>

            <div className="form-row-2">
              <label className="form-field">
                <span>Dimensions / Opening</span>
                <input
                  type="text"
                  maxLength={80}
                  value={dimensions}
                  onChange={(e) => setDimensions(e.target.value)}
                  placeholder="e.g. 2400 × 1200 mm"
                />
              </label>
              <label className="form-field">
                <span>Target Timeline</span>
                <select
                  value={timeline}
                  onChange={(e) => setTimeline(e.target.value)}
                  className="modal-select"
                >
                  <option value="Immediate (in stock)">Immediate</option>
                  <option value="1–3 months">1–3 months</option>
                  <option value="3–6 months">3–6 months</option>
                  <option value="Design / Spec stage">Design / Spec stage</option>
                </select>
              </label>
            </div>

            <div className="config-group modal-config-tight">
              <span className="config-label">
                Preferred Finish — {FINISH_META[finish].name}
              </span>
              <div className="option-row">
                {product.finishes.map((fid) => (
                  <button
                    key={fid}
                    type="button"
                    className={`pill-option pill-option-sm${
                      finish === fid ? ' is-active' : ''
                    }`}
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

            {error ? (
              <p className="form-error" role="alert">
                {error}
              </p>
            ) : null}

            <button type="submit" className="btn btn-primary btn-full">
              Submit Quote Request
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
