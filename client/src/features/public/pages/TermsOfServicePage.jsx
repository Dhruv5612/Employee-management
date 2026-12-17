import React from 'react';
import { Link } from 'react-router-dom';
import LegalPageLayout from '../components/LegalPageLayout.jsx';

const sectionHeadingStyle = {
  fontSize: '1.2rem',
  fontWeight: 700,
  color: 'var(--ws-text)',
  marginBottom: '0.5rem',
};

export default function TermsOfServicePage() {
  return (
    <LegalPageLayout
      badge="Legal Agreement"
      title="Terms of Service"
      subtitle="The rules and responsibilities governing your use of the EmployeeHub platform."
    >
      <section>
        <h2 style={sectionHeadingStyle}>1. Acceptance of Terms</h2>
        <p style={{ color: 'var(--ws-text-secondary)' }}>
          By creating an account or accessing EmployeeHub, you agree to these Terms of Service and our{' '}
          <Link to="/privacy-policy" style={{ color: 'var(--ws-accent)', textDecoration: 'underline', fontWeight: 600 }}>
            Privacy Policy
          </Link>
          . If you are using EmployeeHub on behalf of an organization, you represent that you have authority to bind
          that organization.
        </p>
      </section>

      <section>
        <h2 style={sectionHeadingStyle}>2. Eligibility &amp; Age Requirement</h2>
        <p style={{ color: 'var(--ws-text-secondary)' }}>
          You must be at least <strong>16 years old</strong> (or the minimum legal age in your jurisdiction) to register
          or use EmployeeHub. Accounts created with false age or identity information may be terminated.
        </p>
      </section>

      <section>
        <h2 style={sectionHeadingStyle}>3. Acceptable Use &amp; Role Responsibilities</h2>
        <p style={{ color: 'var(--ws-text-secondary)' }}>
          Users must only access data permitted by their assigned role (Admin, HR, or Viewer). You agree not to attempt
          unauthorized access, upload unlawful content, or use the platform to process personal data without a lawful
          basis.
        </p>
      </section>

      <section>
        <h2 style={sectionHeadingStyle}>4. No Hidden Fees &amp; Service Availability</h2>
        <p style={{ color: 'var(--ws-text-secondary)' }}>
          EmployeeHub is currently provided as a free/demo workforce management application with{' '}
          <strong>no hidden fees</strong> or automatic paid renewals. See our{' '}
          <Link to="/refund-policy" style={{ color: 'var(--ws-accent)', textDecoration: 'underline', fontWeight: 600 }}>
            Refund Policy
          </Link>{' '}
          for full pricing and billing transparency.
        </p>
      </section>

      <section>
        <h2 style={sectionHeadingStyle}>5. Account Termination &amp; Data Deletion</h2>
        <p style={{ color: 'var(--ws-text-secondary)' }}>
          You may stop using EmployeeHub and delete your account at any time through Account Settings or via our{' '}
          <Link to="/data-deletion" style={{ color: 'var(--ws-accent)', textDecoration: 'underline', fontWeight: 600 }}>
            Data Deletion Request page
          </Link>
          .
        </p>
      </section>

      <section>
        <h2 style={sectionHeadingStyle}>6. Contact Information</h2>
        <p style={{ color: 'var(--ws-text-secondary)' }}>
          EmployeeHub Technologies &bull; 100 Market Street, Suite 400, San Francisco, CA 94105 &bull;{' '}
          <strong style={{ color: 'var(--ws-accent)' }}>support@employeehub.io</strong>
        </p>
      </section>
    </LegalPageLayout>
  );
}
