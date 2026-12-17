import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { MotionReveal } from '../../../components/common/Motion3D.jsx';

/**
 * Shared layout wrapper for public legal, policy, and compliance pages.
 * Automatically adapts to Light & Dark theme variables.
 */
export default function LegalPageLayout({ badge, title, subtitle, lastUpdated = 'December 17, 2026', children }) {
  return (
    <div className="landing-page" style={{ paddingTop: '3.25rem', paddingBottom: '5rem' }}>
      <div className="landing-container" style={{ maxWidth: '880px' }}>
        <div style={{ marginBottom: '1.5rem' }}>
          <Link
            to="/"
            className="btn-3d-secondary"
            style={{ padding: '0.45rem 0.9rem', fontSize: '0.84rem', borderRadius: '10px' }}
          >
            <ArrowLeft size={15} aria-hidden="true" />
            <span>Back to Home</span>
          </Link>
        </div>

        <MotionReveal variant="pop">
          <header style={{ marginBottom: '2.25rem' }}>
            {badge && <div className="landing-section-badge">{badge}</div>}
            <h1
              style={{
                fontSize: 'clamp(1.85rem, 3.5vw, 2.75rem)',
                fontWeight: 800,
                color: 'var(--ws-text)',
                lineHeight: 1.18,
                marginBottom: '0.7rem',
              }}
            >
              {title}
            </h1>
            {subtitle && (
              <p style={{ color: 'var(--ws-text-secondary)', fontSize: '1.02rem', lineHeight: 1.65, marginBottom: '0.6rem' }}>
                {subtitle}
              </p>
            )}
            <p style={{ color: 'var(--ws-text-muted)', fontSize: '0.825rem', fontWeight: 600 }}>
              Last updated: {lastUpdated}
            </p>
          </header>

          <article
            style={{
              background: 'var(--ws-surface)',
              border: '1px solid var(--ws-border)',
              borderRadius: '24px',
              padding: 'clamp(1.5rem, 4vw, 2.75rem)',
              color: 'var(--ws-text-secondary)',
              lineHeight: 1.75,
              fontSize: '0.965rem',
              display: 'flex',
              flexDirection: 'column',
              gap: '1.75rem',
              boxShadow: 'var(--ws-shadow-3d)',
              backdropFilter: 'blur(18px)',
            }}
          >
            {children}
          </article>
        </MotionReveal>
      </div>
    </div>
  );
}
