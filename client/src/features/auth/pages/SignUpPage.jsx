import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { authApi } from '../services/authApi.js';
import authStorage from '../../../services/authStorage.js';
import Input from '../../../components/common/Input.jsx';
import Select from '../../../components/common/Select.jsx';
import { useToast } from '../../../hooks/useToast.js';
import AuthShell from '../components/AuthShell.jsx';
import PasswordCriteriaBox from '../components/PasswordCriteriaBox.jsx';
import BotProtectionField from '../../../components/common/BotProtectionField.jsx';
import {
  User,
  Mail,
  Lock,
  Phone,
  UserPlus,
  Eye,
  EyeOff,
  Sparkles,
  ArrowLeft,
  KeyRound,
  RefreshCw,
  CheckCircle2,
} from 'lucide-react';
import { isDemoMode, setDemoMode } from '../../../services/apiClient.js';

export default function SignUpPage() {
  const [step, setStep] = useState('FORM');
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: '',
    role: 'HR',
    ageConsent: false,
    termsConsent: false,
    website: '',
  });
  const [captchaToken, setCaptchaToken] = useState('');
  const [otp, setOtp] = useState('');
  const [otpEmail, setOtpEmail] = useState('');
  const [devOtp, setDevOtp] = useState('');
  const [isDelivered, setIsDelivered] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [errors, setErrors] = useState({});
  const [errorBanner, setErrorBanner] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [resending, setResending] = useState(false);
  const [countdown, setCountdown] = useState(60);
  const [demoActive, setDemoActive] = useState(isDemoMode());

  const navigate = useNavigate();
  const { success, error: toastError, info } = useToast();

  const pass = formData.password || '';
  const hasMinLength = pass.length >= 8;
  const hasAlphabet = /[a-zA-Z]/.test(pass);
  const hasNumber = /[0-9]/.test(pass);
  const hasSpecial = /[^a-zA-Z0-9]/.test(pass);

  useEffect(() => {
    let timer;
    if (step === 'OTP' && countdown > 0) {
      timer = setInterval(() => {
        setCountdown((prev) => (prev > 0 ? prev - 1 : 0));
      }, 1000);
    }
    return () => clearInterval(timer);
  }, [step, countdown]);

  const validate = () => {
    const errs = {};
    if (!formData.name.trim() || formData.name.trim().length < 2) {
      errs.name = 'Full name must be at least 2 characters';
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email.trim() || !emailRegex.test(formData.email.trim())) {
      errs.email = 'Please enter a valid work email address';
    }

    if (!formData.password) {
      errs.password = 'Please enter a password';
    } else if (!hasMinLength) {
      errs.password = 'Password must be at least 8 characters';
    } else if (!hasAlphabet) {
      errs.password = 'Password must contain at least one alphabet letter';
    } else if (!hasNumber) {
      errs.password = 'Password must contain at least one number';
    } else if (!hasSpecial) {
      errs.password = 'Password must contain at least one special character (e.g. @, #, $, %)';
    }

    if (formData.password !== formData.confirmPassword) {
      errs.confirmPassword = 'Passwords do not match';
    }
    if (!formData.ageConsent) {
      errs.ageConsent = 'You must confirm you meet the minimum age requirement (16+)';
    }
    if (!formData.termsConsent) {
      errs.termsConsent = 'Please accept the Terms of Service and Privacy Policy';
    }
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({ ...prev, [name]: type === 'checkbox' ? checked : value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: null }));
    }
    if (errorBanner) setErrorBanner('');
  };

  const handleQuickFill = () => {
    const randomId = Math.floor(100 + Math.random() * 900);
    setFormData({
      name: `Alex Rivera ${randomId}`,
      email: `alex.rivera${randomId}@company.com`,
      phone: '+1 (555) 234-5678',
      password: 'Password@123',
      confirmPassword: 'Password@123',
      role: 'Viewer',
      ageConsent: true,
      termsConsent: true,
    });
    setErrors({});
    setErrorBanner('');
    info('Sample registration fields populated!');
  };

  const handleRequestSignUpOtp = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    setErrorBanner('');
    setIsLoading(true);

    try {
      const sanitizedRole = ['HR', 'Viewer'].includes(formData.role) ? formData.role : 'Viewer';

      const res = await authApi.requestSignupOtp({
        name: formData.name.trim(),
        email: formData.email.trim().toLowerCase(),
        phone: formData.phone.trim(),
        password: formData.password,
        role: sanitizedRole,
        website: formData.website,
        captchaToken,
      });

      if (res && res.requiresOtp) {
        setOtpEmail(res.email || formData.email.trim().toLowerCase());
        setDevOtp(res.devOtp || '');
        setIsDelivered(!!res.delivered);
        setStep('OTP');
        setOtp('');
        setCountdown(60);
        if (res.delivered) {
          success(`Verification code dispatched to ${res.email || formData.email}`);
        } else {
          info('Demo / safe-mode verification code generated on screen.');
        }
      } else if (res && res.token) {
        authStorage.setToken(res.token);
        authStorage.setUser(res.user);
        success('Account created successfully! Welcome to EmployeeHub.');
        navigate('/dashboard');
      }
    } catch (err) {
      const msg = err.response?.data?.message || err.message || 'Registration failed';
      setErrorBanner(msg);
      toastError(msg);

      if (err.response?.data?.errors) {
        const fieldErrors = {};
        err.response.data.errors.forEach((item) => {
          fieldErrors[item.field] = item.message;
        });
        setErrors(fieldErrors);
      }
    } finally {
      setIsLoading(false);
    }
  };

  const handleVerifySignupOtp = async (e) => {
    if (e) e.preventDefault();
    if (isLoading) return;

    const trimmedOtp = otp.trim();
    if (!trimmedOtp || trimmedOtp.length !== 6) {
      setErrors({ otp: 'Please enter the 6-digit verification code' });
      return;
    }

    const emailToVerify = (otpEmail || formData.email).trim().toLowerCase();
    if (!emailToVerify) {
      setErrors({ otp: 'Session expired. Please restart registration.' });
      return;
    }

    setErrorBanner('');
    setIsLoading(true);

    try {
      const data = await authApi.verifySignupOtp(emailToVerify, trimmedOtp);
      if (data && data.token) {
        authStorage.setToken(data.token);
        authStorage.setUser(data.user);
        success('Email verified & account activated! Welcome to EmployeeHub.');
        navigate('/dashboard');
      } else {
        success('Account verified! Please sign in.');
        navigate('/signin');
      }
    } catch (err) {
      const msg = err.response?.data?.message || err.message || 'Invalid or expired OTP code.';
      setErrorBanner(msg);
      toastError(msg);
    } finally {
      setIsLoading(false);
    }
  };

  const handleResend = async () => {
    if (countdown > 0 || resending || isLoading) return;
    setResending(true);
    setErrorBanner('');
    try {
      const emailToResend = (otpEmail || formData.email).trim().toLowerCase();
      const res = await authApi.resendOtp(emailToResend, 'signup');
      setDevOtp(res.devOtp || '');
      setIsDelivered(!!res.delivered);
      setCountdown(60);
      if (res.delivered) {
        success('A new confirmation code has been dispatched to your Gmail!');
      } else {
        info('New demo verification code generated on screen!');
      }
    } catch (err) {
      const msg = err.response?.data?.message || err.message || 'Failed to resend code.';
      setErrorBanner(msg);
      toastError(msg);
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

  const roleOptions = [
    { value: 'Viewer', label: 'Employee (Read-Only Directory)' },
    { value: 'HR', label: 'HR Manager (Employee & Dept Management)' },
  ];

  return (
    <AuthShell
      icon={step === 'OTP' ? KeyRound : UserPlus}
      iconTone={step === 'OTP' ? 'success' : 'primary'}
      title={step === 'OTP' ? 'Verify Your Email' : 'Create Work Account'}
      subtitle={
        step === 'OTP'
          ? 'Enter the 6-digit verification code to activate your account'
          : 'Start managing employees and departments with zero hidden fees'
      }
      demoActive={demoActive}
      onToggleMode={toggleMode}
      errorBanner={errorBanner}
      errorSubContent={
        errorBanner && errorBanner.toLowerCase().includes('already') ? (
          <div style={{ fontSize: '0.78rem', marginTop: '0.25rem' }}>
            This email is already registered.{' '}
            <Link to="/signin" style={{ color: 'var(--ws-accent)', fontWeight: 700, textDecoration: 'underline' }}>
              Sign in here &rarr;
            </Link>
          </div>
        ) : null
      }
      showcaseTag="Create Account"
      showcaseHeadline="Launch Your Team Directory in Seconds"
      showcaseDesc="Privacy-first registration with data minimization, age verification, and two-factor email OTP."
    >
      {step === 'OTP' && devOtp && (
        <div
          style={{
            padding: '0.75rem 0.9rem',
            backgroundColor: 'rgba(16, 185, 129, 0.12)',
            border: '1px solid rgba(16, 185, 129, 0.3)',
            borderRadius: '12px',
            color: '#10b981',
            fontSize: '0.82rem',
            marginBottom: '1.25rem',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '0.5rem',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
            <CheckCircle2 size={16} aria-hidden="true" />
            <span>
              Demo / Safe Mode OTP: <strong style={{ letterSpacing: '1px' }}>{devOtp}</strong>
            </span>
          </div>
          <button
            type="button"
            onClick={() => {
              setOtp(devOtp);
              if (errors.otp) setErrors({});
            }}
            className="btn-3d-primary"
            style={{ padding: '3px 9px', fontSize: '0.74rem', borderRadius: '6px', boxShadow: 'none' }}
          >
            Auto Fill
          </button>
        </div>
      )}

      {step === 'FORM' ? (
        <>
          <div style={{ textAlign: 'right', marginBottom: '0.75rem' }}>
            <button
              type="button"
              onClick={handleQuickFill}
              style={{
                background: 'none',
                border: 'none',
                color: 'var(--ws-accent)',
                fontSize: '0.82rem',
                fontWeight: 700,
                cursor: 'pointer',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.35rem',
              }}
              title="Autofill valid registration fields for testing"
            >
              <Sparkles size={14} aria-hidden="true" />
              <span>Quick Fill Demo Data</span>
            </button>
          </div>

          <form onSubmit={handleRequestSignUpOtp} noValidate>
            <Input
              label="Full Name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="e.g. Alex Rivera"
              icon={User}
              error={errors.name}
              required
            />

            <Input
              label="Work Email"
              name="email"
              type="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="e.g. alex@company.com"
              icon={Mail}
              error={errors.email}
              required
            />

            <Input
              label="Phone Number (Optional)"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              placeholder="+1 (555) 000-0000"
              icon={Phone}
            />

            <Select
              label="Requested Role"
              name="role"
              value={formData.role}
              onChange={handleChange}
              options={roleOptions}
              placeholder="Select access role"
            />

            <div style={{ position: 'relative' }}>
              <Input
                label="Password"
                name="password"
                type={showPassword ? 'text' : 'password'}
                value={formData.password}
                onChange={handleChange}
                placeholder="Min 8 chars, letter, number, symbol"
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

              <PasswordCriteriaBox password={pass} title="Password must satisfy:" />
            </div>

            <Input
              label="Confirm Password"
              name="confirmPassword"
              type={showConfirmPassword ? 'text' : 'password'}
              value={formData.confirmPassword}
              onChange={handleChange}
              placeholder="Re-enter password"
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

            {/* Age & Policy Consents */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem', marginTop: '0.35rem', marginBottom: '1rem' }}>
              <div>
                <label style={{ display: 'flex', alignItems: 'flex-start', gap: '0.5rem', fontSize: '0.8rem', color: 'var(--ws-text-secondary)', cursor: 'pointer' }}>
                  <input
                    type="checkbox"
                    name="ageConsent"
                    checked={formData.ageConsent}
                    onChange={handleChange}
                    style={{ marginTop: '2px', flexShrink: 0 }}
                  />
                  <span>
                    I confirm that I am at least <strong>16 years old</strong> (or the minimum legal age in my
                    jurisdiction) and authorized to create an account.
                  </span>
                </label>
                {errors.ageConsent && (
                  <span style={{ color: '#ef4444', fontSize: '0.75rem', marginTop: '0.2rem', display: 'block' }}>
                    {errors.ageConsent}
                  </span>
                )}
              </div>

              <div>
                <label style={{ display: 'flex', alignItems: 'flex-start', gap: '0.5rem', fontSize: '0.8rem', color: 'var(--ws-text-secondary)', cursor: 'pointer' }}>
                  <input
                    type="checkbox"
                    name="termsConsent"
                    checked={formData.termsConsent}
                    onChange={handleChange}
                    style={{ marginTop: '2px', flexShrink: 0 }}
                  />
                  <span>
                    I agree to the{' '}
                    <Link to="/terms-of-service" style={{ color: 'var(--ws-accent)', fontWeight: 700, textDecoration: 'underline' }}>
                      Terms of Service
                    </Link>{' '}
                    and{' '}
                    <Link to="/privacy-policy" style={{ color: 'var(--ws-accent)', fontWeight: 700, textDecoration: 'underline' }}>
                      Privacy Policy
                    </Link>
                    .
                  </span>
                </label>
                {errors.termsConsent && (
                  <span style={{ color: '#ef4444', fontSize: '0.75rem', marginTop: '0.2rem', display: 'block' }}>
                    {errors.termsConsent}
                  </span>
                )}
              </div>
            </div>

            <BotProtectionField
              honeypotValue={formData.website}
              onHoneypotChange={handleChange}
              onCaptchaToken={setCaptchaToken}
            />

            <button
              type="submit"
              disabled={isLoading}
              className="btn-3d-primary"
              id="btn-sign-up-submit"
              style={{ width: '100%' }}
            >
              <UserPlus size={16} aria-hidden="true" />
              <span>{isLoading ? 'Sending Code...' : 'Continue with Gmail OTP'}</span>
            </button>

            <div style={{ textAlign: 'center', marginTop: '1.35rem', fontSize: '0.86rem', color: 'var(--ws-text-muted)' }}>
              Already have an account?{' '}
              <Link to="/signin" style={{ fontWeight: 700, color: 'var(--ws-accent)', textDecoration: 'underline' }}>
                Sign in
              </Link>
            </div>
          </form>
        </>
      ) : (
        <form onSubmit={handleVerifySignupOtp} noValidate>
          <div
            style={{
              padding: '0.9rem 1rem',
              backgroundColor: 'var(--ws-bg-subtle)',
              border: '1px solid var(--ws-border)',
              borderRadius: '12px',
              marginBottom: '1.25rem',
              textAlign: 'center',
            }}
          >
            <div style={{ fontSize: '0.8rem', color: 'var(--ws-text-muted)' }}>
              {isDelivered
                ? 'A one-time approval code was sent to:'
                : 'Safe-mode verification (external email skipped) for:'}
            </div>
            <div style={{ fontSize: '0.95rem', fontWeight: 700, color: 'var(--ws-text)', marginTop: '2px' }}>
              {otpEmail}
            </div>
          </div>

          <div style={{ marginBottom: '1.25rem' }}>
            <label
              htmlFor="signup-otp-input"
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
              id="signup-otp-input"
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
            <CheckCircle2 size={16} aria-hidden="true" />
            <span>{isLoading ? 'Verifying...' : 'Verify & Complete Registration'}</span>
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
                setStep('FORM');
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
              <ArrowLeft size={14} aria-hidden="true" /> Edit Details
            </button>

            <button
              type="button"
              disabled={countdown > 0 || resending}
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
              <RefreshCw size={13} className={resending ? 'animate-spin' : ''} aria-hidden="true" />
              {countdown > 0 ? `Resend code (${countdown}s)` : 'Resend code'}
            </button>
          </div>
        </form>
      )}
    </AuthShell>
  );
}
