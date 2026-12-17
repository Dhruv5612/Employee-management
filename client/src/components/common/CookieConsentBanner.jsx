import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Cookie, Settings, X } from 'lucide-react';

const CONSENT_STORAGE_KEY = 'employeehub_cookie_consent';

/**
 * Accessible, dark-pattern-free cookie consent banner.
 * Adapts automatically to Light and Dark theme CSS variables.
 */
export default function CookieConsentBanner() {
  const [isVisible, setIsVisible] = useState(false);
  const [showCustomize, setShowCustomize] = useState(false);
  const [functionalEnabled, setFunctionalEnabled] = useState(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(CONSENT_STORAGE_KEY);
      if (!saved) {
        setIsVisible(true);
      } else {
        const parsed = JSON.parse(saved);
        setFunctionalEnabled(!!parsed.functional);
      }
    } catch {
      setIsVisible(true);
    }

    const handleOpenSettings = () => {
      setShowCustomize(true);
      setIsVisible(true);
    };

    window.addEventListener('open-cookie-settings', handleOpenSettings);
    return () => window.removeEventListener('open-cookie-settings', handleOpenSettings);
  }, []);

  const saveConsent = (functional) => {
    try {
      localStorage.setItem(
        CONSENT_STORAGE_KEY,
        JSON.stringify({
          essential: true,
          functional: !!functional,
          updatedAt: new Date().toISOString(),
        })
      );
    } catch {
      // Ignore storage errors
    }
    setFunctionalEnabled(!!functional);
    setShowCustomize(false);
    setIsVisible(false);
  };

  if (!isVisible) return null;

  return (
    <div
      role="dialog"
      aria-modal="false"
      aria-label="Cookie consent preferences"
      style={{
        position: 'fixed',
        bottom: '1rem',
        left: '1rem',
        right: '1rem',
        zIndex: 1000,
        maxWidth: '720px',
        margin: '0 auto',
        background: 'var(--ws-surface-solid)',
        border: '1px solid var(--ws-border-strong)',
        borderRadius: '20px',
        padding: '1.25rem 1.45rem',
        boxShadow: 'var(--ws-shadow-3d)',
        color: 'var(--ws-text)',
      }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '1rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '0.5rem' }}>
          <Cookie size={20} color="var(--ws-accent)" aria-hidden="true" />
          <h2 style={{ fontSize: '1rem', fontWeight: 800, color: 'var(--ws-text)', margin: 0 }}>
            Cookie &amp; Storage Preferences
          </h2>
        </div>

        <button
          type="button"
          onClick={() => saveConsent(false)}
          aria-label="Reject non-essential cookies and close"
          style={{
            background: 'transparent',
            border: '1px solid var(--ws-border)',
            borderRadius: '8px',
            color: 'var(--ws-text-secondary)',
            padding: '0.28rem',
            cursor: 'pointer',
            display: 'inline-flex',
          }}
        >
          <X size={16} aria-hidden="true" />
        </button>
      </div>

      <p style={{ fontSize: '0.865rem', color: 'var(--ws-text-secondary)', lineHeight: 1.55, marginBottom: '0.9rem' }}>
        We use strictly necessary cookies for authentication and security, and optional local storage for theme and UI
        preferences. We do not use advertising or third-party tracking cookies. Read our{' '}
        <Link to="/cookie-policy" style={{ color: 'var(--ws-accent)', textDecoration: 'underline', fontWeight: 600 }}>
          Cookie Policy
        </Link>{' '}
        and{' '}
        <Link to="/privacy-policy" style={{ color: 'var(--ws-accent)', textDecoration: 'underline', fontWeight: 600 }}>
          Privacy Policy
        </Link>
        .
      </p>

      {showCustomize && (
        <div
          style={{
            background: 'var(--ws-bg-subtle)',
            border: '1px solid var(--ws-border)',
            borderRadius: '12px',
            padding: '0.85rem 1rem',
            marginBottom: '1rem',
            display: 'flex',
            flexDirection: 'column',
            gap: '0.65rem',
            fontSize: '0.85rem',
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '1rem' }}>
            <div>
              <strong style={{ color: 'var(--ws-text)' }}>Strictly Necessary</strong>
              <div style={{ color: 'var(--ws-text-muted)', fontSize: '0.8rem' }}>
                Required for sign-in sessions and security (always active).
              </div>
            </div>
            <span style={{ color: '#10b981', fontWeight: 700, fontSize: '0.8rem' }}>Always On</span>
          </div>

          <label
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              gap: '1rem',
              cursor: 'pointer',
            }}
          >
            <div>
              <strong style={{ color: 'var(--ws-text)' }}>Functional Preferences</strong>
              <div style={{ color: 'var(--ws-text-muted)', fontSize: '0.8rem' }}>
                Remembers theme, table density, and demo mode settings.
              </div>
            </div>
            <input
              type="checkbox"
              checked={functionalEnabled}
              onChange={(e) => setFunctionalEnabled(e.target.checked)}
              style={{ width: '18px', height: '18px', cursor: 'pointer' }}
            />
          </label>
        </div>
      )}

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.6rem', justifyContent: 'flex-end' }}>
        <button
          type="button"
          onClick={() => setShowCustomize((prev) => !prev)}
          className="btn-3d-secondary"
          style={{ padding: '0.48rem 0.9rem', fontSize: '0.84rem', borderRadius: '10px' }}
        >
          <Settings size={14} aria-hidden="true" />
          <span>{showCustomize ? 'Hide Options' : 'Customize'}</span>
        </button>

        {showCustomize ? (
          <button
            type="button"
            onClick={() => saveConsent(functionalEnabled)}
            className="btn-3d-primary"
            style={{ padding: '0.48rem 1rem', fontSize: '0.84rem', borderRadius: '10px' }}
          >
            Save Preferences
          </button>
        ) : (
          <>
            <button
              type="button"
              onClick={() => saveConsent(false)}
              className="btn-3d-secondary"
              style={{ padding: '0.48rem 1rem', fontSize: '0.84rem', borderRadius: '10px' }}
            >
              Reject Non-Essential
            </button>
            <button
              type="button"
              onClick={() => saveConsent(true)}
              className="btn-3d-primary"
              style={{ padding: '0.48rem 1rem', fontSize: '0.84rem', borderRadius: '10px' }}
            >
              Accept All
            </button>
          </>
        )}
      </div>
    </div>
  );
}
