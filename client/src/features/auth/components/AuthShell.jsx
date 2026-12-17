import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ShieldCheck, Sparkles, Layers, Database, Globe, ShieldAlert } from 'lucide-react';
import ThemeToggle from '../../../components/common/ThemeToggle.jsx';
import { SpatialBackdrop, Tilt3DCard, MotionReveal } from '../../../components/common/Motion3D.jsx';

/**
 * Shared Gen-Z 3D & Motion UI shell for all public authentication pages.
 * Supports Light & Dark themes, keyboard navigation, and optional Demo/Live API toggle.
 */
export default function AuthShell({
  icon: Icon = Sparkles,
  iconTone = 'primary', // 'primary' | 'success'
  title,
  subtitle,
  backTo = '/',
  backLabel = 'Back to Home',
  demoActive,
  onToggleMode,
  errorBanner,
  errorSubContent,
  showcaseTag = 'EmployeeHub Workspace',
  showcaseHeadline = 'Fast, Secure Team Operations',
  showcaseDesc = 'Manage employee directories, departments, role permissions, and real-time audits with 2FA protection.',
  children,
}) {
  const badgeBg =
    iconTone === 'success'
      ? 'linear-gradient(135deg, #10b981, #059669)'
      : 'linear-gradient(135deg, #6366f1, #4f46e5)';

  return (
    <div className="auth-shell">
      <SpatialBackdrop />
      <a href="#auth-main-card" className="skip-link">
        Skip to authentication form
      </a>

      {/* Top Navigation & Controls */}
      <div className="auth-shell-topbar">
        <Link
          to={backTo}
          className="btn-3d-secondary"
          style={{ padding: '0.45rem 0.95rem', fontSize: '0.84rem', borderRadius: '11px' }}
        >
          <ArrowLeft size={15} aria-hidden="true" />
          <span>{backLabel}</span>
        </Link>

        <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', flexWrap: 'wrap' }}>
          {typeof onToggleMode === 'function' && (
            <button
              type="button"
              onClick={onToggleMode}
              className="btn-3d-secondary"
              style={{ padding: '0.45rem 0.9rem', fontSize: '0.8rem', borderRadius: '9999px' }}
              title="Switch between browser Demo Storage and Live Backend API"
            >
              {demoActive ? (
                <>
                  <Database size={14} color="#f59e0b" aria-hidden="true" />
                  <span>Demo Mode</span>
                </>
              ) : (
                <>
                  <Globe size={14} color="#10b981" aria-hidden="true" />
                  <span>Live API</span>
                </>
              )}
            </button>
          )}
          <ThemeToggle />
        </div>
      </div>

      {/* 3D Split Grid */}
      <div className="auth-shell-grid">
        {/* Left 3D Showcase Panel (Desktop) */}
        <MotionReveal variant="left" className="auth-showcase-panel">
          <div>
            <div className="landing-badge" style={{ marginBottom: '1.1rem' }}>
              <Sparkles size={14} aria-hidden="true" />
              <span>{showcaseTag}</span>
            </div>
            <h1
              style={{
                fontSize: 'clamp(2rem, 3.2vw, 2.85rem)',
                fontWeight: 800,
                lineHeight: 1.15,
                letterSpacing: '-0.03em',
                color: 'var(--ws-text)',
                marginBottom: '0.9rem',
              }}
            >
              {showcaseHeadline}
            </h1>
            <p style={{ color: 'var(--ws-text-muted)', fontSize: '1rem', lineHeight: 1.65, maxWidth: '460px' }}>
              {showcaseDesc}
            </p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', maxWidth: '460px' }}>
            <Tilt3DCard className="feature-card" style={{ padding: '1.25rem', borderRadius: '18px' }} maxTilt={8}>
              <div
                className="feature-icon-wrapper"
                style={{ width: '40px', height: '40px', background: 'rgba(16, 185, 129, 0.16)', color: '#10b981', marginBottom: '0.75rem' }}
              >
                <ShieldCheck size={20} aria-hidden="true" />
              </div>
              <div style={{ fontWeight: 800, fontSize: '0.95rem', color: 'var(--ws-text)', marginBottom: '0.25rem' }}>
                Gmail 2FA OTP
              </div>
              <div style={{ fontSize: '0.8rem', color: 'var(--ws-text-muted)', lineHeight: 1.45 }}>
                One-time verification codes keep workspace access protected.
              </div>
            </Tilt3DCard>

            <Tilt3DCard className="feature-card" style={{ padding: '1.25rem', borderRadius: '18px' }} maxTilt={8}>
              <div
                className="feature-icon-wrapper"
                style={{ width: '40px', height: '40px', background: 'rgba(99, 102, 241, 0.16)', color: 'var(--ws-accent)', marginBottom: '0.75rem' }}
              >
                <Layers size={20} aria-hidden="true" />
              </div>
              <div style={{ fontWeight: 800, fontSize: '0.95rem', color: 'var(--ws-text)', marginBottom: '0.25rem' }}>
                Instant Demo Mode
              </div>
              <div style={{ fontSize: '0.8rem', color: 'var(--ws-text-muted)', lineHeight: 1.45 }}>
                Explore locally in-browser or connect directly to Express + MongoDB.
              </div>
            </Tilt3DCard>
          </div>
        </MotionReveal>

        {/* Right 3D Auth Card */}
        <MotionReveal variant="pop" delay={80}>
          <main id="auth-main-card" tabIndex={-1} className="auth-card-3d">
            <div style={{ textAlign: 'center', marginBottom: '1.5rem' }}>
              <div
                style={{
                  width: '54px',
                  height: '54px',
                  borderRadius: '16px',
                  background: badgeBg,
                  color: '#ffffff',
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  boxShadow: '0 10px 22px -6px rgba(79, 70, 229, 0.45)',
                  marginBottom: '0.85rem',
                }}
              >
                <Icon size={26} aria-hidden="true" />
              </div>
              <h2 style={{ fontSize: '1.6rem', fontWeight: 800, color: 'var(--ws-text)', letterSpacing: '-0.025em' }}>
                {title}
              </h2>
              {subtitle && (
                <p style={{ fontSize: '0.88rem', color: 'var(--ws-text-muted)', marginTop: '0.3rem', lineHeight: 1.5 }}>
                  {subtitle}
                </p>
              )}
            </div>

            {errorBanner && (
              <div
                role="alert"
                style={{
                  padding: '0.78rem 1rem',
                  backgroundColor: 'rgba(239, 68, 68, 0.12)',
                  border: '1px solid rgba(239, 68, 68, 0.35)',
                  borderRadius: '12px',
                  color: '#ef4444',
                  fontSize: '0.85rem',
                  marginBottom: '1.25rem',
                  display: 'flex',
                  alignItems: 'flex-start',
                  gap: '0.6rem',
                }}
              >
                <ShieldAlert size={18} style={{ flexShrink: 0, marginTop: '0.1rem' }} aria-hidden="true" />
                <div>
                  <div style={{ fontWeight: 700 }}>{errorBanner}</div>
                  {errorSubContent}
                </div>
              </div>
            )}

            {children}
          </main>

          <div
            style={{
              textAlign: 'center',
              marginTop: '1.25rem',
              color: 'var(--ws-text-muted)',
              fontSize: '0.8rem',
              display: 'flex',
              justifyContent: 'center',
              gap: '1rem',
              flexWrap: 'wrap',
            }}
          >
            <span>&copy; {new Date().getFullYear()} EmployeeHub Technologies</span>
            <Link to="/privacy-policy" style={{ color: 'var(--ws-accent)', textDecoration: 'underline' }}>
              Privacy Policy
            </Link>
            <Link to="/terms-of-service" style={{ color: 'var(--ws-accent)', textDecoration: 'underline' }}>
              Terms
            </Link>
          </div>
        </MotionReveal>
      </div>
    </div>
  );
}
