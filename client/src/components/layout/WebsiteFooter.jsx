import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Sparkles,
  Mail,
  Phone,
  MapPin,
  Send,
  Shield,
  ArrowRight,
  Heart,
} from 'lucide-react';
import { useToast } from '../../hooks/useToast.js';

export default function WebsiteFooter() {
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterConsent, setNewsletterConsent] = useState(false);
  const [isSubscribing, setIsSubscribing] = useState(false);
  const { success, error: toastError } = useToast();

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!newsletterEmail || !newsletterEmail.includes('@')) {
      toastError('Please enter a valid work email address.');
      return;
    }
    if (!newsletterConsent) {
      toastError('Please check the consent box to subscribe to product updates.');
      return;
    }
    setIsSubscribing(true);
    setTimeout(() => {
      setIsSubscribing(false);
      setNewsletterEmail('');
      setNewsletterConsent(false);
      success('Thank you for subscribing! You can unsubscribe at any time.');
    }, 400);
  };

  return (
    <footer className="website-footer">
      <div className="website-footer-container">
        <div className="website-footer-grid">
          {/* Col 1: Brand & Status */}
          <div className="website-footer-col">
            <Link to="/" className="website-brand" style={{ marginBottom: '1.15rem' }}>
              <div className="website-brand-logo">
                <Sparkles size={20} aria-hidden="true" />
              </div>
              <span className="website-brand-text">EmployeeHub</span>
            </Link>

            <p style={{ fontSize: '0.9rem', color: 'var(--ws-text-muted)', lineHeight: '1.65', marginBottom: '1.35rem', maxWidth: '340px' }}>
              Next-generation workforce platform. Streamline employee directories, department hierarchies,
              role security, and real-time activity auditing in one intuitive suite.
            </p>

            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.5rem',
                padding: '0.38rem 0.85rem',
                borderRadius: '9999px',
                background: 'rgba(16, 185, 129, 0.12)',
                border: '1px solid rgba(16, 185, 129, 0.3)',
                color: '#10b981',
                fontSize: '0.78rem',
                fontWeight: 700,
              }}
            >
              <span
                style={{
                  width: '8px',
                  height: '8px',
                  borderRadius: '50%',
                  backgroundColor: '#10b981',
                  boxShadow: '0 0 8px #10b981',
                }}
              />
              Demo Storage &amp; Live API Ready
            </div>
          </div>

          {/* Col 2: Navigation Links */}
          <div className="website-footer-col">
            <h4>Quick Navigation</h4>
            <ul className="website-footer-links">
              <li>
                <Link to="/" className="website-footer-link">
                  <ArrowRight size={13} color="var(--ws-accent)" aria-hidden="true" /> Home
                </Link>
              </li>
              <li>
                <Link to="/about" className="website-footer-link">
                  <ArrowRight size={13} color="var(--ws-accent)" aria-hidden="true" /> About Us
                </Link>
              </li>
              <li>
                <Link to="/contact" className="website-footer-link">
                  <ArrowRight size={13} color="var(--ws-accent)" aria-hidden="true" /> Contact Us
                </Link>
              </li>
              <li>
                <Link to="/signin" className="website-footer-link">
                  <ArrowRight size={13} color="var(--ws-accent)" aria-hidden="true" /> Sign In
                </Link>
              </li>
              <li>
                <Link to="/signup" className="website-footer-link">
                  <ArrowRight size={13} color="var(--ws-accent)" aria-hidden="true" /> Sign Up / Register
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 3: Capabilities */}
          <div className="website-footer-col">
            <h4>Platform Solutions</h4>
            <ul className="website-footer-links">
              <li>
                <a href="/#features" className="website-footer-link">
                  Employee Directory
                </a>
              </li>
              <li>
                <a href="/#features" className="website-footer-link">
                  Department Tree
                </a>
              </li>
              <li>
                <a href="/#features" className="website-footer-link">
                  Role-Based Security
                </a>
              </li>
              <li>
                <a href="/#features" className="website-footer-link">
                  Real-Time Audit Logs
                </a>
              </li>
              <li>
                <a href="/#features" className="website-footer-link">
                  CSV / PDF Reports
                </a>
              </li>
              <li>
                <a href="/#features" className="website-footer-link">
                  Offline Demo Mode
                </a>
              </li>
            </ul>
          </div>

          {/* Col 4: Newsletter & Contact */}
          <div className="website-footer-col">
            <h4>Stay Connected</h4>
            <p style={{ fontSize: '0.875rem', color: 'var(--ws-text-muted)', marginBottom: '0.9rem', lineHeight: '1.55' }}>
              Subscribe for product announcements and feature updates.
            </p>

            <form onSubmit={handleSubscribe} style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem', marginBottom: '1.35rem' }}>
              <div style={{ display: 'flex', gap: '0.5rem' }}>
                <label htmlFor="footer-newsletter-email" className="sr-only">
                  Work email address for newsletter
                </label>
                <input
                  id="footer-newsletter-email"
                  type="email"
                  placeholder="work.email@company.com"
                  value={newsletterEmail}
                  onChange={(e) => setNewsletterEmail(e.target.value)}
                  className="ws-input"
                  style={{ flex: 1, padding: '0.55rem 0.85rem', fontSize: '0.85rem' }}
                />
                <button
                  type="submit"
                  disabled={isSubscribing}
                  className="btn-3d-primary"
                  style={{ padding: '0.55rem 0.9rem', borderRadius: '10px', boxShadow: '0 4px 0 #312e81' }}
                  aria-label="Subscribe to newsletter"
                  title="Subscribe"
                >
                  <Send size={14} aria-hidden="true" />
                </button>
              </div>
              <label style={{ display: 'flex', alignItems: 'flex-start', gap: '0.45rem', fontSize: '0.76rem', color: 'var(--ws-text-secondary)', cursor: 'pointer' }}>
                <input
                  type="checkbox"
                  checked={newsletterConsent}
                  onChange={(e) => setNewsletterConsent(e.target.checked)}
                  style={{ marginTop: '2px', flexShrink: 0 }}
                />
                <span>
                  I agree to receive product updates under the{' '}
                  <Link to="/privacy-policy" style={{ color: 'var(--ws-accent)', textDecoration: 'underline' }}>
                    Privacy Policy
                  </Link>{' '}
                  (unsubscribe anytime).
                </span>
              </label>
            </form>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', fontSize: '0.85rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--ws-text-secondary)' }}>
                <Mail size={14} color="var(--ws-accent)" aria-hidden="true" /> support@employeehub.io
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--ws-text-secondary)' }}>
                <Phone size={14} color="var(--ws-accent)" aria-hidden="true" /> +1 (800) 555-0199
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--ws-text-secondary)' }}>
                <MapPin size={14} color="var(--ws-accent)" aria-hidden="true" /> 100 Market St, Suite 400, San Francisco, CA
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="website-footer-bottom">
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', color: 'var(--ws-text-secondary)' }}>
            &copy; {new Date().getFullYear()} EmployeeHub Technologies. Built with{' '}
            <Heart size={14} color="#ef4444" fill="#ef4444" aria-hidden="true" /> for modern workforce management.
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '1.1rem' }}>
            <span style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', color: 'var(--ws-text-secondary)' }}>
              <Shield size={14} color="#10b981" aria-hidden="true" /> Role-Based Access &amp; Audit Logs
            </span>
            <Link to="/privacy-policy" style={{ color: 'var(--ws-text-secondary)', textDecoration: 'none' }}>
              Privacy Policy
            </Link>
            <Link to="/terms-of-service" style={{ color: 'var(--ws-text-secondary)', textDecoration: 'none' }}>
              Terms of Service
            </Link>
            <Link to="/cookie-policy" style={{ color: 'var(--ws-text-secondary)', textDecoration: 'none' }}>
              Cookie Policy
            </Link>
            <Link to="/refund-policy" style={{ color: 'var(--ws-text-secondary)', textDecoration: 'none' }}>
              Refund Policy
            </Link>
            <Link to="/data-deletion" style={{ color: 'var(--ws-text-secondary)', textDecoration: 'none' }}>
              Data Deletion
            </Link>
            <button
              type="button"
              onClick={() => window.dispatchEvent(new Event('open-cookie-settings'))}
              style={{
                background: 'none',
                border: 'none',
                padding: 0,
                color: 'var(--ws-accent)',
                fontSize: 'inherit',
                fontWeight: 600,
                cursor: 'pointer',
                textDecoration: 'underline',
              }}
            >
              Cookie Settings
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
