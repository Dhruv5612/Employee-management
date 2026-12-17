import React, { useState, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { authApi } from '../services/authApi.js';
import Input from '../../../components/common/Input.jsx';
import Loader from '../../../components/common/Loader.jsx';
import AuthShell from '../components/AuthShell.jsx';
import { CheckCircle2, AlertCircle, ArrowLeft, MailCheck } from 'lucide-react';

export default function VerifyEmailPage() {
  const [searchParams] = useSearchParams();
  const token = searchParams.get('token');

  const [inputToken, setInputToken] = useState(token || '');
  const [loading, setLoading] = useState(Boolean(token));
  const [status, setStatus] = useState(null);
  const [message, setMessage] = useState('');

  const executeVerification = async (verifyToken) => {
    if (!verifyToken) return;
    setLoading(true);
    try {
      const res = await authApi.verifyEmail(verifyToken);
      setStatus('success');
      setMessage(res.message || 'Email has been verified successfully!');
    } catch (err) {
      setStatus('error');
      setMessage(err.response?.data?.message || err.message || 'Email verification failed');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (token) {
      executeVerification(token);
    }
  }, [token]);

  return (
    <AuthShell
      icon={status === 'success' ? CheckCircle2 : MailCheck}
      iconTone={status === 'success' ? 'success' : 'primary'}
      title="Email Verification"
      subtitle="Confirm your corporate email address"
      backTo="/signin"
      backLabel="Back to Sign In"
      showcaseTag="Email Confirmation"
      showcaseHeadline="Verify Your Workspace Email"
      showcaseDesc="Confirming your email protects your account and enables secure two-factor authentication."
    >
      {loading ? (
        <Loader message="Verifying authentication token..." />
      ) : status === 'success' ? (
        <div style={{ textAlign: 'center', padding: '1rem 0' }}>
          <div
            style={{
              width: '60px',
              height: '60px',
              borderRadius: '50%',
              backgroundColor: 'rgba(16, 185, 129, 0.14)',
              color: '#10b981',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              marginBottom: '1rem',
            }}
          >
            <CheckCircle2 size={32} aria-hidden="true" />
          </div>
          <h3 style={{ fontSize: '1.2rem', fontWeight: 800, color: '#10b981', marginBottom: '0.5rem' }}>
            Verified Successfully
          </h3>
          <p style={{ fontSize: '0.92rem', color: 'var(--ws-text-secondary)', marginBottom: '1.5rem' }}>
            {message}
          </p>
          <Link to="/signin" className="btn-3d-primary" style={{ width: '100%' }}>
            Proceed to Sign In
          </Link>
        </div>
      ) : status === 'error' ? (
        <div style={{ textAlign: 'center', padding: '1rem 0' }}>
          <div
            style={{
              width: '60px',
              height: '60px',
              borderRadius: '50%',
              backgroundColor: 'rgba(239, 68, 68, 0.14)',
              color: '#ef4444',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              marginBottom: '1rem',
            }}
          >
            <AlertCircle size={32} aria-hidden="true" />
          </div>
          <h3 style={{ fontSize: '1.2rem', fontWeight: 800, color: '#ef4444', marginBottom: '0.5rem' }}>
            Verification Problem
          </h3>
          <p style={{ fontSize: '0.92rem', color: 'var(--ws-text-secondary)', marginBottom: '1.5rem' }}>
            {message}
          </p>
          <Link to="/signin" className="btn-3d-secondary" style={{ width: '100%' }}>
            <ArrowLeft size={16} aria-hidden="true" />
            <span>Back to Sign In</span>
          </Link>
        </div>
      ) : (
        <form
          onSubmit={(e) => {
            e.preventDefault();
            executeVerification(inputToken);
          }}
        >
          <Input
            label="Verification Code / Token"
            value={inputToken}
            onChange={(e) => setInputToken(e.target.value)}
            placeholder="Paste your verification token here..."
            icon={MailCheck}
            required
          />

          <button type="submit" className="btn-3d-primary" style={{ width: '100%', marginTop: '0.5rem' }}>
            Verify Email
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
              }}
            >
              <ArrowLeft size={15} aria-hidden="true" /> Return to Sign In
            </Link>
          </div>
        </form>
      )}
    </AuthShell>
  );
}
