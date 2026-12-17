import React, { useState, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { MailX, CheckCircle2 } from 'lucide-react';
import LegalPageLayout from '../components/LegalPageLayout.jsx';
import apiClient from '../../../services/apiClient.js';
import { useToast } from '../../../hooks/useToast.js';
import BotProtectionField from '../../../components/common/BotProtectionField.jsx';

export default function UnsubscribePage() {
  const [searchParams] = useSearchParams();
  const [email, setEmail] = useState(searchParams.get('email') || '');
  const [website, setWebsite] = useState('');
  const [captchaToken, setCaptchaToken] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [done, setDone] = useState(false);
  const { success, error: toastError } = useToast();

  useEffect(() => {
    const paramEmail = searchParams.get('email');
    if (paramEmail) {
      setEmail(paramEmail);
    }
  }, [searchParams]);

  const handleUnsubscribe = async (e) => {
    e.preventDefault();
    const trimmed = email.trim().toLowerCase();
    if (!trimmed || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      toastError('Please enter a valid email address.');
      return;
    }

    setIsSubmitting(true);
    try {
      await apiClient.post('/auth/unsubscribe', { email: trimmed, website, captchaToken });
      setDone(true);
      success('You have been unsubscribed from non-essential email notifications.');
    } catch {
      setDone(true);
      success('Your unsubscribe preference has been recorded.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <LegalPageLayout
      badge="Email Preferences"
      title="Unsubscribe from Emails"
      subtitle="Opt out of optional product updates and non-essential email notifications at any time."
    >
      {done ? (
        <div
          role="status"
          style={{
            padding: '1.5rem',
            borderRadius: '12px',
            background: 'rgba(16, 185, 129, 0.12)',
            border: '1px solid rgba(16, 185, 129, 0.35)',
            display: 'flex',
            alignItems: 'flex-start',
            gap: '0.85rem',
          }}
        >
          <CheckCircle2 size={22} color="#10b981" aria-hidden="true" style={{ flexShrink: 0, marginTop: '2px' }} />
          <div>
            <h2 style={{ fontSize: '1.05rem', fontWeight: 700, color: 'var(--ws-text)', marginBottom: '0.35rem' }}>
              Unsubscribed Successfully
            </h2>
            <p style={{ color: 'var(--ws-text-secondary)', fontSize: '0.9rem' }}>
              Non-essential email notifications have been disabled for <strong>{email}</strong>. Security-critical
              emails (such as password resets you explicitly request) are still sent only when initiated by you.
            </p>
          </div>
        </div>
      ) : (
        <form onSubmit={handleUnsubscribe} noValidate style={{ display: 'flex', flexDirection: 'column', gap: '1.1rem' }}>
          <div>
            <label
              htmlFor="unsubscribe-email"
              style={{ display: 'block', fontSize: '0.875rem', fontWeight: 700, color: 'var(--ws-text-secondary)', marginBottom: '0.4rem' }}
            >
              Email Address <span style={{ color: '#ef4444' }}>*</span>
            </label>
            <input
              id="unsubscribe-email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@company.com"
              className="ws-input"
            />
          </div>

          <BotProtectionField
            honeypotValue={website}
            onHoneypotChange={(e) => setWebsite(e.target.value)}
            onCaptchaToken={setCaptchaToken}
          />

          <div>
            <button
              type="submit"
              disabled={isSubmitting}
              className="btn-3d-primary"
              style={{ padding: '0.75rem 1.4rem' }}
            >
              <MailX size={16} aria-hidden="true" />
              <span>{isSubmitting ? 'Updating...' : 'Unsubscribe'}</span>
            </button>
          </div>

          <p style={{ color: 'var(--ws-text-muted)', fontSize: '0.85rem' }}>
            Want to delete all your data instead? Visit our{' '}
            <Link to="/data-deletion" style={{ color: 'var(--ws-accent)', textDecoration: 'underline', fontWeight: 600 }}>
              Data Deletion Request page
            </Link>
            .
          </p>
        </form>
      )}
    </LegalPageLayout>
  );
}
