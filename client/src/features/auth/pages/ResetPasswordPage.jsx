import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { authApi } from '../services/authApi.js';
import Input from '../../../components/common/Input.jsx';
import { useToast } from '../../../hooks/useToast.js';
import AuthShell from '../components/AuthShell.jsx';
import PasswordCriteriaBox from '../components/PasswordCriteriaBox.jsx';
import {
  Lock,
  Check,
  X,
  ArrowLeft,
  Eye,
  EyeOff,
  ShieldCheck,
  CheckCircle2,
  LogIn,
} from 'lucide-react';
import { isDemoMode, setDemoMode } from '../../../services/apiClient.js';

export default function ResetPasswordPage() {
  const { token } = useParams();
  const navigate = useNavigate();

  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [errorBanner, setErrorBanner] = useState('');
  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [redirectCountdown, setRedirectCountdown] = useState(5);
  const [demoActive, setDemoActive] = useState(isDemoMode());

  const { success, error: toastError, info } = useToast();

  const hasMinLength = password.length >= 8;
  const hasAlphabet = /[a-zA-Z]/.test(password);
  const hasNumber = /[0-9]/.test(password);
  const hasSpecial = /[^a-zA-Z0-9]/.test(password);
  const isCriteriaMet = hasMinLength && hasAlphabet && hasNumber && hasSpecial;
  const passwordsMatch = password.length > 0 && confirmPassword.length > 0 && password === confirmPassword;

  useEffect(() => {
    let timer;
    if (isSuccess && redirectCountdown > 0) {
      timer = setInterval(() => {
        setRedirectCountdown((prev) => prev - 1);
      }, 1000);
    } else if (isSuccess && redirectCountdown === 0) {
      navigate('/signin');
    }
    return () => clearInterval(timer);
  }, [isSuccess, redirectCountdown, navigate]);

  const validate = () => {
    const errs = {};

    if (!password) {
      errs.password = 'Please enter your new password';
    } else if (!hasMinLength) {
      errs.password = 'Password must be at least 8 characters';
    } else if (!hasAlphabet) {
      errs.password = 'Password must contain at least one alphabet letter';
    } else if (!hasNumber) {
      errs.password = 'Password must contain at least one number';
    } else if (!hasSpecial) {
      errs.password = 'Password must contain at least one special character';
    }

    if (!confirmPassword) {
      errs.confirmPassword = 'Please confirm your new password';
    } else if (password !== confirmPassword) {
      errs.confirmPassword = 'Passwords do not match';
    }

    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleReset = async (e) => {
    if (e) e.preventDefault();
    if (!token) {
      setErrorBanner('Reset token is missing from the URL. Please request a new link.');
      return;
    }

    if (!validate()) return;

    setErrorBanner('');
    setIsLoading(true);

    try {
      const res = await authApi.resetPassword(token, password);
      setIsSuccess(true);
      success(res.message || 'Password updated successfully! You can now sign in.');
    } catch (err) {
      const msg =
        err.response?.data?.message || err.message || 'Failed to reset password. The link may have expired.';
      setErrorBanner(msg);
      toastError(msg);
    } finally {
      setIsLoading(false);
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
      icon={isSuccess ? CheckCircle2 : ShieldCheck}
      iconTone={isSuccess ? 'success' : 'primary'}
      title={isSuccess ? 'Password Reset Complete!' : 'Set New Password'}
      subtitle={
        isSuccess
          ? 'Your password has been securely updated. You can now log into your workspace.'
          : 'Create a new secure password for your workspace account'
      }
      backTo="/signin"
      backLabel="Back to Sign In"
      demoActive={demoActive}
      onToggleMode={toggleMode}
      errorBanner={errorBanner}
      errorSubContent={
        errorBanner && errorBanner.toLowerCase().includes('expired') ? (
          <div style={{ marginTop: '0.35rem' }}>
            <Link to="/forgot-password" style={{ color: 'var(--ws-accent)', fontWeight: 700, textDecoration: 'underline' }}>
              Request a new reset link &rarr;
            </Link>
          </div>
        ) : null
      }
      showcaseTag="Password Update"
      showcaseHeadline="Choose a Strong New Password"
      showcaseDesc="Passwords require at least 8 characters, including letters, numbers, and symbols."
    >
      {isSuccess ? (
        <div style={{ textAlign: 'center', padding: '0.5rem 0' }}>
          <div
            style={{
              backgroundColor: 'rgba(16, 185, 129, 0.12)',
              border: '1px solid rgba(16, 185, 129, 0.3)',
              borderRadius: '14px',
              padding: '1.25rem',
              marginBottom: '1.5rem',
              color: '#10b981',
            }}
          >
            <div style={{ fontWeight: 800, fontSize: '0.98rem', marginBottom: '0.35rem' }}>Ready to Sign In!</div>
            <div style={{ fontSize: '0.86rem', color: 'var(--ws-text-secondary)' }}>
              Redirecting to sign in page in <strong>{redirectCountdown}</strong> seconds...
            </div>
          </div>

          <button type="button" onClick={() => navigate('/signin')} className="btn-3d-primary" style={{ width: '100%' }}>
            <LogIn size={16} aria-hidden="true" />
            <span>Go to Sign In Now</span>
          </button>
        </div>
      ) : (
        <form onSubmit={handleReset} noValidate>
          <Input
            label="New Password"
            name="password"
            type={showPassword ? 'text' : 'password'}
            value={password}
            onChange={(e) => {
              setPassword(e.target.value);
              if (errors.password) setErrors((prev) => ({ ...prev, password: null }));
            }}
            placeholder="Min 8 characters, letter, number, symbol"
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

          <Input
            label="Confirm New Password"
            name="confirmPassword"
            type={showConfirmPassword ? 'text' : 'password'}
            value={confirmPassword}
            onChange={(e) => {
              setConfirmPassword(e.target.value);
              if (errors.confirmPassword) setErrors((prev) => ({ ...prev, confirmPassword: null }));
            }}
            placeholder="Re-enter your new password"
            icon={Lock}
            error={errors.confirmPassword}
            endAdornment={
              <button
                type="button"
                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                style={{
                  background: 'none',
                  border: 'none',
                  color: 'var(--ws-text-muted)',
                  cursor: 'pointer',
                  padding: '4px',
                  display: 'flex',
                  alignItems: 'center',
                }}
                aria-label={showConfirmPassword ? 'Hide password' : 'Show password'}
              >
                {showConfirmPassword ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            }
            required
          />

          {confirmPassword.length > 0 && (
            <div
              style={{
                fontSize: '0.78rem',
                marginTop: '-0.35rem',
                marginBottom: '1.25rem',
                display: 'flex',
                alignItems: 'center',
                gap: '0.35rem',
                color: passwordsMatch ? '#10b981' : '#ef4444',
                fontWeight: 700,
              }}
            >
              {passwordsMatch ? (
                <>
                  <Check size={14} color="#10b981" aria-hidden="true" />
                  <span>Passwords match perfectly</span>
                </>
              ) : (
                <>
                  <X size={14} color="#ef4444" aria-hidden="true" />
                  <span>Passwords do not match yet</span>
                </>
              )}
            </div>
          )}

          <button
            type="submit"
            disabled={!isCriteriaMet || !passwordsMatch || isLoading}
            className="btn-3d-primary"
            style={{ width: '100%', opacity: !isCriteriaMet || !passwordsMatch ? 0.6 : 1 }}
          >
            <Check size={16} aria-hidden="true" />
            <span>{isLoading ? 'Updating...' : 'Reset Password & Continue'}</span>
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
              <ArrowLeft size={15} aria-hidden="true" /> Back to Sign In
            </Link>
          </div>
        </form>
      )}
    </AuthShell>
  );
}
