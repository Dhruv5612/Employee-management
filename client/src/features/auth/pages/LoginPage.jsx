import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { authApi } from '../services/authApi.js';
import authStorage from '../../../services/authStorage.js';
import Input from '../../../components/common/Input.jsx';
import { useToast } from '../../../hooks/useToast.js';
import AuthShell from '../components/AuthShell.jsx';
import PasswordCriteriaBox from '../components/PasswordCriteriaBox.jsx';
import {
  Mail,
  Lock,
  Sparkles,
  Eye,
  EyeOff,
  ArrowLeft,
  LogIn,
  KeyRound,
  RefreshCw,
  CheckCircle2,
  ShieldCheck,
} from 'lucide-react';
import { isDemoMode, setDemoMode } from '../../../services/apiClient.js';

export default function LoginPage() {
  const [step, setStep] = useState('CREDENTIALS');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const [otp, setOtp] = useState('');
  const [otpEmail, setOtpEmail] = useState('');
  const [devOtp, setDevOtp] = useState('');
  const [isDelivered, setIsDelivered] = useState(false);
  const [countdown, setCountdown] = useState(60);
  const [resending, setResending] = useState(false);

  const [isLoading, setIsLoading] = useState(false);
  const [errors, setErrors] = useState({});
  const [errorBanner, setErrorBanner] = useState('');
  const [demoActive, setDemoActive] = useState(isDemoMode());

  const navigate = useNavigate();
  const { success, error: toastError, info } = useToast();

  const hasMinLength = password.length >= 8;
  const hasAlphabet = /[a-zA-Z]/.test(password);
  const hasNumber = /[0-9]/.test(password);
  const hasSpecial = /[^a-zA-Z0-9]/.test(password);

  useEffect(() => {
    let timer;
    if (step === 'OTP_VERIFICATION' && countdown > 0) {
      timer = setInterval(() => {
        setCountdown((prev) => (prev > 0 ? prev - 1 : 0));
      }, 1000);
    }
    return () => clearInterval(timer);
  }, [step, countdown]);

  const validateCredentials = () => {
    const errs = {};
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email.trim()) {
      errs.email = 'Please enter your work email';
    } else if (!emailRegex.test(email.trim())) {
      errs.email = 'Please enter a valid email address';
    }

    if (!password) {
      errs.password = 'Please enter your password';
    } else if (!hasMinLength) {
      errs.password = 'Password must be at least 8 characters';
    } else if (!hasAlphabet) {
      errs.password = 'Password must contain at least one alphabet letter';
    } else if (!hasNumber) {
      errs.password = 'Password must contain at least one number';
    } else if (!hasSpecial) {
      errs.password = 'Password must contain at least one special character (e.g. @, #, $, %)';
    }

    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleAuthenticate = async (e) => {
    if (e) e.preventDefault();
    if (!validateCredentials()) return;

    setErrorBanner('');
    setIsLoading(true);

    try {
      const res = await authApi.login(email.trim(), password);

      if (res && res.requiresOtp) {
        setOtpEmail(res.email || email.trim());
        setDevOtp(res.devOtp || '');
        setIsDelivered(!!res.delivered);
        setStep('OTP_VERIFICATION');
        setOtp('');
        setCountdown(60);

        if (res.delivered) {
          success(`Password verified! 6-digit approval code sent to ${res.email || email.trim()}`);
        } else {
          info('Password verified! OTP code generated.');
        }
      } else if (res && res.token) {
        authStorage.setToken(res.token);
        authStorage.setUser(res.user);
        success(`Welcome back, ${res.user.name || 'User'}!`);
        navigate('/dashboard');
      }
    } catch (err) {
      const backendMsg = err.response?.data?.message || err.message || 'Authentication failed. Please verify credentials.';
      setErrorBanner(backendMsg);
      toastError(backendMsg);
    } finally {
      setIsLoading(false);
    }
  };

  const handleVerifyOtp = async (e) => {
    if (e) e.preventDefault();
    if (isLoading) return;
    if (!otp.trim() || otp.trim().length !== 6) {
      setErrors({ otp: 'Please enter the 6-digit verification code' });
      return;
    }

    const emailToVerify = (otpEmail || email).trim().toLowerCase();
    setErrorBanner('');
    setIsLoading(true);

    try {
      const data = await authApi.verifyLoginOtp(emailToVerify, otp.trim());
      authStorage.setToken(data.token);
      authStorage.setUser(data.user);
      success(`Two-Factor Authentication verified! Welcome back, ${data.user.name || 'User'}!`);
      navigate('/dashboard');
    } catch (err) {
      const backendMsg = err.response?.data?.message || err.message || 'Invalid or expired OTP code.';
      setErrorBanner(backendMsg);
      toastError(backendMsg);
    } finally {
      setIsLoading(false);
    }
  };

  const handleResendOtp = async () => {
    if (countdown > 0 || resending || isLoading) return;
    setResending(true);
    setErrorBanner('');
    try {
      const emailToResend = (otpEmail || email).trim().toLowerCase();
      const res = await authApi.resendOtp(emailToResend, 'login');
      if (res.devOtp) setDevOtp(res.devOtp);
      setIsDelivered(!!res.delivered);
      setCountdown(60);
      if (res.delivered) {
        success('A new approval code has been sent directly to your Gmail!');
      } else {
        info('New OTP code generated!');
      }
    } catch (err) {
      const backendMsg = err.response?.data?.message || err.message || 'Failed to resend code.';
      toastError(backendMsg);
    } finally {
      setResending(false);
    }
  };

  const toggleMode = () => {
    const next = !demoActive;
    setDemoMode(next);
    setDemoActive(next);
    info(
      next
        ? 'Switched to Demo Storage Mode (Runs locally in your browser)'
        : 'Switched to Live API Mode (Connecting to port 5000)'
    );
  };

  return (
    <AuthShell
      icon={step === 'OTP_VERIFICATION' ? ShieldCheck : Sparkles}
      iconTone={step === 'OTP_VERIFICATION' ? 'success' : 'primary'}
      title={step === 'OTP_VERIFICATION' ? 'Two-Factor Approval' : 'Sign In to Workspace'}
      subtitle={
        step === 'OTP_VERIFICATION'
          ? 'Confirm your identity using the 6-digit approval code'
          : 'Enter your credentials to receive an approval code'
      }
      demoActive={demoActive}
      onToggleMode={toggleMode}
      errorBanner={errorBanner}
      showcaseTag="Secure Sign In"
      showcaseHeadline="Welcome Back to Your Team Portal"
      showcaseDesc="Sign in using your workspace email and 2FA verification, or toggle Demo Mode to explore locally."
    >
      {step === 'CREDENTIALS' && (
        <form onSubmit={handleAuthenticate} autoComplete="off" noValidate>
          <Input
            label="Work Email"
            name="email"
            type="email"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              if (errors.email) setErrors((prev) => ({ ...prev, email: null }));
            }}
            placeholder="you@company.com"
            autoComplete="off"
            icon={Mail}
            error={errors.email}
            required
          />

          <div style={{ position: 'relative' }}>
            <Input
              label="Password"
              name="password"
              type={showPassword ? 'text' : 'password'}
              value={password}
              onChange={(e) => {
                setPassword(e.target.value);
                if (errors.password) setErrors((prev) => ({ ...prev, password: null }));
              }}
              placeholder="Min 8 chars, letter, number, symbol"
              autoComplete="new-password"
              icon={Lock}
              error={errors.password}
              endAdornment={
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  style={{
                    background: 'none',
                    border: 'none',
                    color: 'var(--ws-text-muted)',
                    cursor: 'pointer',
                    padding: '4px',
                    display: 'flex',
                    alignItems: 'center',
                  }}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                >
                  {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              }
              required
            />

            <PasswordCriteriaBox password={password} />

            <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '-0.25rem', marginBottom: '1.25rem' }}>
              <Link
                to="/forgot-password"
                style={{
                  fontSize: '0.84rem',
                  color: 'var(--ws-accent)',
                  fontWeight: 700,
                  textDecoration: 'none',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.35rem',
                }}
              >
                <KeyRound size={13} aria-hidden="true" />
                <span>Forgot password?</span>
              </Link>
            </div>
          </div>

          <button type="submit" disabled={isLoading} className="btn-3d-primary" style={{ width: '100%' }}>
            <LogIn size={16} aria-hidden="true" />
            <span>{isLoading ? 'Signing In...' : 'Sign In to Workspace'}</span>
          </button>
        </form>
      )}

      {step === 'OTP_VERIFICATION' && (
        <form onSubmit={handleVerifyOtp} noValidate>
          <div
            style={{
              padding: '0.9rem 1rem',
              backgroundColor: 'var(--ws-bg-subtle)',
              border: '1px solid var(--ws-border)',
              borderRadius: '12px',
              marginBottom: '1.2rem',
              textAlign: 'center',
            }}
          >
            <div style={{ fontSize: '0.8rem', color: 'var(--ws-text-muted)' }}>
              {isDelivered
                ? 'A 6-digit approval code was dispatched to:'
                : 'Safe-mode approval code (no external email sent) for:'}
            </div>
            <div style={{ fontSize: '0.95rem', fontWeight: 700, color: 'var(--ws-text)', marginTop: '2px' }}>
              {otpEmail}
            </div>
          </div>

          {isDelivered ? (
            <div
              style={{
                padding: '0.85rem 1rem',
                backgroundColor: 'rgba(16, 185, 129, 0.12)',
                border: '1px solid rgba(16, 185, 129, 0.3)',
                borderRadius: '12px',
                color: '#10b981',
                fontSize: '0.84rem',
                marginBottom: '1.25rem',
                display: 'flex',
                alignItems: 'center',
                gap: '0.6rem',
              }}
            >
              <CheckCircle2 size={20} style={{ flexShrink: 0 }} aria-hidden="true" />
              <div>
                <strong>Email sent!</strong> Check your inbox or spam folder for your 6-digit approval code.
              </div>
            </div>
          ) : (
            <div
              style={{
                padding: '0.85rem 1rem',
                backgroundColor: 'var(--ws-badge-bg)',
                border: '1px solid var(--ws-border-strong)',
                borderRadius: '12px',
                color: 'var(--ws-text)',
                fontSize: '0.84rem',
                marginBottom: '1.25rem',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: '0.75rem',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                <KeyRound size={18} color="var(--ws-accent)" style={{ flexShrink: 0 }} aria-hidden="true" />
                <div>
                  <strong>Demo / Safe Mode OTP:</strong>{' '}
                  <span style={{ fontFamily: 'monospace', fontWeight: 800, letterSpacing: '2px' }}>
                    {devOtp || 'Check server logs'}
                  </span>
                </div>
              </div>
              {devOtp && (
                <button
                  type="button"
                  onClick={() => {
                    setOtp(devOtp);
                    if (errors.otp) setErrors({});
                  }}
                  className="btn-3d-primary"
                  style={{ padding: '4px 10px', fontSize: '0.75rem', borderRadius: '8px', boxShadow: 'none' }}
                >
                  Auto Fill
                </button>
              )}
            </div>
          )}

          <div style={{ marginBottom: '1.25rem' }}>
            <label
              htmlFor="login-otp-input"
              style={{
                display: 'block',
                fontSize: '0.85rem',
                fontWeight: 700,
                color: 'var(--ws-text-secondary)',
                marginBottom: '0.45rem',
                textAlign: 'center',
              }}
            >
              6-Digit Verification Code
            </label>
            <input
              id="login-otp-input"
              type="text"
              maxLength={6}
              value={otp}
              autoFocus
              onChange={(e) => {
                const val = e.target.value.replace(/\D/g, '');
                setOtp(val);
                if (errors.otp) setErrors({});
              }}
              placeholder="••••••"
              className="ws-input"
              style={{
                textAlign: 'center',
                fontSize: '1.75rem',
                fontWeight: 800,
                letterSpacing: '12px',
                fontFamily: 'monospace',
                borderWidth: '2px',
                borderColor: errors.otp ? '#ef4444' : undefined,
              }}
            />
            {errors.otp && (
              <p style={{ color: '#ef4444', fontSize: '0.78rem', marginTop: '0.35rem', textAlign: 'center' }}>
                {errors.otp}
              </p>
            )}
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className="btn-3d-primary"
            style={{
              width: '100%',
              background: 'linear-gradient(135deg, #10b981, #059669)',
              boxShadow: '0 5px 0 #047857, 0 12px 24px -6px rgba(16, 185, 129, 0.45)',
            }}
          >
            <KeyRound size={16} aria-hidden="true" />
            <span>{isLoading ? 'Verifying...' : 'Verify & Access Dashboard'}</span>
          </button>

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
              onClick={() => {
                setStep('CREDENTIALS');
                setErrors({});
                setErrorBanner('');
              }}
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
              <ArrowLeft size={14} aria-hidden="true" /> Back to Sign In
            </button>

            <button
              type="button"
              disabled={countdown > 0 || resending}
              onClick={handleResendOtp}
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
              <RefreshCw size={13} className={resending ? 'animate-spin' : ''} aria-hidden="true" />
              {countdown > 0 ? `Resend code (${countdown}s)` : 'Resend code'}
            </button>
          </div>
        </form>
      )}

      {step === 'CREDENTIALS' && (
        <div style={{ textAlign: 'center', marginTop: '1.5rem', fontSize: '0.86rem', color: 'var(--ws-text-muted)' }}>
          Don&apos;t have an account?{' '}
          <Link to="/signup" style={{ fontWeight: 700, color: 'var(--ws-accent)', textDecoration: 'underline' }}>
            Create an account
          </Link>
        </div>
      )}
    </AuthShell>
  );
}
