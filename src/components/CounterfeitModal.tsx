import { useEffect, useState } from 'react';
import type { FormEvent } from 'react';
import {
  generateSecureToken,
  isValidEmail,
  sanitizeText,
} from '../utils/security';

interface CounterfeitModalProps {
  open: boolean;
  initialSerial?: string;
  onClose: () => void;
  onNotify: (msg: string) => void;
}

export function CounterfeitModal({
  open,
  initialSerial = '',
  onClose,
  onNotify,
}: CounterfeitModalProps) {
  const [serial, setSerial] = useState<string>(initialSerial);
  const [seller, setSeller] = useState<string>('');
  const [email, setEmail] = useState<string>('');
  const [notes, setNotes] = useState<string>('');
  const [error, setError] = useState<string>('');
  const [caseRef, setCaseRef] = useState<string>('');

  useEffect(() => {
    if (!open) return;
    setSerial(initialSerial);
    setError('');
    setCaseRef('');
  }, [open, initialSerial]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const cleanSeller = sanitizeText(seller, 160);
    const cleanEmail = sanitizeText(email, 120);
    const cleanNotes = sanitizeText(notes, 400);
    const cleanSerial = sanitizeText(serial, 40);

    if (cleanSeller.length < 3) {
      setError('Please include the store name, marketplace, or listing link.');
      return;
    }
    if (!isValidEmail(cleanEmail)) {
      setError('Please enter a valid contact email for case updates.');
      return;
    }
    if (cleanNotes.length < 8) {
      setError('Please briefly describe what looks suspicious about the item.');
      return;
    }

    let ref = 'CF-2026';
    try {
      ref = generateSecureToken('CF', 4);
    } catch {
      ref = `CF-${Date.now().toString().slice(-6)}`;
    }
    setError('');
    setCaseRef(ref);
    setSerial(cleanSerial);
    onNotify(`Counterfeit report ${ref} logged with Brand Protection.`);
  };

  return (
    <div
      className="modal-backdrop is-open"
      role="presentation"
      onClick={onClose}
    >
      <div
        className="checkout-modal account-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="counterfeit-modal-title"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="checkout-modal-header">
          <div>
            <p className="section-kicker">Brand Protection Desk</p>
            <h2 id="counterfeit-modal-title" className="checkout-title">
              Report a Counterfeit
            </h2>
          </div>
          <button
            type="button"
            className="icon-btn"
            aria-label="Close counterfeit report form"
            onClick={onClose}
          >
            <svg width="18" height="18" viewBox="0 0 256 256" fill="none" aria-hidden="true">
              <line x1="200" y1="56" x2="56" y2="200" stroke="currentColor" strokeWidth="20" strokeLinecap="round" />
              <line x1="200" y1="200" x2="56" y2="56" stroke="currentColor" strokeWidth="20" strokeLinecap="round" />
            </svg>
          </button>
        </div>

        {caseRef ? (
          <div className="checkout-confirmation">
            <div className="confirm-ref-banner">
              Case Reference {caseRef} Recorded
            </div>
            <p className="confirm-copy">
              Thank you for helping protect genuine craftsmanship. Our Brand
              Protection team will review the listing and contact{' '}
              <strong>{email}</strong> if additional photos are needed.
            </p>
            <button
              type="button"
              className="btn btn-primary btn-full"
              onClick={onClose}
            >
              Close
            </button>
          </div>
        ) : (
          <form className="checkout-form" onSubmit={handleSubmit} noValidate>
            <label className="form-field">
              <span>Serial Number on Item (if visible)</span>
              <input
                type="text"
                maxLength={40}
                value={serial}
                onChange={(e) => setSerial(e.target.value)}
                placeholder="e.g. MIA-2026-FAKE00-X0"
              />
            </label>

            <label className="form-field">
              <span>Seller Name or Marketplace URL</span>
              <input
                type="text"
                maxLength={160}
                value={seller}
                onChange={(e) => setSeller(e.target.value)}
                placeholder="Storefront name or listing link"
                required
              />
            </label>

            <label className="form-field">
              <span>Your Email</span>
              <input
                type="email"
                maxLength={120}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                required
              />
            </label>

            <label className="form-field">
              <span>Details</span>
              <textarea
                rows={3}
                maxLength={400}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Missing etched mark, mismatched finish, suspicious packaging..."
                required
              />
            </label>

            {error ? (
              <p className="form-error" role="alert">
                {error}
              </p>
            ) : null}

            <button type="submit" className="btn btn-primary btn-full">
              Submit Report
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
