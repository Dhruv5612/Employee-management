import { Router } from 'express';
import {
  getDashboardStats,
  getDepartmentDistribution,
  getStatusDistribution,
} from '../controllers/dashboardController.js';
import { getRecentActivities } from '../controllers/auditLogController.js';
import { authenticate } from '../middleware/authenticate.js';
import { authorize } from '../middleware/authorize.js';

const router = Router();

router.get('/stats', authenticate, getDashboardStats);
router.get('/departments', authenticate, getDepartmentDistribution);
router.get('/status', authenticate, getStatusDistribution);
router.get('/activities', authenticate, authorize('Admin', 'HR'), getRecentActivities);

export default router;
