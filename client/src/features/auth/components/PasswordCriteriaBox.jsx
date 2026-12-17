import React from 'react';
import { Check, X } from 'lucide-react';

/**
 * Shared password strength criteria checklist used across SignIn, SignUp, and ResetPassword.
 */
export default function PasswordCriteriaBox({ password = '', title = 'Password Requirements:' }) {
  const checks = [
    { label: '8+ characters', met: password.length >= 8 },
    { label: 'Alphabet (letter)', met: /[a-zA-Z]/.test(password) },
    { label: 'Number (0-9)', met: /[0-9]/.test(password) },
    { label: 'Special char (!@#$)', met: /[^a-zA-Z0-9]/.test(password) },
  ];

  return (
    <div
      style={{
        backgroundColor: 'var(--ws-bg-subtle)',
        border: '1px solid var(--ws-border)',
        borderRadius: '12px',
        padding: '0.7rem 0.9rem',
        marginTop: '-0.35rem',
        marginBottom: '1rem',
        fontSize: '0.76rem',
      }}
    >
      <div style={{ color: 'var(--ws-text-secondary)', fontWeight: 700, marginBottom: '0.4rem' }}>{title}</div>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.35rem' }}>
        {checks.map((item) => (
          <div
            key={item.label}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.35rem',
              color: item.met ? '#10b981' : 'var(--ws-text-muted)',
              fontWeight: item.met ? 700 : 500,
            }}
          >
            {item.met ? <Check size={13} color="#10b981" aria-hidden="true" /> : <X size={13} color="var(--ws-text-muted)" aria-hidden="true" />}
            <span>{item.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
