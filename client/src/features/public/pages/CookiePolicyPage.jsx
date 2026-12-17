import React from 'react';
import { Link } from 'react-router-dom';
import LegalPageLayout from '../components/LegalPageLayout.jsx';

const sectionHeadingStyle = {
  fontSize: '1.2rem',
  fontWeight: 700,
  color: 'var(--ws-text)',
  marginBottom: '0.5rem',
};

export default function CookiePolicyPage() {
  return (
    <LegalPageLayout
      badge="Cookie Transparency"
      title="Cookie Policy"
      subtitle="Clear details on how EmployeeHub uses essential cookies and local browser storage."
    >
      <section>
        <h2 style={sectionHeadingStyle}>1. What Cookies &amp; Storage We Use</h2>
        <p style={{ color: 'var(--ws-text-secondary)' }}>
          EmployeeHub uses only essential cookies and browser storage required for authentication, security, and
          user-selected preferences. We do <strong>not</strong> use third-party advertising cookies or cross-site
          tracking.
        </p>
      </section>

      <section>
        <h2 style={sectionHeadingStyle}>2. Categories of Storage</h2>
        <ul style={{ paddingLeft: '1.35rem', display: 'flex', flexDirection: 'column', gap: '0.55rem', color: 'var(--ws-text-secondary)' }}>
          <li>
            <strong>Strictly Necessary (Always Active):</strong> HTTP-only authentication cookie (<code>token</code>)
            used to keep your signed-in session secure, plus <code>employeehub_cookie_consent</code> to remember your
            cookie preference.
          </li>
          <li>
            <strong>Functional Preferences (Optional):</strong> Local storage entries for theme selection, demo mode
            toggle, and compact table density.
          </li>
        </ul>
      </section>

      <section>
        <h2 style={sectionHeadingStyle}>3. Managing Your Cookie Preferences</h2>
        <p style={{ color: 'var(--ws-text-secondary)' }}>
          You can accept all cookies, reject non-essential storage, or customize your preferences at any time using the{' '}
          <strong>Cookie Settings</strong> button in the website footer, or by clearing cookies in your browser
          settings. For more details, read our{' '}
          <Link to="/privacy-policy" style={{ color: 'var(--ws-accent)', textDecoration: 'underline', fontWeight: 600 }}>
            Privacy Policy
          </Link>
          .
        </p>
      </section>
    </LegalPageLayout>
  );
}
