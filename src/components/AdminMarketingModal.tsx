import { useEffect, useState } from 'react';
import type { FormEvent } from 'react';
import { DEFAULT_MARKETING_CONFIG } from '../data/marketing';
import type { MarketingConfig, PromoRule } from '../data/marketing';
import {
  PBKDF2_ITERATIONS,
  derivePasswordHashPBKDF2,
  evaluatePasswordStrength,
  generateSecureToken,
  sanitizeText,
  timingSafeEqual,
} from '../utils/security';

const ADMIN_KEY_STORAGE = 'mia_steel_admin_cred_v1';
const ADMIN_SESSION_KEY = 'mia_steel_admin_unlocked_v1';
const ADMIN_ATTEMPTS_KEY = 'mia_steel_admin_attempts_v1';
const MAX_FAILED_ATTEMPTS = 5;
const LOCKOUT_MS = 60_000;

interface AdminCredential {
  salt: string;
  hash: string;
  iterations: number;
  createdAt: string;
}

interface AttemptState {
  count: number;
  lockedUntil: number;
}

interface AdminMarketingModalProps {
  open: boolean;
  config: MarketingConfig;
  onClose: () => void;
  onSaveConfig: (next: MarketingConfig) => void;
  onNotify: (msg: string) => void;
}

function loadAdminCredential(): AdminCredential | null {
  try {
    const raw = window.localStorage.getItem(ADMIN_KEY_STORAGE);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<AdminCredential>;
    if (
      parsed &&
      typeof parsed.salt === 'string' &&
      typeof parsed.hash === 'string' &&
      typeof parsed.iterations === 'number'
    ) {
      return {
        salt: parsed.salt,
        hash: parsed.hash,
        iterations: parsed.iterations,
        createdAt:
          typeof parsed.createdAt === 'string' ? parsed.createdAt : 'Local',
      };
    }
    return null;
  } catch {
    return null;
  }
}

function loadAttempts(): AttemptState {
  try {
    const raw = window.sessionStorage.getItem(ADMIN_ATTEMPTS_KEY);
    if (!raw) return { count: 0, lockedUntil: 0 };
    const parsed = JSON.parse(raw) as Partial<AttemptState>;
    return {
      count: typeof parsed.count === 'number' ? parsed.count : 0,
      lockedUntil:
        typeof parsed.lockedUntil === 'number' ? parsed.lockedUntil : 0,
    };
  } catch {
    return { count: 0, lockedUntil: 0 };
  }
}

function saveAttempts(state: AttemptState): void {
  try {
    window.sessionStorage.setItem(ADMIN_ATTEMPTS_KEY, JSON.stringify(state));
  } catch {
    // ignore storage errors
  }
}

export function AdminMarketingModal({
  open,
  config,
  onClose,
  onSaveConfig,
  onNotify,
}: AdminMarketingModalProps) {
  const [hasCred, setHasCred] = useState<boolean>(false);
  const [unlocked, setUnlocked] = useState<boolean>(false);
  const [passphrase, setPassphrase] = useState<string>('');
  const [confirmPass, setConfirmPass] = useState<string>('');
  const [authError, setAuthError] = useState<string>('');
  const [authBusy, setAuthBusy] = useState<boolean>(false);

  const [tab, setTab] = useState<'banner' | 'promos' | 'cards'>('promos');
  const [draft, setDraft] = useState<MarketingConfig>(config);
  const [newCode, setNewCode] = useState<string>('');
  const [newPct, setNewPct] = useState<string>('12');
  const [newMin, setNewMin] = useState<string>('50');
  const [formMsg, setFormMsg] = useState<string>('');

  useEffect(() => {
    if (!open) return;
    setHasCred(Boolean(loadAdminCredential()));
    try {
      setUnlocked(window.sessionStorage.getItem(ADMIN_SESSION_KEY) === 'true');
    } catch {
      setUnlocked(false);
    }
    setDraft(config);
    setPassphrase('');
    setConfirmPass('');
    setAuthError('');
    setFormMsg('');

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open, config, onClose]);

  if (!open) return null;

  const strength = evaluatePasswordStrength(passphrase);

  const handleSetupAdmin = async (e: FormEvent) => {
    e.preventDefault();
    if (!strength.meetsRequirements) {
      setAuthError(
        'Use at least 10 characters with uppercase, lowercase, a number, and a symbol.'
      );
      return;
    }
    if (passphrase !== confirmPass) {
      setAuthError('Passphrases do not match.');
      return;
    }
    setAuthBusy(true);
    setAuthError('');
    try {
      const salt = generateSecureToken('ADM', 16);
      const hash = await derivePasswordHashPBKDF2(
        passphrase,
        salt,
        PBKDF2_ITERATIONS
      );
      if (!hash) {
        setAuthError('Secure crypto is unavailable in this browser context.');
        return;
      }
      const cred: AdminCredential = {
        salt,
        hash,
        iterations: PBKDF2_ITERATIONS,
        createdAt: new Date().toISOString().slice(0, 10),
      };
      window.localStorage.setItem(ADMIN_KEY_STORAGE, JSON.stringify(cred));
      window.sessionStorage.setItem(ADMIN_SESSION_KEY, 'true');
      setHasCred(true);
      setUnlocked(true);
      setPassphrase('');
      setConfirmPass('');
      onNotify('Admin Studio unlocked in this browser session.');
    } catch {
      setAuthError('Could not save admin credential locally.');
    } finally {
      setAuthBusy(false);
    }
  };

  const handleUnlockAdmin = async (e: FormEvent) => {
    e.preventDefault();
    const cred = loadAdminCredential();
    if (!cred) {
      setHasCred(false);
      return;
    }
    const attempts = loadAttempts();
    if (Date.now() < attempts.lockedUntil) {
      const secs = Math.ceil((attempts.lockedUntil - Date.now()) / 1000);
      setAuthError(`Too many attempts. Try again in ${secs}s.`);
      return;
    }
    setAuthBusy(true);
    setAuthError('');
    try {
      const derived = await derivePasswordHashPBKDF2(
        passphrase,
        cred.salt,
        cred.iterations
      );
      if (derived && timingSafeEqual(derived, cred.hash)) {
        saveAttempts({ count: 0, lockedUntil: 0 });
        window.sessionStorage.setItem(ADMIN_SESSION_KEY, 'true');
        setUnlocked(true);
        setPassphrase('');
        onNotify('Admin Marketing Studio unlocked.');
      } else {
        const nextCount = attempts.count + 1;
        if (nextCount >= MAX_FAILED_ATTEMPTS) {
          saveAttempts({ count: 0, lockedUntil: Date.now() + LOCKOUT_MS });
          setAuthError('Locked for 60 seconds after 5 failed attempts.');
        } else {
          saveAttempts({ count: nextCount, lockedUntil: 0 });
          setAuthError(
            `Incorrect passphrase (${MAX_FAILED_ATTEMPTS - nextCount} attempts left).`
          );
        }
      }
    } catch {
      setAuthError('Unable to verify passphrase in this browser.');
    } finally {
      setAuthBusy(false);
    }
  };

  const handleLock = () => {
    try {
      window.sessionStorage.removeItem(ADMIN_SESSION_KEY);
    } catch {
      // ignore
    }
    setUnlocked(false);
    setPassphrase('');
    onNotify('Admin Studio locked.');
  };

  const handleSaveChanges = () => {
    const cleaned: MarketingConfig = {
      ...draft,
      bannerText: sanitizeText(draft.bannerText, 120) || DEFAULT_MARKETING_CONFIG.bannerText,
      bannerCode: draft.bannerCode.trim().toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 16),
      bannerSecondaryCode: draft.bannerSecondaryCode
        .trim()
        .toUpperCase()
        .replace(/[^A-Z0-9]/g, '')
        .slice(0, 16),
    };
    setDraft(cleaned);
    onSaveConfig(cleaned);
    setFormMsg('Changes published to storefront preview.');
    onNotify('Admin marketing settings updated.');
  };

  const handleAddPromo = (e: FormEvent) => {
    e.preventDefault();
    const code = newCode.trim().toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 16);
    const pct = Math.round(Number(newPct));
    const minSubtotal = Math.round(Number(newMin));
    if (!/^[A-Z0-9]{3,16}$/.test(code)) {
      setFormMsg('Promo code must be 3–16 letters or digits.');
      return;
    }
    if (!Number.isFinite(pct) || pct < 1 || pct > 50) {
      setFormMsg('Discount must be between 1% and 50%.');
      return;
    }
    if (!Number.isFinite(minSubtotal) || minSubtotal < 0 || minSubtotal > 10000) {
      setFormMsg('Minimum spend must be between $0 and $10,000.');
      return;
    }
    if (draft.promos.some((p) => p.code === code)) {
      setFormMsg(`Code ${code} already exists.`);
      return;
    }
    const nextRule: PromoRule = {
      code,
      pct,
      minSubtotal,
      label:
        minSubtotal > 0
          ? `${pct}% off orders over $${minSubtotal}`
          : `${pct}% off your order`,
      active: true,
    };
    const nextConfig: MarketingConfig = {
      ...draft,
      promos: [nextRule, ...draft.promos],
    };
    setDraft(nextConfig);
    onSaveConfig(nextConfig);
    setNewCode('');
    setFormMsg(`Added ${code} (${pct}% off).`);
  };

  const handleTogglePromo = (code: string) => {
    const nextConfig: MarketingConfig = {
      ...draft,
      promos: draft.promos.map((p) =>
        p.code === code ? { ...p, active: !p.active } : p
      ),
    };
    setDraft(nextConfig);
    onSaveConfig(nextConfig);
  };

  const handleDeletePromo = (code: string) => {
    if (draft.promos.length <= 1) {
      setFormMsg('Keep at least one promo rule in the list.');
      return;
    }
    const nextConfig: MarketingConfig = {
      ...draft,
      promos: draft.promos.filter((p) => p.code !== code),
    };
    setDraft(nextConfig);
    onSaveConfig(nextConfig);
    setFormMsg(`Removed ${code}.`);
  };

  const handleResetDefaults = () => {
    setDraft(DEFAULT_MARKETING_CONFIG);
    onSaveConfig(DEFAULT_MARKETING_CONFIG);
    setFormMsg('Restored default marketing settings.');
  };

  return (
    <div
      className="modal-backdrop is-open"
      role="presentation"
      onClick={onClose}
    >
      <div
        className="checkout-modal admin-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="admin-modal-title"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="checkout-modal-header">
          <div>
            <p className="section-kicker">Administrator Only · Learning Demo</p>
            <h2 id="admin-modal-title" className="checkout-title">
              Marketing &amp; Discount Controls
            </h2>
          </div>
          <div className="admin-head-actions">
            {unlocked ? (
              <button
                type="button"
                className="btn btn-ghost btn-sm"
                onClick={handleLock}
              >
                Lock Studio
              </button>
            ) : null}
            <button
              type="button"
              className="icon-btn"
              aria-label="Close admin controls"
              onClick={onClose}
            >
              <svg width="18" height="18" viewBox="0 0 256 256" fill="none" aria-hidden="true">
                <line x1="200" y1="56" x2="56" y2="200" stroke="currentColor" strokeWidth="20" strokeLinecap="round" />
                <line x1="200" y1="200" x2="56" y2="56" stroke="currentColor" strokeWidth="20" strokeLinecap="round" />
              </svg>
            </button>
          </div>
        </div>

        {!unlocked ? (
          <form
            className="checkout-form"
            onSubmit={hasCred ? handleUnlockAdmin : handleSetupAdmin}
            noValidate
          >
            <p className="checkout-note">
              <strong>Owner-only demo panel:</strong> Regular shoppers cannot edit
              announcement banners, promo discounts, or demo payment card options.{' '}
              {hasCred
                ? 'Enter your local admin passphrase to unlock.'
                : 'Set your own admin passphrase below (no default password is built into this app).'}
            </p>

            <label className="form-field">
              <span>{hasCred ? 'Admin Passphrase' : 'Create Admin Passphrase (min. 10 chars)'}</span>
              <input
                type="password"
                maxLength={128}
                autoComplete={hasCred ? 'current-password' : 'new-password'}
                value={passphrase}
                onChange={(e) => setPassphrase(e.target.value)}
                placeholder="••••••••••"
                required
              />
            </label>

            {!hasCred ? (
              <>
                <div className="pwd-strength-box" aria-live="polite">
                  <div className="pwd-strength-head">
                    <span>Passphrase strength</span>
                    <strong className={`pwd-label-s${strength.score}`}>
                      {strength.label}
                    </strong>
                  </div>
                  <div className="pwd-meter-bars" aria-hidden="true">
                    {[1, 2, 3, 4].map((step) => (
                      <span
                        key={step}
                        className={`pwd-bar${strength.score >= step ? ` is-s${strength.score}` : ''}`}
                      />
                    ))}
                  </div>
                </div>
                <label className="form-field">
                  <span>Confirm Admin Passphrase</span>
                  <input
                    type="password"
                    maxLength={128}
                    autoComplete="new-password"
                    value={confirmPass}
                    onChange={(e) => setConfirmPass(e.target.value)}
                    placeholder="Re-enter passphrase"
                    required
                  />
                </label>
              </>
            ) : null}

            <p className="admin-honesty-note">
              Educational notice: This static site stores the salted PBKDF2-SHA256
              admin lock in your browser only. For a live commercial store, move
              admin authentication and discount validation to a secure backend server.
            </p>

            {authError ? (
              <p className="form-error" role="alert">
                {authError}
              </p>
            ) : null}

            <button
              type="submit"
              className="btn btn-primary btn-full"
              disabled={authBusy}
            >
              {authBusy
                ? 'Verifying…'
                : hasCred
                ? 'Unlock Admin Studio'
                : 'Set Passphrase & Open Studio'}
            </button>
          </form>
        ) : (
          <div className="admin-body">
            <div className="pdp-tabs" role="tablist" aria-label="Admin sections">
              <button
                type="button"
                role="tab"
                aria-selected={tab === 'promos'}
                className={`pdp-tab${tab === 'promos' ? ' is-active' : ''}`}
                onClick={() => {
                  setTab('promos');
                  setFormMsg('');
                }}
              >
                Discounts &amp; Promos ({draft.promos.length})
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={tab === 'banner'}
                className={`pdp-tab${tab === 'banner' ? ' is-active' : ''}`}
                onClick={() => {
                  setTab('banner');
                  setFormMsg('');
                }}
              >
                Top Banner
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={tab === 'cards'}
                className={`pdp-tab${tab === 'cards' ? ' is-active' : ''}`}
                onClick={() => {
                  setTab('cards');
                  setFormMsg('');
                }}
              >
                Demo Payment Cards
              </button>
            </div>

            {tab === 'promos' ? (
              <div className="admin-section">
                <form className="admin-add-promo" onSubmit={handleAddPromo}>
                  <input
                    type="text"
                    maxLength={16}
                    placeholder="NEWCODE"
                    value={newCode}
                    onChange={(e) => setNewCode(e.target.value.toUpperCase())}
                    aria-label="New promo code"
                  />
                  <input
                    type="number"
                    min={1}
                    max={50}
                    value={newPct}
                    onChange={(e) => setNewPct(e.target.value)}
                    aria-label="Discount percent"
                    placeholder="%"
                  />
                  <input
                    type="number"
                    min={0}
                    max={10000}
                    value={newMin}
                    onChange={(e) => setNewMin(e.target.value)}
                    aria-label="Minimum spend"
                    placeholder="Min $"
                  />
                  <button type="submit" className="btn btn-primary btn-sm">
                    Add Code
                  </button>
                </form>

                <div className="admin-promo-list">
                  {draft.promos.map((rule) => (
                    <div
                      key={rule.code}
                      className={`admin-promo-row${rule.active ? '' : ' is-paused'}`}
                    >
                      <div className="admin-promo-meta">
                        <strong className="spec-mono">{rule.code}</strong>
                        <span>
                          {rule.pct}% off · Min ${rule.minSubtotal}
                        </span>
                      </div>
                      <div className="admin-promo-actions">
                        <button
                          type="button"
                          className="btn btn-ghost btn-sm"
                          onClick={() => handleTogglePromo(rule.code)}
                        >
                          {rule.active ? 'Active' : 'Paused'}
                        </button>
                        <button
                          type="button"
                          className="bag-remove-btn"
                          onClick={() => handleDeletePromo(rule.code)}
                        >
                          Remove
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ) : tab === 'banner' ? (
              <div className="admin-section">
                <label className="admin-switch">
                  <input
                    type="checkbox"
                    checked={draft.bannerEnabled}
                    onChange={(e) =>
                      setDraft((d) => ({ ...d, bannerEnabled: e.target.checked }))
                    }
                  />
                  <span>Show top announcement banner to visitors</span>
                </label>

                <label className="form-field">
                  <span>Banner Message</span>
                  <input
                    type="text"
                    maxLength={120}
                    value={draft.bannerText}
                    onChange={(e) =>
                      setDraft((d) => ({ ...d, bannerText: e.target.value }))
                    }
                  />
                </label>

                <div className="form-row-2">
                  <label className="form-field">
                    <span>Highlighted Code 1</span>
                    <input
                      type="text"
                      maxLength={16}
                      value={draft.bannerCode}
                      onChange={(e) =>
                        setDraft((d) => ({
                          ...d,
                          bannerCode: e.target.value.toUpperCase(),
                        }))
                      }
                    />
                  </label>
                  <label className="form-field">
                    <span>Highlighted Code 2 (optional)</span>
                    <input
                      type="text"
                      maxLength={16}
                      value={draft.bannerSecondaryCode}
                      onChange={(e) =>
                        setDraft((d) => ({
                          ...d,
                          bannerSecondaryCode: e.target.value.toUpperCase(),
                        }))
                      }
                    />
                  </label>
                </div>

                <button
                  type="button"
                  className="btn btn-primary"
                  onClick={handleSaveChanges}
                >
                  Publish Banner Changes
                </button>
              </div>
            ) : (
              <div className="admin-section">
                <p className="checkout-note">
                  Control which <strong>non-real demo test cards</strong> appear
                  at checkout. No real card numbers, CVVs, or live charges are
                  ever collected.
                </p>

                <label className="admin-switch">
                  <input
                    type="checkbox"
                    checked={draft.demoCardsEnabled}
                    onChange={(e) =>
                      setDraft((d) => ({
                        ...d,
                        demoCardsEnabled: e.target.checked,
                      }))
                    }
                  />
                  <span>Enable Demo Card sandbox option in Checkout</span>
                </label>

                <label className="admin-switch">
                  <input
                    type="checkbox"
                    checked={draft.demoCardVisaEnabled}
                    disabled={!draft.demoCardsEnabled}
                    onChange={(e) =>
                      setDraft((d) => ({
                        ...d,
                        demoCardVisaEnabled: e.target.checked,
                      }))
                    }
                  />
                  <span>Show Demo Visa test card (•••• 4242)</span>
                </label>

                <label className="admin-switch">
                  <input
                    type="checkbox"
                    checked={draft.demoCardMastercardEnabled}
                    disabled={!draft.demoCardsEnabled}
                    onChange={(e) =>
                      setDraft((d) => ({
                        ...d,
                        demoCardMastercardEnabled: e.target.checked,
                      }))
                    }
                  />
                  <span>Show Demo Mastercard test card (•••• 5555)</span>
                </label>

                <button
                  type="button"
                  className="btn btn-primary"
                  onClick={handleSaveChanges}
                >
                  Save Payment Sandbox Settings
                </button>
              </div>
            )}

            {formMsg ? (
              <p className="admin-status-msg" role="status">
                {formMsg}
              </p>
            ) : null}

            <div className="admin-footer-bar">
              <span className="admin-honesty-note">
                Local learning demo — changes save in this browser only.
              </span>
              <button
                type="button"
                className="btn btn-ghost btn-sm"
                onClick={handleResetDefaults}
              >
                Reset Defaults
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
