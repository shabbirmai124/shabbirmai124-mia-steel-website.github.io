import { useState } from 'react';
import type { FormEvent } from 'react';
import { verifyProductSerial } from '../utils/security';
import type { AuthenticityResult } from '../utils/security';
import type { FinishId, Product } from '../data/products';

interface AuthenticitySectionProps {
  onOpenProduct: (product: Product, finish: FinishId) => void;
  onOpenTrustCenter: (tab: 'privacy' | 'terms' | 'refund' | 'shipping' | 'security') => void;
}

const SAMPLE_CODES = [
  { code: 'MIA-2026-DRK102-Q4', label: '40oz Tumbler' },
  { code: 'MIA-2026-BLK501-W1', label: 'Blanket Hoodie' },
  { code: 'MIA-2026-ACC707-R7', label: 'Smart Ring' },
  { code: 'MIA-2026-FAKE00-X0', label: 'Test Unverified' },
];

function HashQrMatrix({ digest }: { digest: string }) {
  const cells: boolean[] = [];
  const size = 9;
  for (let i = 0; i < size * size; i += 1) {
    const r = Math.floor(i / size);
    const c = i % size;
    const isCorner =
      (r < 3 && c < 3) ||
      (r < 3 && c >= size - 3) ||
      (r >= size - 3 && c < 3);
    if (isCorner) {
      const inner =
        (r === 1 && c === 1) ||
        (r === 1 && c === size - 2) ||
        (r === size - 2 && c === 1);
      cells.push(!inner);
    } else {
      const hexChar = digest[i % digest.length] ?? '0';
      cells.push(parseInt(hexChar, 16) % 2 === 0);
    }
  }

  return (
    <svg
      className="auth-qr-svg"
      viewBox={`0 0 ${size} ${size}`}
      width="84"
      height="84"
      aria-hidden="true"
    >
      {cells.map((filled, idx) =>
        filled ? (
          <rect
            key={idx}
            x={idx % size}
            y={Math.floor(idx / size)}
            width="0.92"
            height="0.92"
            rx="0.14"
            fill="currentColor"
          />
        ) : null
      )}
    </svg>
  );
}

export function AuthenticitySection({
  onOpenProduct,
  onOpenTrustCenter,
}: AuthenticitySectionProps) {
  const [serialInput, setSerialInput] = useState<string>('MIA-2026-DRK102-Q4');
  const [checking, setChecking] = useState<boolean>(false);
  const [result, setResult] = useState<AuthenticityResult | null>(null);

  const runCheck = async (code: string) => {
    const trimmed = code.trim();
    if (!trimmed) return;
    setChecking(true);
    try {
      const res = await verifyProductSerial(trimmed);
      setResult(res);
    } finally {
      setChecking(false);
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    void runCheck(serialInput);
  };

  return (
    <section id="authenticity" className="auth-section">
      <div className="container">
        <div className="auth-grid">
          <div className="auth-copy">
            <p className="section-kicker">Official MIA STEEL Store · Verification</p>
            <h2 className="section-title">Verify every serial &amp; seal.</h2>
            <p className="section-sub">
              Every bottle, blanket hoodie, timepiece, appliance, and steel door
              ships with a laser-etched serial code and SHA-256 verification
              digest. Check yours below to confirm certified materials and origin.
            </p>

            <div className="auth-guarantee-grid">
              <article className="auth-guarantee-card">
                <span className="auth-guarantee-idx">01</span>
                <h3>18/8 &amp; 316L Certified Steel</h3>
                <p>
                  Mill-tested food-grade 304 and coastal 316L alloys free of lead,
                  BPA, and reactive coatings.
                </p>
              </article>
              <article className="auth-guarantee-card">
                <span className="auth-guarantee-idx">02</span>
                <h3>Traceable Material Sourcing</h3>
                <p>
                  OEKO-TEX certified fleece &amp; sherpa textiles, traceable
                  Australian merino, and audited factories.
                </p>
              </article>
              <article className="auth-guarantee-card">
                <span className="auth-guarantee-idx">03</span>
                <h3>Anti-Counterfeit Serialization</h3>
                <p>
                  Unique etched serials linked directly to product SKU, batch
                  date, and SHA-256 verification digest.
                </p>
              </article>
              <article className="auth-guarantee-card">
                <span className="auth-guarantee-idx">04</span>
                <h3>Official Store Buyer Shield</h3>
                <p>
                  Direct warranty coverage, 30-night blanket trial, and
                  tamper-evident receipt sealing on every order.
                </p>
              </article>
            </div>

            <div className="auth-seal-row">
              <span className="trust-seal-mark">
                <svg width="16" height="16" viewBox="0 0 256 256" fill="none" aria-hidden="true">
                  <path
                    d="M128 24 40 58v66c0 54 37.5 103.5 88 118 50.5-14.5 88-64 88-118V58L128 24Z"
                    stroke="currentColor"
                    strokeWidth="20"
                    strokeLinejoin="round"
                  />
                  <polyline
                    points="88 130 116 158 170 104"
                    stroke="currentColor"
                    strokeWidth="20"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
                Official MIA STEEL Store · Verified Seller
              </span>
              <button
                type="button"
                className="btn btn-ghost btn-sm"
                onClick={() => onOpenTrustCenter('security')}
              >
                Open Trust Center
              </button>
            </div>
          </div>

          <div className="auth-checker-panel">
            <div className="auth-panel-head">
              <div>
                <span className="receipt-hash-label">Serial &amp; QR Lookup</span>
                <h3 className="auth-panel-title">Authenticity Checker</h3>
              </div>
              <span className="auth-sha-tag">SHA-256</span>
            </div>

            <form className="auth-form" onSubmit={handleSubmit}>
              <input
                type="text"
                maxLength={40}
                value={serialInput}
                onChange={(e) => setSerialInput(e.target.value.slice(0, 40))}
                placeholder="Enter serial (e.g. MIA-2026-DRK102-Q4)"
                className="auth-input"
                aria-label="Product serial number"
              />
              <button
                type="submit"
                className="btn btn-primary btn-sm"
                disabled={checking}
              >
                {checking ? 'Checking…' : 'Verify'}
              </button>
            </form>

            <div className="auth-sample-row">
              <span className="auth-sample-lbl">Try sample:</span>
              {SAMPLE_CODES.map((s) => (
                <button
                  key={s.code}
                  type="button"
                  className="auth-sample-btn"
                  onClick={() => {
                    setSerialInput(s.code);
                    void runCheck(s.code);
                  }}
                >
                  {s.label}
                </button>
              ))}
            </div>

            {result ? (
              <div
                className={`auth-result-card${
                  result.status === 'authentic' ? ' is-authentic' : ' is-warn'
                }`}
              >
                <div className="auth-result-top">
                  <div className="auth-result-meta">
                    <span className="auth-status-text">
                      {result.status === 'authentic'
                        ? 'Certified Authentic'
                        : 'Unrecognized Serial'}
                    </span>
                    <strong className="auth-result-name">
                      {result.product
                        ? result.product.name
                        : result.normalizedCode}
                    </strong>
                    <span className="auth-result-sub">
                      {result.status === 'authentic'
                        ? `${result.product?.sku} · ${result.materialCert}`
                        : 'No matching batch record in the official MIA STEEL registry.'}
                    </span>
                  </div>
                  {result.digest ? <HashQrMatrix digest={result.digest} /> : null}
                </div>

                <div className="spec-list auth-spec-list">
                  <div className="spec-row">
                    <span className="spec-key">Batch Run</span>
                    <span className="spec-val">{result.batchDate}</span>
                  </div>
                  <div className="spec-row">
                    <span className="spec-key">Origin Facility</span>
                    <span className="spec-val">{result.facility}</span>
                  </div>
                  {result.digest ? (
                    <div className="spec-row auth-digest-row">
                      <span className="spec-key">SHA-256 Digest</span>
                      <span className="receipt-hash-digest">
                        {result.digest.slice(0, 32)}…
                      </span>
                    </div>
                  ) : null}
                </div>

                {result.product ? (
                  <button
                    type="button"
                    className="btn btn-primary btn-sm btn-full"
                    onClick={() =>
                      onOpenProduct(
                        result.product as Product,
                        (result.product as Product).finishes[0]
                      )
                    }
                  >
                    Inspect Certified Product
                  </button>
                ) : (
                  <button
                    type="button"
                    className="btn btn-ghost btn-sm btn-full"
                    onClick={() => onOpenTrustCenter('refund')}
                  >
                    Report Counterfeit / Protection Policy
                  </button>
                )}
              </div>
            ) : (
              <div className="auth-empty-hint">
                <p>
                  Enter any laser-etched code above or click a sample serial to
                  generate its live SHA-256 verification card and QR matrix.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
