import jwt from 'jsonwebtoken';
import { ApiError } from '../utils/ApiError.js';
import { User } from '../models/User.js';

export function getJwtSecret() {
  const secret = (process.env.JWT_ACCESS_SECRET || process.env.JWT_SECRET || '').trim();
  if (!secret) {
    if (process.env.NODE_ENV === 'production') {
      console.error('[Auth] Missing JWT_ACCESS_SECRET (or JWT_SECRET) in production environment variables.');
      const err = new Error('Server configuration error: JWT_ACCESS_SECRET environment variable is missing.');
      err.statusCode = 503;
      err.exposeConfigError = true;
      throw err;
    }
    return 'dev_only_jwt_secret_emp_mgmt_2026';
  }
  return secret;
}

export async function authenticate(req, res, next) {
  try {
    let token = null;

    if (req.headers.authorization && req.headers.authorization.startsWith('Bearer ')) {
      token = req.headers.authorization.split(' ')[1];
    } else if (req.cookies && req.cookies.token) {
      token = req.cookies.token;
    }

    if (!token) {
      return next(ApiError.unauthorized('Authentication token is missing'));
    }

    const decoded = jwt.verify(token, getJwtSecret());

    const user = await User.findById(decoded.id);
    if (!user || !user.isActive) {
      return next(ApiError.unauthorized('User not found or account is deactivated'));
    }

    req.user = user;
    next();
  } catch (err) {
    if (err.name === 'JsonWebTokenError' || err.name === 'TokenExpiredError') {
      return next(ApiError.unauthorized('Invalid or expired authentication token'));
    }
    next(err);
  }
}
