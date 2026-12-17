import { ApiError } from '../utils/ApiError.js';

export function errorHandler(err, req, res, _next) {
  let error = err;
  const isProd = process.env.NODE_ENV === 'production';

  if (err.message && err.message.startsWith('CORS policy:')) {
    error = ApiError.forbidden('Origin not allowed by CORS policy');
  }

  // Handle Mongoose CastError (e.g., invalid ObjectId)
  if (err.name === 'CastError') {
    error = ApiError.badRequest(`Invalid ${err.path}`);
  }

  // Handle Mongoose Duplicate Key Error (E11000)
  if (err.code === 11000) {
    const field = Object.keys(err.keyValue || {})[0] || 'field';
    error = ApiError.conflict(`Duplicate value entered for ${field}`, [
      { field, message: `${field.charAt(0).toUpperCase() + field.slice(1)} already exists` },
    ]);
  }

  // Handle Mongoose ValidationError
  if (err.name === 'ValidationError') {
    const errors = Object.values(err.errors).map((e) => ({
      field: e.path,
      message: e.message,
    }));
    error = ApiError.badRequest('Validation failed', errors);
  }

  // Handle Mongoose DB buffering timeout without leaking infrastructure details in production
  if (err.message && err.message.includes('buffering timed out')) {
    error = ApiError.internal(
      isProd ? 'Service temporarily unavailable. Please try again shortly.' : 'Database connection timed out.'
    );
  }

  const statusCode = error.statusCode || 500;
  if (statusCode >= 500) {
    console.error('[ErrorHandler]', err.message || err);
  }
  const message =
    err.exposeConfigError
      ? err.message
      : isProd && statusCode >= 500
        ? 'Internal server error'
        : error.message || 'Internal server error';
  const errors = error.errors || [];

  const response = {
    success: false,
    message,
    ...(errors.length > 0 && { errors }),
  };

  if (!isProd && statusCode === 500) {
    response.stack = err.stack;
  }

  res.status(statusCode).json(response);
}
