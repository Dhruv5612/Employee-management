import React, { useState, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Sparkles, Menu, X, LogIn, UserPlus } from 'lucide-react';
import ThemeToggle from '../common/ThemeToggle.jsx';

export default function WebsiteNavbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  const isHomeRoute = location.pathname === '/' || location.pathname === '/home';
  const isFeaturesActive = isHomeRoute && location.hash === '#features';
  const isHomeActive = isHomeRoute && !isFeaturesActive;

  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location.pathname, location.hash]);

  const handleHomeClick = () => {
    setIsMobileMenuOpen(false);
    if (isHomeRoute) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleFeaturesClick = (e) => {
    setIsMobileMenuOpen(false);
    if (isHomeRoute) {
      const target = document.getElementById('features');
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  };

  const renderNavLinks = (isMobile = false) => (
    <>
      <Link
        to="/"
        className={`website-nav-link ${isHomeActive ? 'active' : ''}`}
        id={isMobile ? undefined : 'nav-link-home'}
        onClick={handleHomeClick}
      >
        Home
      </Link>
      <Link
        to="/#features"
        className={`website-nav-link ${isFeaturesActive ? 'active' : ''}`}
        id={isMobile ? undefined : 'nav-link-features'}
        onClick={handleFeaturesClick}
      >
        Features
      </Link>
      <NavLink
        to="/about"
        className={({ isActive }) => `website-nav-link ${isActive ? 'active' : ''}`}
        id={isMobile ? undefined : 'nav-link-about'}
        onClick={() => setIsMobileMenuOpen(false)}
      >
        About Us
      </NavLink>
      <NavLink
        to="/contact"
        className={({ isActive }) => `website-nav-link ${isActive ? 'active' : ''}`}
        id={isMobile ? undefined : 'nav-link-contact'}
        onClick={() => setIsMobileMenuOpen(false)}
      >
        Contact Us
      </NavLink>
    </>
  );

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
          <div className="website-nav-links">{renderNavLinks(false)}</div>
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

          {renderNavLinks(true)}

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
