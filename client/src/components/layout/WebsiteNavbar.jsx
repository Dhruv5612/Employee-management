import React, { useState, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Sparkles, Menu, X, LogIn, UserPlus } from 'lucide-react';
import ThemeToggle from '../common/ThemeToggle.jsx';

export default function WebsiteNavbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location.pathname]);

  return (
    <header className="website-header">
      <div className="website-nav-container">
        {/* Brand Logo */}
        <Link to="/" className="website-brand" id="brand-logo-link">
          <div className="website-brand-logo">
            <Sparkles size={20} aria-hidden="true" />
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <span className="website-brand-text">EmployeeHub</span>
            <span className="website-brand-badge">v2.4</span>
          </div>
        </Link>

        {/* Desktop Floating Pill Navigation */}
        <nav aria-label="Main navigation">
          <ul className="website-nav-links">
            <li>
              <NavLink
                to="/"
                end
                className={({ isActive }) => `website-nav-link ${isActive ? 'active' : ''}`}
                id="nav-link-home"
              >
                Home
              </NavLink>
            </li>
            <li>
              <a href="/#features" className="website-nav-link" id="nav-link-features">
                Features
              </a>
            </li>
            <li>
              <NavLink
                to="/about"
                className={({ isActive }) => `website-nav-link ${isActive ? 'active' : ''}`}
                id="nav-link-about"
              >
                About Us
              </NavLink>
            </li>
            <li>
              <NavLink
                to="/contact"
                className={({ isActive }) => `website-nav-link ${isActive ? 'active' : ''}`}
                id="nav-link-contact"
              >
                Contact Us
              </NavLink>
            </li>
          </ul>
        </nav>

        {/* Action Buttons + Theme Switcher */}
        <div className="website-nav-actions">
          <ThemeToggle />
          <Link
            to="/signin"
            id="nav-btn-signin"
            className="btn-3d-secondary"
            style={{ padding: '0.52rem 1.05rem', fontSize: '0.86rem', borderRadius: '12px' }}
          >
            <LogIn size={15} aria-hidden="true" />
            <span>Sign In</span>
          </Link>
          <Link
            to="/signup"
            id="nav-btn-signup"
            className="btn-3d-primary"
            style={{ padding: '0.52rem 1.15rem', fontSize: '0.86rem', borderRadius: '12px' }}
          >
            <UserPlus size={15} aria-hidden="true" />
            <span>Sign Up</span>
          </Link>
        </div>

        {/* Mobile Controls */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }} className="website-mobile-controls">
          <button
            type="button"
            className="website-mobile-toggle"
            id="mobile-nav-toggle-btn"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle navigation menu"
            aria-expanded={isMobileMenuOpen}
          >
            {isMobileMenuOpen ? <X size={22} aria-hidden="true" /> : <Menu size={22} aria-hidden="true" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {isMobileMenuOpen && (
        <div className="website-mobile-drawer" id="mobile-nav-drawer">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingBottom: '0.35rem' }}>
            <span style={{ fontSize: '0.82rem', fontWeight: 700, color: 'var(--ws-text-muted)' }}>Appearance</span>
            <ThemeToggle />
          </div>

          <NavLink
            to="/"
            end
            className={({ isActive }) => `website-nav-link ${isActive ? 'active' : ''}`}
            onClick={() => setIsMobileMenuOpen(false)}
          >
            Home
          </NavLink>
          <a
            href="/#features"
            className="website-nav-link"
            onClick={() => setIsMobileMenuOpen(false)}
          >
            Features
          </a>
          <NavLink
            to="/about"
            className={({ isActive }) => `website-nav-link ${isActive ? 'active' : ''}`}
            onClick={() => setIsMobileMenuOpen(false)}
          >
            About Us
          </NavLink>
          <NavLink
            to="/contact"
            className={({ isActive }) => `website-nav-link ${isActive ? 'active' : ''}`}
            onClick={() => setIsMobileMenuOpen(false)}
          >
            Contact Us
          </NavLink>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem', marginTop: '0.5rem' }}>
            <Link
              to="/signin"
              className="btn-3d-secondary"
              onClick={() => setIsMobileMenuOpen(false)}
              style={{ width: '100%' }}
            >
              <LogIn size={16} aria-hidden="true" />
              <span>Sign In</span>
            </Link>
            <Link
              to="/signup"
              className="btn-3d-primary"
              onClick={() => setIsMobileMenuOpen(false)}
              style={{ width: '100%' }}
            >
              <UserPlus size={16} aria-hidden="true" />
              <span>Create Account (Sign Up)</span>
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
