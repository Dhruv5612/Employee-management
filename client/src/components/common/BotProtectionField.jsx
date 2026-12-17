import React, { useEffect, useRef } from 'react';

/**
 * Reusable bot-protection field for public forms.
 * Includes an accessible-hidden honeypot input (`website`) and automatically
 * mounts Cloudflare Turnstile CAPTCHA if `VITE_TURNSTILE_SITE_KEY` is configured.
 */
export default function BotProtectionField({ honeypotValue, onHoneypotChange, onCaptchaToken }) {
  const siteKey = import.meta.env.VITE_TURNSTILE_SITE_KEY;
  const widgetRef = useRef(null);

  useEffect(() => {
    if (!siteKey || !widgetRef.current) return;

    const renderWidget = () => {
      if (window.turnstile && widgetRef.current) {
        widgetRef.current.innerHTML = '';
        window.turnstile.render(widgetRef.current, {
          sitekey: siteKey,
          callback: (token) => onCaptchaToken?.(token),
          'expired-callback': () => onCaptchaToken?.(''),
        });
      }
    };

    if (window.turnstile) {
      renderWidget();
      return;
    }

    const existingScript = document.querySelector('script[src*="challenges.cloudflare.com/turnstile"]');
    if (!existingScript) {
      const script = document.createElement('script');
      script.src = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit';
      script.async = true;
      script.defer = true;
      script.onload = renderWidget;
      document.head.appendChild(script);
    } else {
      existingScript.addEventListener('load', renderWidget);
      return () => existingScript.removeEventListener('load', renderWidget);
    }
  }, [siteKey, onCaptchaToken]);

  return (
    <>
      <div aria-hidden="true" style={{ position: 'absolute', left: '-9999px', width: '1px', height: '1px', overflow: 'hidden' }}>
        <label htmlFor="hp-website">Leave this field blank</label>
        <input
          id="hp-website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={honeypotValue}
          onChange={onHoneypotChange}
        />
      </div>
      {siteKey && <div ref={widgetRef} style={{ marginBottom: '1rem' }} />}
    </>
  );
}
