import React from 'react';
import { Link } from 'react-router-dom';
import LegalPageLayout from '../components/LegalPageLayout.jsx';

const sectionHeadingStyle = {
  fontSize: '1.2rem',
  fontWeight: 700,
  color: 'var(--ws-text)',
  marginBottom: '0.5rem',
};

const listStyle = {
  paddingLeft: '1.35rem',
  display: 'flex',
  flexDirection: 'column',
  gap: '0.4rem',
  color: 'var(--ws-text-secondary)',
};

export default function PrivacyPolicyPage() {
  return (
    <LegalPageLayout
      badge="Legal & Privacy"
      title="Privacy Policy"
      subtitle="How EmployeeHub collects, uses, minimizes, and protects your personal information."
    >
      <section>
        <h2 style={sectionHeadingStyle}>1. Who We Are</h2>
        <p style={{ color: 'var(--ws-text-secondary)' }}>
          EmployeeHub (&ldquo;we&rdquo;, &ldquo;our&rdquo;, &ldquo;us&rdquo;) is a workforce and employee directory
          management platform. For privacy questions or requests, contact us at{' '}
          <strong style={{ color: 'var(--ws-accent)' }}>support@employeehub.io</strong> or via our{' '}
          <Link to="/contact" style={{ color: 'var(--ws-accent)', textDecoration: 'underline', fontWeight: 600 }}>
            Contact page
          </Link>
          .
        </p>
      </section>

      <section>
        <h2 style={sectionHeadingStyle}>2. Data Minimization &amp; Information We Collect</h2>
        <p style={{ color: 'var(--ws-text-secondary)', marginBottom: '0.65rem' }}>
          We follow strict data minimization principles and only collect information necessary to operate the platform:
        </p>
        <ul style={listStyle}>
          <li>
            <strong>Account Information:</strong> Full name, work email address, hashed password, optional phone number,
            and assigned workspace role (Admin, HR, or Viewer).
          </li>
          <li>
            <strong>Workforce Records (Entered by Authorized Admins/HR):</strong> Employee name, work email, phone
            number, department, designation, joining date, and employment status.
          </li>
          <li>
            <strong>Contact &amp; Newsletter Inquiries:</strong> Name, email, optional company name, and message content
            submitted voluntarily with your explicit consent.
          </li>
          <li>
            <strong>Security &amp; Audit Logs:</strong> Timestamps and action metadata for administrative accountability.
          </li>
        </ul>
      </section>

      <section>
        <h2 style={sectionHeadingStyle}>3. Third-Party Services &amp; SDKs</h2>
        <p style={{ color: 'var(--ws-text-secondary)' }}>
          EmployeeHub does <strong>not</strong> include third-party advertising trackers, behavioral analytics SDKs, or
          data-broker pixels. We load web typography (<em>Plus Jakarta Sans</em> and <em>JetBrains Mono</em>, licensed
          under the SIL Open Font License) via Google Fonts, and send transactional authentication emails (OTP codes and
          password resets) via configured SMTP/Nodemailer transport.
        </p>
      </section>

      <section>
        <h2 style={sectionHeadingStyle}>4. Age Eligibility &amp; Children&apos;s Privacy</h2>
        <p style={{ color: 'var(--ws-text-secondary)' }}>
          EmployeeHub is a workplace platform intended strictly for individuals aged <strong>16 and older</strong> (or
          the minimum legal age in your jurisdiction). We do not knowingly collect personal data from children under 16.
          If you believe a minor has provided personal data, please contact us or submit a{' '}
          <Link to="/data-deletion" style={{ color: 'var(--ws-accent)', textDecoration: 'underline', fontWeight: 600 }}>
            Data Deletion Request
          </Link>{' '}
          for immediate removal.
        </p>
      </section>

      <section>
        <h2 style={sectionHeadingStyle}>5. Email Communications &amp; Unsubscribe</h2>
        <p style={{ color: 'var(--ws-text-secondary)' }}>
          Transactional emails (such as one-time login codes and password resets) are sent only when requested. For
          optional notifications or product updates, every email includes an unsubscribe link, and you can opt out at
          any time on the{' '}
          <Link to="/unsubscribe" style={{ color: 'var(--ws-accent)', textDecoration: 'underline', fontWeight: 600 }}>
            Unsubscribe page
          </Link>{' '}
          or in your Account Settings.
        </p>
      </section>

      <section>
        <h2 style={sectionHeadingStyle}>6. Your Rights &amp; Data Deletion</h2>
        <p style={{ color: 'var(--ws-text-secondary)' }}>
          You have the right to access, correct, export, or delete your personal data. Signed-in users can permanently
          delete their account from <strong>Settings &rarr; Privacy &amp; Data Deletion</strong>, or anyone can submit
          a request on our{' '}
          <Link to="/data-deletion" style={{ color: 'var(--ws-accent)', textDecoration: 'underline', fontWeight: 600 }}>
            Data Deletion Request page
          </Link>
          .
        </p>
      </section>
    </LegalPageLayout>
  );
}
