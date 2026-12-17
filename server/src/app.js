import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import cookieParser from 'cookie-parser';
import routes from './routes/index.js';
import { errorHandler } from './middleware/errorHandler.js';
import { notFound } from './middleware/notFound.js';
import { sanitizeInput } from './middleware/sanitizeInput.js';
import { createRateLimiter } from './middleware/rateLimiter.js';

const app = express();

app.set('trust proxy', 1);

const isProd = process.env.NODE_ENV === 'production';

// Enforce HTTPS in production behind reverse proxies (Vercel / Nginx / Load Balancers)
if (isProd) {
  app.use((req, res, next) => {
    const proto = req.headers['x-forwarded-proto'];
    if (proto && proto !== 'https') {
      return res.redirect(301, `https://${req.headers.host}${req.originalUrl}`);
    }
    next();
  });
}

app.use(
  helmet({
    contentSecurityPolicy: {
      directives: {
        defaultSrc: ["'none'"],
        frameAncestors: ["'none'"],
        baseUri: ["'none'"],
      },
    },
    hsts: {
      maxAge: 31536000,
      includeSubDomains: true,
      preload: true,
    },
    referrerPolicy: { policy: 'strict-origin-when-cross-origin' },
    frameguard: { action: 'deny' },
    crossOriginEmbedderPolicy: false,
  })
);

app.use((_req, res, next) => {
  res.setHeader('Permissions-Policy', 'camera=(), microphone=(), geolocation=()');
  next();
});

// Strict CORS allowlist (same-origin + explicit env origins; never reflect arbitrary origins)
const configuredOrigins = [
  process.env.CLIENT_URL,
  process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : '',
  process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : '',
  ...(process.env.CORS_ORIGINS ? process.env.CORS_ORIGINS.split(',') : []),
]
  .map((o) => (o || '').trim().replace(/\/+$/, ''))
  .filter(Boolean);

app.use(
  cors((req, callback) => {
    const origin = req.headers.origin;
    const baseOptions = {
      credentials: true,
      methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
      allowedHeaders: ['Content-Type', 'Authorization'],
    };

    // Allow requests without an Origin header (curl, server-to-server, mobile)
    if (!origin) {
      return callback(null, { ...baseOptions, origin: true });
    }

    const normalized = origin.replace(/\/+$/, '');
    const candidateHosts = [req.headers['x-forwarded-host'], req.headers.host]
      .filter(Boolean)
      .flatMap((h) => String(h).split(','))
      .map((h) => h.trim().replace(/:443$/, ''))
      .filter(Boolean);

    // Always allow same-origin requests (e.g. Vercel frontend + /api/v1 on the same domain)
    if (
      candidateHosts.some(
        (host) => normalized === `https://${host}` || (!isProd && normalized === `http://${host}`)
      )
    ) {
      return callback(null, { ...baseOptions, origin: true });
    }

    if (configuredOrigins.includes(normalized)) {
      return callback(null, { ...baseOptions, origin: true });
    }

    if (!isProd && /^https?:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/i.test(normalized)) {
      return callback(null, { ...baseOptions, origin: true });
    }

    return callback(new Error('CORS policy: Origin not allowed'));
  })
);

app.use(express.json({ limit: '1mb' }));
app.use(cookieParser());
app.use(sanitizeInput);

const apiRateLimiter = createRateLimiter({
  windowMs: 15 * 60 * 1000,
  max: 250,
  message: 'Too many API requests from this IP. Please try again shortly.',
});

app.use((req, _res, next) => {
  if (!isProd && (req.url.startsWith('/api') || req.url.startsWith('/v1') || req.url.includes('health'))) {
    console.log(`[API Request] ${req.method} ${req.url}`);
  }
  next();
});

app.get(['/health', '/api/health', '/v1/health', '/api/v1/health'], (_req, res) => {
  res.json({
    success: true,
    status: 'ok',
    timestamp: new Date().toISOString(),
  });
});

app.use('/api/v1', apiRateLimiter, routes);
app.use('/v1', apiRateLimiter, routes);
app.use(notFound);
app.use(errorHandler);

export default app;
