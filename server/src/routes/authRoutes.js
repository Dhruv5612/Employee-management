import { Router } from 'express';
import {
  login,
  signup,
  requestLoginOtp,
  verifyLoginOtp,
  requestSignupOtp,
  verifySignupOtp,
  resendOtp,
  logout,
  getMe,
  forgotPassword,
  resetPassword,
  verifyEmail,
  changePassword,
  updateProfile,
  listUsers,
  updateUserRole,
  deleteUser,
  deleteMyAccount,
  unsubscribeEmails,
  requestDataDeletion,
} from '../controllers/authController.js';
import { validateRequest } from '../middleware/validateRequest.js';
import {
  loginSchema,
  signupSchema,
  requestOtpSchema,
  verifyOtpSchema,
  resendOtpSchema,
  forgotPasswordSchema,
  resetPasswordSchema,
  changePasswordSchema,
  updateProfileSchema,
  updateUserRoleSchema,
} from '../validators/authValidator.js';
import { authenticate } from '../middleware/authenticate.js';
import { authorize } from '../middleware/authorize.js';
import { createRateLimiter } from '../middleware/rateLimiter.js';
import { verifyPublicBotProtection } from '../middleware/botProtection.js';

const router = Router();

const authRateLimiter = createRateLimiter({
  windowMs: 15 * 60 * 1000,
  max: 25,
  message: 'Too many authentication attempts. Please wait 15 minutes and try again.',
});

// Public auth routes (rate-limited)
// Option 1: Password Login
router.post('/login', authRateLimiter, validateRequest(loginSchema), login);
router.post('/signin', authRateLimiter, validateRequest(loginSchema), login); // alias

// Option 2: Gmail OTP Login (Passwordless)
router.post('/login/request-otp', authRateLimiter, validateRequest(requestOtpSchema), requestLoginOtp);
router.post('/login/verify-otp', authRateLimiter, validateRequest(verifyOtpSchema), verifyLoginOtp);

// Registration & OTP verification
router.post('/signup', authRateLimiter, verifyPublicBotProtection, validateRequest(signupSchema), signup);
router.post('/register', authRateLimiter, verifyPublicBotProtection, validateRequest(signupSchema), signup); // alias
router.post('/signup/request-otp', authRateLimiter, verifyPublicBotProtection, validateRequest(signupSchema), requestSignupOtp);
router.post('/signup/verify-otp', authRateLimiter, validateRequest(verifyOtpSchema), verifySignupOtp);

router.post('/resend-otp', authRateLimiter, validateRequest(resendOtpSchema), resendOtp);

router.post('/logout', logout);
router.post('/forgot-password', authRateLimiter, verifyPublicBotProtection, validateRequest(forgotPasswordSchema), forgotPassword);
router.post('/reset-password/:token', authRateLimiter, validateRequest(resetPasswordSchema), resetPassword);
router.get('/verify-email', verifyEmail);
router.post('/verify-email', verifyEmail);
router.post('/unsubscribe', authRateLimiter, verifyPublicBotProtection, unsubscribeEmails);
router.post('/data-deletion-request', authRateLimiter, verifyPublicBotProtection, requestDataDeletion);

// Authenticated user profile & settings routes
router.get('/me', authenticate, getMe);
router.delete('/me', authenticate, deleteMyAccount);
router.patch('/profile', authenticate, validateRequest(updateProfileSchema), updateProfile);
router.post('/change-password', authenticate, validateRequest(changePasswordSchema), changePassword);

// Admin-only user management routes
router.get('/users', authenticate, authorize('Admin'), listUsers);
router.patch('/users/:id', authenticate, authorize('Admin'), validateRequest(updateUserRoleSchema), updateUserRole);
router.delete('/users/:id', authenticate, authorize('Admin'), deleteUser);

export default router;
