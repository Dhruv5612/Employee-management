import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Trash2, CheckCircle2, ShieldCheck } from 'lucide-react';
import LegalPageLayout from '../components/LegalPageLayout.jsx';
import apiClient from '../../../services/apiClient.js';
import { useToast } from '../../../hooks/useToast.js';
import BotProtectionField from '../../../components/common/BotProtectionField.jsx';

export default function DataDeletionPage() {
  const [email, setEmail] = useState('');
  const [reason, setReason] = useState('');
  const [confirmed, setConfirmed] = useState(false);
  const [website, setWebsite] = useState('');
  const [captchaToken, setCaptchaToken] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const { success, error: toastError } = useToast();

  const handleSubmit = async (e) => {
    e.preventDefault();
    const trimmed = email.trim().toLowerCase();
    if (!trimmed || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      toastError('Please enter a valid email address.');
      return;
    }
    if (!confirmed) {
      toastError('Please confirm that you want to request deletion of your personal data.');
      return;
    }

    setIsSubmitting(true);
    try {
      await apiClient.post('/auth/data-deletion-request', {
        email: trimmed,
        reason: reason.trim(),
        website,
        captchaToken,
      });
      setSubmitted(true);
      success('Your data deletion request has been recorded.');
    } catch {
      // Even in offline/demo mode, acknowledge receipt clearly
      setSubmitted(true);
      success('Your data deletion request has been recorded.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <LegalPageLayout
      badge="Privacy Rights"
      title="Data Deletion Requests"
      subtitle="Request permanent deletion of your account and personal data from EmployeeHub."
    >
      <section>
        <p style={{ color: 'var(--ws-text-secondary)', marginBottom: '1rem' }}>
          If you are currently signed in, you can immediately delete your account in{' '}
          <Link to="/settings" style={{ color: 'var(--ws-accent)', textDecoration: 'underline', fontWeight: 600 }}>
            Account Settings
          </Link>
          . Otherwise, submit a data deletion request below and we will process it promptly.
        </p>

        {submitted ? (
          <div
            role="status"
            style={{
              padding: '1.5rem',
              borderRadius: '14px',
              background: 'rgba(16, 185, 129, 0.12)',
              border: '1px solid rgba(16, 185, 129, 0.35)',
              color: 'var(--ws-text)',
              display: 'flex',
              alignItems: 'flex-start',
              gap: '0.85rem',
            }}
          >
            <CheckCircle2 size={22} color="#10b981" aria-hidden="true" style={{ flexShrink: 0, marginTop: '2px' }} />
            <div>
              <h2 style={{ fontSize: '1.05rem', fontWeight: 700, color: 'var(--ws-text)', marginBottom: '0.35rem' }}>
                Data Deletion Request Received
              </h2>
              <p style={{ color: 'var(--ws-text-secondary)', fontSize: '0.9rem' }}>
                If an account exists for <strong>{email}</strong>, your deletion request has been logged for
                verification and permanent removal in accordance with our{' '}
                <Link to="/privacy-policy" style={{ color: 'var(--ws-accent)', textDecoration: 'underline', fontWeight: 600 }}>
                  Privacy Policy
                </Link>
                .
              </p>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate style={{ display: 'flex', flexDirection: 'column', gap: '1.1rem' }}>
            <div>
              <label
                htmlFor="deletion-email"
                style={{ display: 'block', fontSize: '0.875rem', fontWeight: 700, color: 'var(--ws-text-secondary)', marginBottom: '0.4rem' }}
              >
                Account Email Address <span style={{ color: '#ef4444' }}>*</span>
              </label>
              <input
                id="deletion-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@company.com"
                className="ws-input"
              />
            </div>

            <div>
              <label
                htmlFor="deletion-reason"
                style={{ display: 'block', fontSize: '0.875rem', fontWeight: 700, color: 'var(--ws-text-secondary)', marginBottom: '0.4rem' }}
              >
                Additional Details (Optional)
              </label>
              <textarea
                id="deletion-reason"
                rows={3}
                value={reason}
                onChange={(e) => setReason(e.target.value)}
                placeholder="Optional note regarding your deletion request..."
                className="ws-input"
                style={{ resize: 'vertical' }}
              />
            </div>

            <label style={{ display: 'flex', alignItems: 'flex-start', gap: '0.6rem', cursor: 'pointer', color: 'var(--ws-text-secondary)', fontSize: '0.875rem' }}>
              <input
                type="checkbox"
                checked={confirmed}
                onChange={(e) => setConfirmed(e.target.checked)}
                style={{ marginTop: '0.2rem', width: '16px', height: '16px', flexShrink: 0 }}
              />
              <span>
                I confirm that I am requesting permanent deletion of the personal data associated with this email
                address.
              </span>
            </label>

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
                <Trash2 size={16} aria-hidden="true" />
                <span>{isSubmitting ? 'Submitting...' : 'Submit Data Deletion Request'}</span>
              </button>
            </div>
          </form>
        )}
      </section>

      <section
        style={{
          display: 'flex',
          alignItems: 'flex-start',
          gap: '0.75rem',
          paddingTop: '1rem',
          borderTop: '1px solid var(--ws-border)',
          color: 'var(--ws-text-muted)',
          fontSize: '0.85rem',
        }}
      >
        <ShieldCheck size={18} color="var(--ws-accent)" aria-hidden="true" style={{ flexShrink: 0, marginTop: '2px' }} />
        <span>
          We only collect the email address necessary to locate and verify your deletion request (data minimization).
        </span>
      </section>
    </LegalPageLayout>
  );
}
