import { ApiError } from '../utils/ApiError.js';

/**
 * Bot & CAPTCHA verification middleware for public endpoints.
 * 1. Rejects automated bots that fill the hidden honeypot field (`website`).
 * 2. When TURNSTILE_SECRET_KEY is configured, verifies the client's `captchaToken`
 *    against Cloudflare Turnstile.
 */
export async function verifyPublicBotProtection(req, _res, next) {
  try {
    const honeypot = req.body?.website;
    if (typeof honeypot === 'string' && honeypot.trim().length > 0) {
      return next(ApiError.badRequest('Automated submission rejected.'));
    }

    const secret = (process.env.TURNSTILE_SECRET_KEY || '').trim();
    if (secret) {
      const token = (req.body?.captchaToken || '').trim();
      if (!token) {
        return next(ApiError.badRequest('Please complete the CAPTCHA verification challenge.'));
      }

      const form = new URLSearchParams();
      form.append('secret', secret);
      form.append('response', token);
      if (req.ip) form.append('remoteip', req.ip);

      const verifyRes = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
        method: 'POST',
        body: form,
      });
      const result = await verifyRes.json();
      if (!result?.success) {
        return next(ApiError.badRequest('CAPTCHA verification failed. Please try again.'));
      }
    }

    next();
  } catch (err) {
    next(err);
  }
}
