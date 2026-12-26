import { useEffect, useState } from 'react';
import type { FormEvent } from 'react';
import {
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
  joinedAt: string;
}

interface AccountModalProps {
  open: boolean;
  currentUser: { name: string; email: string; joinedAt: string } | null;
  onClose: () => void;
  onLoginSuccess: (user: { name: string; email: string; joinedAt: string }) => void;
  onLogout: () => void;
}

const ACCOUNTS_KEY = 'mia_steel_accounts_v1';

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
  const [error, setError] = useState<string>('');
  const [busy, setBusy] = useState<boolean>(false);

  useEffect(() => {
    if (!open) return;
    setError('');
    setPassword('');
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const cleanEmail = sanitizeText(email, 120).toLowerCase();
    const cleanName = sanitizeText(name, 80);

    if (!isValidEmail(cleanEmail)) {
      setError('Please enter a valid email address.');
      return;
    }
    if (password.length < 8) {
      setError('Password must be at least 8 characters long.');
      return;
    }

    setBusy(true);
    setError('');
    try {
      const accounts = loadAccounts();
      if (mode === 'signup') {
        if (cleanName.length < 2) {
          setError('Please enter your full name.');
          return;
        }
        if (accounts.some((a) => a.email === cleanEmail)) {
          setError('An account with this email already exists. Please sign in.');
          return;
        }
        const salt = generateSecureToken('SALT', 12);
        const passwordHash = await hashPasswordWithSalt(password, salt);
        if (!passwordHash) {
          setError('Secure password hashing is unavailable in this browser.');
          return;
        }
        const newAccount: MemberAccount = {
          name: cleanName,
          email: cleanEmail,
          salt,
          passwordHash,
          joinedAt: new Date().toISOString().slice(0, 10),
        };
        window.localStorage.setItem(
          ACCOUNTS_KEY,
          JSON.stringify([newAccount, ...accounts].slice(0, 20))
        );
        onLoginSuccess({
          name: newAccount.name,
          email: newAccount.email,
          joinedAt: newAccount.joinedAt,
        });
        setPassword('');
        onClose();
      } else {
        const match = accounts.find((a) => a.email === cleanEmail);
        if (!match) {
          setError('No account found for that email. Create an account first.');
          return;
        }
        const candidateHash = await hashPasswordWithSalt(password, match.salt);
        if (!candidateHash || !timingSafeEqual(candidateHash, match.passwordHash)) {
          setError('Incorrect email or password.');
          return;
        }
        onLoginSuccess({
          name: match.name,
          email: match.email,
          joinedAt: match.joinedAt,
        });
        setPassword('');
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
            <p className="section-kicker">Protected with Salted SHA-256</p>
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
                <span className="spec-key">Credential Storage</span>
                <span className="spec-val">Salted SHA-256 (Browser)</span>
              </div>
            </div>
            <p className="checkout-note">
              Your local session protects order preferences inside this browser.
              For multi-device cloud accounts, connect Firebase Authentication.
            </p>
            <button
              type="button"
              className="btn btn-ghost btn-full"
              onClick={() => {
                onLogout();
                onClose();
              }}
            >
              Sign Out
            </button>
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
              <span>Password (min. 8 characters)</span>
              <input
                type="password"
                minLength={8}
                maxLength={128}
                autoComplete={mode === 'login' ? 'current-password' : 'new-password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                required
              />
            </label>

            <p className="checkout-note">
              Passwords are never saved in plaintext—each account uses a unique
              cryptographic salt hashed via Web Crypto SHA-256 locally in your
              browser.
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
                ? 'Verifying…'
                : mode === 'login'
                ? 'Sign In Securely'
                : 'Create Secure Account'}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
