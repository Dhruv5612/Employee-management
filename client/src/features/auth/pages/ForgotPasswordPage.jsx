import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { authApi } from '../services/authApi.js';
import Input from '../../../components/common/Input.jsx';
import { useToast } from '../../../hooks/useToast.js';
import AuthShell from '../components/AuthShell.jsx';
import {
  Mail,
  ArrowLeft,
  KeyRound,
  CheckCircle2,
  RefreshCw,
  ExternalLink,
  MailCheck,
  Check,
  Copy,
  Sparkles,
} from 'lucide-react';
import { isDemoMode, setDemoMode } from '../../../services/apiClient.js';

export default function ForgotPasswordPage() {
  const [step, setStep] = useState('ASK_EMAIL');
  const [email, setEmail] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [errorBanner, setErrorBanner] = useState('');
  const [validationError, setValidationError] = useState('');

  const [submittedResult, setSubmittedResult] = useState(null);
  const [countdown, setCountdown] = useState(60);
  const [isResending, setIsResending] = useState(false);
  const [copied, setCopied] = useState(false);
  const [demoActive, setDemoActive] = useState(isDemoMode());

  const { success, error: toastError, info } = useToast();

  useEffect(() => {
    let timer;
    if (step === 'EMAIL_SENT' && countdown > 0) {
      timer = setInterval(() => {
        setCountdown((prev) => (prev > 0 ? prev - 1 : 0));
      }, 1000);
    }
    return () => clearInterval(timer);
  }, [step, countdown]);

  const validateEmail = (val) => {
    const trimmed = (val || '').trim();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!trimmed) return 'Please enter your work email address';
    if (!emailRegex.test(trimmed)) return 'Please enter a valid email address';
    return '';
  };

  const handleRequestReset = async (e) => {
    if (e) e.preventDefault();
    const err = validateEmail(email);
    if (err) {
      setValidationError(err);
      return;
    }

    setValidationError('');
    setErrorBanner('');
    setIsLoading(true);

    try {
      const res = await authApi.forgotPassword(email.trim());
      setSubmittedResult(res);
      setStep('EMAIL_SENT');
      setCountdown(60);

      if (res.delivered) {
        success(`Password reset email dispatched to ${email.trim()}! Please check your mailbox.`);
      } else {
        info(`Password reset instructions generated for ${email.trim()}.`);
      }
    } catch (err) {
      const backendMsg =
        err.response?.data?.message || err.message || 'Unable to request password reset. Please try again.';
      setErrorBanner(backendMsg);
      toastError(backendMsg);
    } finally {
      setIsLoading(false);
    }
  };

  const handleResend = async () => {
    if (countdown > 0 || isResending) return;
    setIsResending(true);
    setErrorBanner('');

    try {
      const res = await authApi.forgotPassword(email.trim());
      setSubmittedResult(res);
      setCountdown(60);
      if (res.delivered) {
        success(`A fresh password reset email has been dispatched to ${email.trim()}!`);
      } else {
        info('New password reset link generated!');
      }
    } catch (err) {
      const backendMsg = err.response?.data?.message || err.message || 'Failed to resend reset email.';
      toastError(backendMsg);
    } finally {
      setIsResending(false);
    }
  };

  const handleCopyEmail = () => {
    if (email) {
      navigator.clipboard.writeText(email.trim());
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const toggleMode = () => {
    const next = !demoActive;
    setDemoMode(next);
    setDemoActive(next);
    info(
      next
        ? 'Switched to Demo Storage Mode (Runs locally in your browser)'
        : 'Switched to Live API Mode (Connecting to backend server)'
    );
  };

  return (
    <AuthShell
      icon={step === 'EMAIL_SENT' ? MailCheck : KeyRound}
      iconTone={step === 'EMAIL_SENT' ? 'success' : 'primary'}
      title={step === 'EMAIL_SENT' ? 'Check Your Email' : 'Forgot Password?'}
      subtitle={
        step === 'EMAIL_SENT'
          ? 'We have prepared password recovery instructions for your account'
          : 'Enter your registered email address to receive a secure password reset link'
      }
      backTo="/signin"
      backLabel="Back to Sign In"
      demoActive={demoActive}
      onToggleMode={toggleMode}
      errorBanner={errorBanner}
      showcaseTag="Account Recovery"
      showcaseHeadline="Recover Access Quickly & Safely"
      showcaseDesc="Time-limited password reset links expire automatically after 60 minutes to protect your account."
    >
      {step === 'ASK_EMAIL' && (
        <form onSubmit={handleRequestReset} noValidate>
          <Input
            label="Registered Work Email"
            name="email"
            type="email"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              if (validationError) setValidationError('');
            }}
            placeholder="e.g. name@company.com"
            icon={Mail}
            error={validationError}
            autoFocus
            required
          />

          <div
            style={{
              backgroundColor: 'var(--ws-bg-subtle)',
              border: '1px solid var(--ws-border)',
              borderRadius: '12px',
              padding: '0.85rem 1rem',
              marginTop: '0.5rem',
              marginBottom: '1.4rem',
              fontSize: '0.82rem',
              color: 'var(--ws-text-secondary)',
              lineHeight: 1.55,
              display: 'flex',
              alignItems: 'flex-start',
              gap: '0.6rem',
            }}
          >
            <Sparkles size={16} color="var(--ws-accent)" style={{ flexShrink: 0, marginTop: '0.15rem' }} aria-hidden="true" />
            <div>
              Enter the email associated with your workspace account. Your reset link remains valid for 60 minutes.
            </div>
          </div>

          <button type="submit" disabled={isLoading} className="btn-3d-primary" style={{ width: '100%' }}>
            <KeyRound size={16} aria-hidden="true" />
            <span>{isLoading ? 'Sending Link...' : 'Send Password Reset Email'}</span>
          </button>

          <div style={{ textAlign: 'center', marginTop: '1.4rem' }}>
            <Link
              to="/signin"
              style={{
                fontSize: '0.85rem',
                color: 'var(--ws-accent)',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.35rem',
                fontWeight: 700,
                textDecoration: 'none',
              }}
            >
              <ArrowLeft size={15} aria-hidden="true" /> Remember your password? Sign In
            </Link>
          </div>
        </form>
      )}

      {step === 'EMAIL_SENT' && (
        <div>
          <div
            style={{
              backgroundColor: 'rgba(16, 185, 129, 0.12)',
              border: '1px solid rgba(16, 185, 129, 0.3)',
              borderRadius: '14px',
              padding: '1.25rem 1rem',
              textAlign: 'center',
              marginBottom: '1.25rem',
            }}
          >
            <div style={{ fontSize: '0.82rem', color: '#10b981', fontWeight: 700, marginBottom: '0.45rem' }}>
              {submittedResult?.resetUrl ? 'Password reset generated for:' : 'Password reset link sent to:'}
            </div>
            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.5rem',
                backgroundColor: 'var(--ws-surface-solid)',
                border: '1px solid var(--ws-border)',
                borderRadius: '10px',
                padding: '0.42rem 0.85rem',
                fontSize: '0.94rem',
                fontWeight: 700,
                color: 'var(--ws-text)',
                wordBreak: 'break-all',
              }}
            >
              <Mail size={15} color="#10b981" aria-hidden="true" />
              <span>{email.trim()}</span>
              <button
                type="button"
                onClick={handleCopyEmail}
                style={{
                  background: 'none',
                  border: 'none',
                  color: copied ? '#10b981' : 'var(--ws-text-muted)',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  padding: '2px',
                }}
                aria-label="Copy email address"
                title="Copy email to clipboard"
              >
                {copied ? <Check size={14} /> : <Copy size={14} />}
              </button>
            </div>
          </div>

          {submittedResult?.resetUrl ? (
            <div
              style={{
                padding: '0.95rem 1rem',
                backgroundColor: 'var(--ws-badge-bg)',
                border: '1px solid var(--ws-border-strong)',
                borderRadius: '12px',
                color: 'var(--ws-text)',
                fontSize: '0.84rem',
                marginBottom: '1.25rem',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.55rem', marginBottom: '0.65rem' }}>
                <KeyRound size={17} color="var(--ws-accent)" aria-hidden="true" />
                <strong>Demo / Safe-Mode Recovery Link</strong>
              </div>
              <Link
                to={submittedResult.resetUrl}
                className="btn-3d-primary"
                style={{ padding: '0.52rem 1rem', fontSize: '0.82rem', borderRadius: '10px' }}
              >
                <span>Open Reset Password Page</span>
                <ExternalLink size={14} aria-hidden="true" />
              </Link>
            </div>
          ) : (
            <div
              style={{
                padding: '0.85rem 1rem',
                backgroundColor: 'var(--ws-bg-subtle)',
                border: '1px solid var(--ws-border)',
                borderRadius: '12px',
                color: 'var(--ws-text-secondary)',
                fontSize: '0.84rem',
                marginBottom: '1.25rem',
                display: 'flex',
                alignItems: 'center',
                gap: '0.6rem',
              }}
            >
              <CheckCircle2 size={20} color="#10b981" style={{ flexShrink: 0 }} aria-hidden="true" />
              <div>
                {submittedResult?.delivered
                  ? `A password reset link was dispatched to ${email.trim()}. Check your inbox or spam folder.`
                  : `If an account exists for ${email.trim()}, recovery instructions have been dispatched.`}
              </div>
            </div>
          )}

          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              marginTop: '1.25rem',
              fontSize: '0.82rem',
            }}
          >
            <button
              type="button"
              onClick={() => setStep('ASK_EMAIL')}
              style={{
                background: 'none',
                border: 'none',
                color: 'var(--ws-text-muted)',
                cursor: 'pointer',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '4px',
                fontWeight: 700,
                padding: 0,
              }}
            >
              <ArrowLeft size={14} aria-hidden="true" /> Change Email
            </button>

            <button
              type="button"
              disabled={countdown > 0 || isResending}
              onClick={handleResend}
              style={{
                background: 'none',
                border: 'none',
                color: countdown > 0 ? 'var(--ws-text-muted)' : 'var(--ws-accent)',
                cursor: countdown > 0 ? 'not-allowed' : 'pointer',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '4px',
                fontWeight: 700,
                padding: 0,
              }}
            >
              <RefreshCw size={13} className={isResending ? 'animate-spin' : ''} aria-hidden="true" />
              {countdown > 0 ? `Resend (${countdown}s)` : 'Resend Link'}
            </button>
          </div>
        </div>
      )}
    </AuthShell>
  );
}
