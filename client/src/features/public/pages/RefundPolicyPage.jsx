import React from 'react';
import { Link } from 'react-router-dom';
import LegalPageLayout from '../components/LegalPageLayout.jsx';

const sectionHeadingStyle = {
  fontSize: '1.2rem',
  fontWeight: 700,
  color: 'var(--ws-text)',
  marginBottom: '0.5rem',
};

export default function RefundPolicyPage() {
  return (
    <LegalPageLayout
      badge="Billing & Pricing Transparency"
      title="Refund Policy"
      subtitle="Transparent pricing commitments with zero hidden fees or surprise charges."
    >
      <section>
        <h2 style={sectionHeadingStyle}>1. Current Free &amp; Demo Access</h2>
        <p style={{ color: 'var(--ws-text-secondary)' }}>
          EmployeeHub is currently offered free of charge for evaluation and workforce management demonstrations. No
          credit card is required to sign up, and there are <strong>no hidden fees, setup charges, or automatic
          subscriptions</strong>.
        </p>
      </section>

      <section>
        <h2 style={sectionHeadingStyle}>2. Future Paid Plans &amp; Refunds</h2>
        <p style={{ color: 'var(--ws-text-secondary)' }}>
          If paid enterprise plans are introduced in the future, all pricing, billing cycles, and taxes will be
          disclosed clearly before purchase. Any future paid subscription will include a straightforward 14-day refund
          window for initial purchases and penalty-free cancellation at any time before the next billing cycle.
        </p>
      </section>

      <section>
        <h2 style={sectionHeadingStyle}>3. Billing Questions</h2>
        <p style={{ color: 'var(--ws-text-secondary)' }}>
          If you have any questions about pricing or billing, please reach out to{' '}
          <strong style={{ color: 'var(--ws-accent)' }}>support@employeehub.io</strong> or visit our{' '}
          <Link to="/contact" style={{ color: 'var(--ws-accent)', textDecoration: 'underline', fontWeight: 600 }}>
            Contact page
          </Link>
          .
        </p>
      </section>
    </LegalPageLayout>
  );
}
