import { useEffect, useState } from 'react';
import type { FormEvent } from 'react';
import {
  PBKDF2_ITERATIONS,
  derivePasswordHashPBKDF2,
  evaluatePasswordStrength,
  generateSecureToken,
  hashPasswordWithSalt,
  isValidEmail,
  sanitizeText,
  timingSafeEqual,
} from '../utils/security';

export interface MemberAccount {
  name: string;
  email: string;
  salt: string;
  passwordHash: string;
  kdf?: 'pbkdf2-sha256' | 'sha256-v1';
  iterations?: number;
  joinedAt: string;
}

interface LoginAttemptRecord {
  count: number;
  lockedUntil: number;
}

interface AccountModalProps {
  open: boolean;
  currentUser: { name: string; email: string; joinedAt: string } | null;
  onClose: () => void;
  onLoginSuccess: (user: { name: string; email: string; joinedAt: string }) => void;
  onLogout: () => void;
}

const ACCOUNTS_KEY = 'mia_steel_accounts_v1';
const ATTEMPTS_KEY = 'mia_steel_auth_attempts_v1';
const MAX_FAILED_ATTEMPTS = 5;
const LOCKOUT_MS = 60_000;

function loadAccounts(): MemberAccount[] {
  try {
    const raw = window.localStorage.getItem(ACCOUNTS_KEY);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (a): a is MemberAccount =>
        !!a &&
        typeof a === 'object' &&
        typeof a.email === 'string' &&
        typeof a.passwordHash === 'string' &&
        typeof a.salt === 'string'
    );
  } catch {
    return [];
  }
}

function saveAccounts(accounts: MemberAccount[]) {
  try {
    window.localStorage.setItem(
      ACCOUNTS_KEY,
      JSON.stringify(accounts.slice(0, 20))
    );
  } catch {
    // ignore storage errors
  }
}

function loadAttempts(): Record<string, LoginAttemptRecord> {
  try {
    const raw = window.sessionStorage.getItem(ATTEMPTS_KEY);
    if (!raw) return {};
    const parsed: unknown = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object') return {};
    return parsed as Record<string, LoginAttemptRecord>;
  } catch {
    return {};
  }
}

function saveAttempts(map: Record<string, LoginAttemptRecord>) {
  try {
    window.sessionStorage.setItem(ATTEMPTS_KEY, JSON.stringify(map));
  } catch {
    // ignore storage errors
  }
}

export function AccountModal({
  open,
  currentUser,
  onClose,
  onLoginSuccess,
  onLogout,
}: AccountModalProps) {
  const [mode, setMode] = useState<'login' | 'signup'>('login');
  const [name, setName] = useState<string>('');
  const [email, setEmail] = useState<string>('');
  const [password, setPassword] = useState<string>('');
  const [confirmPassword, setConfirmPassword] = useState<string>('');
  const [showPassword, setShowPassword] = useState<boolean>(false);
  const [error, setError] = useState<string>('');
  const [busy, setBusy] = useState<boolean>(false);
  const [confirmDelete, setConfirmDelete] = useState<boolean>(false);

  useEffect(() => {
    if (!open) return;
    setError('');
    setPassword('');
    setConfirmPassword('');
    setShowPassword(false);
    setConfirmDelete(false);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  const strength = evaluatePasswordStrength(password);

  const handleDeleteLocalAccount = () => {
    if (!currentUser) return;
    const remaining = loadAccounts().filter(
      (a) => a.email !== currentUser.email.toLowerCase()
    );
    saveAccounts(remaining);
    onLogout();
    onClose();
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const cleanEmail = sanitizeText(email, 120).toLowerCase();
    const cleanName = sanitizeText(name, 80);

    if (!isValidEmail(cleanEmail)) {
      setError('Please enter a valid email address.');
      return;
    }

    if (mode === 'signup') {
      if (cleanName.length < 2) {
        setError('Please enter your full name.');
        return;
      }
      if (!strength.meetsRequirements) {
        setError(
          'Use at least 10 characters with uppercase, lowercase, a number, and a symbol (avoid common passwords).'
        );
        return;
      }
      if (password !== confirmPassword) {
        setError('Passwords do not match.');
        return;
      }
    } else if (password.length < 8) {
      setError('Invalid email or password.');
      return;
    }

    const attempts = loadAttempts();
    const record = attempts[cleanEmail];
    const now = Date.now();
    if (mode === 'login' && record && record.lockedUntil > now) {
      const secs = Math.max(1, Math.ceil((record.lockedUntil - now) / 1000));
      setError(`Too many failed attempts. Try again in ${secs}s.`);
      return;
    }

    setBusy(true);
    setError('');
    try {
      const accounts = loadAccounts();
      if (mode === 'signup') {
        if (accounts.some((a) => a.email === cleanEmail)) {
          setError('Unable to create account with this email. Try signing in instead.');
          return;
        }
        const salt = generateSecureToken('SALT', 16);
        const passwordHash = await derivePasswordHashPBKDF2(
          password,
          salt,
          PBKDF2_ITERATIONS
        );
        if (!passwordHash) {
          setError('Secure password protection is unavailable in this browser.');
          return;
        }
        const newAccount: MemberAccount = {
          name: cleanName,
          email: cleanEmail,
          salt,
          passwordHash,
          kdf: 'pbkdf2-sha256',
          iterations: PBKDF2_ITERATIONS,
          joinedAt: new Date().toISOString().slice(0, 10),
        };
        saveAccounts([newAccount, ...accounts]);
        onLoginSuccess({
          name: newAccount.name,
          email: newAccount.email,
          joinedAt: newAccount.joinedAt,
        });
        setPassword('');
        setConfirmPassword('');
        onClose();
      } else {
        const match = accounts.find((a) => a.email === cleanEmail);
        let isValid = false;

        if (match) {
          if (match.kdf === 'pbkdf2-sha256') {
            const candidate = await derivePasswordHashPBKDF2(
              password,
              match.salt,
              match.iterations ?? PBKDF2_ITERATIONS
            );
            isValid = Boolean(
              candidate && timingSafeEqual(candidate, match.passwordHash)
            );
          } else {
            const legacyCandidate = await hashPasswordWithSalt(
              password,
              match.salt
            );
            isValid = Boolean(
              legacyCandidate &&
                timingSafeEqual(legacyCandidate, match.passwordHash)
            );
            // Upgrade legacy hashes seamlessly on successful sign-in
            if (isValid) {
              const newSalt = generateSecureToken('SALT', 16);
              const upgradedHash = await derivePasswordHashPBKDF2(
                password,
                newSalt,
                PBKDF2_ITERATIONS
              );
              if (upgradedHash) {
                const updated = accounts.map((a) =>
                  a.email === match.email
                    ? {
                        ...a,
                        salt: newSalt,
                        passwordHash: upgradedHash,
                        kdf: 'pbkdf2-sha256' as const,
                        iterations: PBKDF2_ITERATIONS,
                      }
                    : a
                );
                saveAccounts(updated);
              }
            }
          }
        }

        if (!match || !isValid) {
          const nextCount = (record?.count ?? 0) + 1;
          attempts[cleanEmail] =
            nextCount >= MAX_FAILED_ATTEMPTS
              ? { count: 0, lockedUntil: now + LOCKOUT_MS }
              : { count: nextCount, lockedUntil: 0 };
          saveAttempts(attempts);
          setError(
            nextCount >= MAX_FAILED_ATTEMPTS
              ? 'Too many failed attempts. Sign-in paused for 60 seconds.'
              : 'Invalid email or password.'
          );
          return;
        }

        delete attempts[cleanEmail];
        saveAttempts(attempts);
        onLoginSuccess({
          name: match.name,
          email: match.email,
          joinedAt: match.joinedAt,
        });
        setPassword('');
        setConfirmPassword('');
        onClose();
      }
    } catch {
      setError('Unable to complete secure authentication in this browser.');
    } finally {
      setBusy(false);
    }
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
        aria-labelledby="account-modal-title"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="checkout-modal-header">
          <div>
            <p className="section-kicker">Hardened Local Browser Account</p>
            <h2 id="account-modal-title" className="checkout-title">
              {currentUser
                ? 'Member Account'
                : mode === 'login'
                ? 'Sign In'
                : 'Create Account'}
            </h2>
          </div>
          <button
            type="button"
            className="icon-btn"
            aria-label="Close account modal"
            onClick={onClose}
          >
            <svg width="18" height="18" viewBox="0 0 256 256" fill="none" aria-hidden="true">
              <line x1="200" y1="56" x2="56" y2="200" stroke="currentColor" strokeWidth="20" strokeLinecap="round" />
              <line x1="200" y1="200" x2="56" y2="56" stroke="currentColor" strokeWidth="20" strokeLinecap="round" />
            </svg>
          </button>
        </div>

        {currentUser ? (
          <div className="account-signed-in">
            <div className="confirm-ref-banner">
              Signed in as {currentUser.name}
            </div>
            <div className="spec-list modal-spec-list">
              <div className="spec-row">
                <span className="spec-key">Email</span>
                <span className="spec-val">{currentUser.email}</span>
              </div>
              <div className="spec-row">
                <span className="spec-key">Member Since</span>
                <span className="spec-val">{currentUser.joinedAt}</span>
              </div>
              <div className="spec-row">
                <span className="spec-key">Protection</span>
                <span className="spec-val">Salted PBKDF2 (150k rounds)</span>
              </div>
              <div className="spec-row">
                <span className="spec-key">Session Scope</span>
                <span className="spec-val">This browser only (auto-timeout)</span>
              </div>
            </div>
            <p className="checkout-note">
              <strong>Honest disclosure:</strong> Accounts are stored locally in
              this browser only — passwords are never saved in plaintext, and no
              live multi-device server or email verification is connected yet.
            </p>
            <button
              type="button"
              className="btn btn-primary btn-full"
              onClick={() => {
                onLogout();
                onClose();
              }}
            >
              Sign Out
            </button>
            {confirmDelete ? (
              <div className="account-delete-confirm">
                <p>Permanently remove this local profile from your browser?</p>
                <div className="checkout-btn-pair">
                  <button
                    type="button"
                    className="btn btn-ghost btn-sm"
                    onClick={() => setConfirmDelete(false)}
                  >
                    Cancel
                  </button>
                  <button
                    type="button"
                    className="btn btn-danger btn-sm"
                    onClick={handleDeleteLocalAccount}
                  >
                    Confirm Delete
                  </button>
                </div>
              </div>
            ) : (
              <button
                type="button"
                className="btn btn-ghost btn-full"
                onClick={() => setConfirmDelete(true)}
              >
                Delete Local Account
              </button>
            )}
          </div>
        ) : (
          <form className="checkout-form" onSubmit={handleSubmit} noValidate>
            <div className="trust-tabs account-mode-tabs">
              <button
                type="button"
                className={`catalog-tab${mode === 'login' ? ' is-active' : ''}`}
                onClick={() => {
                  setMode('login');
                  setError('');
                }}
              >
                Sign In
              </button>
              <button
                type="button"
                className={`catalog-tab${mode === 'signup' ? ' is-active' : ''}`}
                onClick={() => {
                  setMode('signup');
                  setError('');
                }}
              >
                Create Account
              </button>
            </div>

            {mode === 'signup' ? (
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
            ) : null}

            <label className="form-field">
              <span>Email Address</span>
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

            <label className="form-field">
              <span className="password-label-row">
                <span>
                  Password {mode === 'signup' ? '(min. 10 chars)' : ''}
                </span>
                <button
                  type="button"
                  className="password-vis-btn"
                  onClick={() => setShowPassword((s) => !s)}
                >
                  {showPassword ? 'Hide' : 'Show'}
                </button>
              </span>
              <input
                type={showPassword ? 'text' : 'password'}
                minLength={mode === 'signup' ? 10 : 8}
                maxLength={128}
                autoComplete={mode === 'login' ? 'current-password' : 'new-password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••••"
                required
              />
            </label>

            {mode === 'signup' ? (
              <>
                <div className="pwd-strength-box" aria-live="polite">
                  <div className="pwd-strength-head">
                    <span>Password strength</span>
                    <strong className={`pwd-label-s${strength.score}`}>
                      {strength.label}
                    </strong>
                  </div>
                  <div className="pwd-meter-bars" aria-hidden="true">
                    {[1, 2, 3, 4].map((step) => (
                      <span
                        key={step}
                        className={`pwd-bar${
                          strength.score >= step ? ` is-s${strength.score}` : ''
                        }`}
                      />
                    ))}
                  </div>
                  <ul className="pwd-checklist">
                    <li className={strength.checks.length ? 'is-met' : ''}>
                      10+ characters
                    </li>
                    <li className={strength.checks.upper && strength.checks.lower ? 'is-met' : ''}>
                      Upper &amp; lowercase
                    </li>
                    <li className={strength.checks.digit ? 'is-met' : ''}>
                      One number
                    </li>
                    <li className={strength.checks.symbol ? 'is-met' : ''}>
                      One symbol (!@#)
                    </li>
                  </ul>
                </div>

                <label className="form-field">
                  <span>Confirm Password</span>
                  <input
                    type={showPassword ? 'text' : 'password'}
                    minLength={10}
                    maxLength={128}
                    autoComplete="new-password"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    placeholder="Re-enter password"
                    required
                  />
                </label>
              </>
            ) : null}

            <p className="checkout-note">
              Passwords use a random salt with 150,000 rounds of PBKDF2
              protection inside your browser, plus a 5-attempt lockout timer.
              Note: this is a local browser preview — connect server-side
              authentication before launching live customer accounts.
            </p>

            {error ? (
              <p className="form-error" role="alert">
                {error}
              </p>
            ) : null}

            <button
              type="submit"
              className="btn btn-primary btn-full"
              disabled={busy}
            >
              {busy
                ? 'Protecting credentials…'
                : mode === 'login'
                ? 'Sign In'
                : 'Create Account'}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
