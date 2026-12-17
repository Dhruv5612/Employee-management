import React, { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import WebsiteNavbar from './WebsiteNavbar.jsx';
import WebsiteFooter from './WebsiteFooter.jsx';
import CookieConsentBanner from '../common/CookieConsentBanner.jsx';
import { SpatialBackdrop } from '../common/Motion3D.jsx';

export default function WebsiteLayout() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <div className="landing-shell">
      <SpatialBackdrop />
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>
      <WebsiteNavbar />
      <main id="main-content" tabIndex={-1} style={{ flex: 1, position: 'relative', zIndex: 2 }}>
        <Outlet />
      </main>
      <WebsiteFooter />
      <CookieConsentBanner />
    </div>
  );
}
