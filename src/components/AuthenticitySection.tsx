import { useState } from 'react';
import type { FormEvent } from 'react';
import { verifyProductSerial } from '../utils/security';
import type { AuthenticityResult } from '../utils/security';
import type { FinishId, Product } from '../data/products';

interface AuthenticitySectionProps {
  onOpenProduct: (product: Product, finish: FinishId) => void;
  onOpenTrustCenter: (
    tab: 'privacy' | 'terms' | 'refund' | 'shipping' | 'security'
  ) => void;
  onReportCounterfeit: (serial?: string) => void;
}

const SERIAL_SCANS_KEY = 'mia_steel_serial_scans_v1';

const SAMPLE_CODES = [
  { code: 'MIA-2026-88412', label: 'UV Bottle' },
  { code: 'MIA-2026-BLK501-W1', label: 'Blanket Hoodie' },
  { code: 'MIA-2026-90421', label: 'Vault Door' },
  { code: 'MIA-2026-FAKE00-X0', label: 'Test Unverified' },
];

function loadScanCounts(): Record<string, number> {
  try {
    const raw = window.localStorage.getItem(SERIAL_SCANS_KEY);
    if (!raw) return {};
    const parsed: unknown = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object') return {};
    return parsed as Record<string, number>;
  } catch {
    return {};
  }
}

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
  onReportCounterfeit,
}: AuthenticitySectionProps) {
  const [serialInput, setSerialInput] = useState<string>('MIA-2026-88412');
  const [checking, setChecking] = useState<boolean>(false);
  const [result, setResult] = useState<AuthenticityResult | null>(null);
  const [scanCounts, setScanCounts] = useState<Record<string, number>>(() =>
    loadScanCounts()
  );

  const runCheck = async (code: string) => {
    const trimmed = code.trim();
    if (!trimmed) return;
    setChecking(true);
    try {
      const res = await verifyProductSerial(trimmed);
      setResult(res);
      setScanCounts((prev) => {
        const next = {
          ...prev,
          [res.normalizedCode]: (prev[res.normalizedCode] ?? 0) + 1,
        };
        try {
          window.localStorage.setItem(SERIAL_SCANS_KEY, JSON.stringify(next));
        } catch {
          // ignore storage errors
        }
        return next;
      });
    } finally {
      setChecking(false);
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    void runCheck(serialInput);
  };

  const currentScans = result ? scanCounts[result.normalizedCode] ?? 1 : 0;

  return (
    <section
      id="authenticity"
      className="auth-section auth-lab-room fx-section fx-verify"
    >
      <div className="container">
        <div className="chapter-divider">
          <span className="chapter-num">08</span>
          <span className="chapter-rule" aria-hidden="true" />
          <span className="chapter-tag">Verification Lab</span>
        </div>
        <div className="auth-grid">
          <div className="auth-copy">
            <p className="section-kicker">Official Storefront · Serial Registry</p>
            <h2 className="section-title">Verify every serial &amp; code.</h2>
            <p className="section-sub">
              Look up any product serial code below to inspect its matching
              catalog entry, material specification, and local scan counter.
              Note: this preview validates against the built-in catalog list
              rather than a live factory database.
            </p>

            <div className="auth-guarantee-grid">
              <article className="auth-guarantee-card">
                <span className="auth-guarantee-idx">01</span>
                <h3>Material Specification</h3>
                <p>
                  Every listing declares its target alloy or fabric grade (18/8
                  stainless, 316L steel, merino wool, or brushed fleece).
                </p>
              </article>
              <article className="auth-guarantee-card">
                <span className="auth-guarantee-idx">02</span>
                <h3>Honest Origin Labels</h3>
                <p>
                  Batch dates and facility labels shown in this preview are
                  illustrative templates until live factory records are linked.
                </p>
              </article>
              <article className="auth-guarantee-card">
                <span className="auth-guarantee-idx">03</span>
                <h3>Unique Check Codes</h3>
                <p>
                  Each catalog item maps to a sample serial code and visual QR
                  pattern generated deterministically in your browser.
                </p>
              </article>
              <article className="auth-guarantee-card">
                <span className="auth-guarantee-idx">04</span>
                <h3>Buyer Shield &amp; Reporting</h3>
                <p>
                  Direct policy transparency plus a dedicated Report a
                  Counterfeit form to log suspicious third-party listings.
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
                Buyer Shield · Transparent Preview Registry
              </span>
              <div className="auth-seal-btns">
                <button
                  type="button"
                  className="btn btn-ghost btn-sm"
                  onClick={() => onReportCounterfeit(result?.normalizedCode)}
                >
                  Report a Counterfeit
                </button>
                <button
                  type="button"
                  className="btn btn-ghost btn-sm"
                  onClick={() => onOpenTrustCenter('security')}
                >
                  Trust Center
                </button>
              </div>
            </div>
          </div>

          <div className="auth-checker-panel">
            <div className="auth-panel-head">
              <div>
                <span className="receipt-hash-label">Serial &amp; QR Lookup</span>
                <h3 className="auth-panel-title">Authenticity Checker</h3>
              </div>
              <span className="auth-sha-tag">Catalog Registry</span>
            </div>

            <form className="auth-form" onSubmit={handleSubmit}>
              <input
                type="text"
                maxLength={40}
                value={serialInput}
                onChange={(e) => setSerialInput(e.target.value.slice(0, 40))}
                placeholder="Enter serial (e.g. MIA-2026-88412)"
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
                        ? 'Matched in Catalog Registry'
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
                        : 'No matching record in this catalog preview.'}
                    </span>
                  </div>
                  {result.digest ? (
                    <div className="auth-qr-scanner">
                      <HashQrMatrix digest={result.digest} />
                      <span className="auth-scan-line" aria-hidden="true" />
                    </div>
                  ) : null}
                </div>

                <div className="spec-list auth-spec-list">
                  <div className="spec-row">
                    <span className="spec-key">Batch Run (Template)</span>
                    <span className="spec-val">{result.batchDate}</span>
                  </div>
                  <div className="spec-row">
                    <span className="spec-key">Local Lookups</span>
                    <span className="spec-val">
                      {currentScans} check{currentScans === 1 ? '' : 's'} in this browser
                    </span>
                  </div>
                  {result.digest ? (
                    <div className="spec-row auth-digest-row">
                      <span className="spec-key">Verification Code</span>
                      <span className="receipt-hash-digest">
                        {result.digest.slice(0, 28)}…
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
                    Inspect Product
                  </button>
                ) : (
                  <button
                    type="button"
                    className="btn btn-ghost btn-sm btn-full"
                    onClick={() => onReportCounterfeit(result.normalizedCode)}
                  >
                    Report Suspicious Listing
                  </button>
                )}
              </div>
            ) : (
              <div className="auth-empty-hint">
                <p>
                  Enter a sample serial code above or tap a quick button to test
                  the lookup flow, local scan counter, and verification card.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
