import { Router } from 'express';
import mongoose from 'mongoose';
import { LeaveRequest } from '../models/LeaveRequest.js';
import { AuditLog } from '../models/AuditLog.js';
import { authenticate } from '../middleware/authenticate.js';
import { authorize } from '../middleware/authorize.js';
import { asyncHandler } from '../utils/asyncHandler.js';
import { ApiError } from '../utils/ApiError.js';

const router = Router();

router.use(authenticate);

const ALLOWED_LEAVE_STATUSES = new Set(['Pending', 'Approved', 'Rejected']);
const ALLOWED_LEAVE_TYPES = new Set([
  'Casual Leave',
  'Sick Leave',
  'Annual Vacation',
  'Emergency Leave',
  'Medical Leave',
  'Maternity/Paternity',
]);

function getRowFilter(user) {
  if (['Admin', 'HR'].includes(user.role)) return {};
  return { employeeEmail: user.email };
}

// Get leave stats (Row-level scoped for Viewer)
router.get(
  '/stats',
  asyncHandler(async (req, res) => {
    const leaves = await LeaveRequest.find(getRowFilter(req.user));
    const pending = leaves.filter((l) => l.status === 'Pending').length;
    const approved = leaves.filter((l) => l.status === 'Approved').length;
    const rejected = leaves.filter((l) => l.status === 'Rejected').length;

    res.json({
      success: true,
      data: {
        pending,
        approved,
        rejected,
        total: leaves.length,
      },
    });
  })
);

// List leaves (Row-level scoped for Viewer)
router.get(
  '/',
  asyncHandler(async (req, res) => {
    const { status } = req.query;
    const query = { ...getRowFilter(req.user) };
    if (status && status !== 'All' && ALLOWED_LEAVE_STATUSES.has(status)) {
      query.status = status;
    }
    const leaves = await LeaveRequest.find(query).sort({ createdAt: -1 });
    res.json({ success: true, data: leaves });
  })
);

// Create leave (Whitelisted fields, server-enforced Pending status & owner email)
router.post(
  '/',
  asyncHandler(async (req, res) => {
    const { employeeId, employeeName, department, leaveType, startDate, endDate, days, reason } = req.body;

    if (!employeeId || !employeeName || !department || !startDate || !endDate || !reason) {
      throw ApiError.badRequest('All required leave request fields must be provided');
    }

    const safeDays = Math.max(1, Number(days) || 1);
    const safeType = ALLOWED_LEAVE_TYPES.has(leaveType) ? leaveType : 'Casual Leave';

    const leave = await LeaveRequest.create({
      employeeId: String(employeeId).trim(),
      employeeName: String(employeeName).trim(),
      employeeEmail: req.user.email,
      department: String(department).trim(),
      leaveType: safeType,
      startDate: String(startDate).trim(),
      endDate: String(endDate).trim(),
      days: safeDays,
      reason: String(reason).trim(),
      status: 'Pending',
    });

    await AuditLog.create({
      actor: req.user._id,
      action: 'LEAVE_REQUEST_CREATED',
      entityType: 'LeaveRequest',
      entityId: leave._id,
      changes: { employeeId: leave.employeeId, leaveType: safeType, days: safeDays },
    }).catch(() => {});

    res.status(201).json({ success: true, data: leave });
  })
);

// Update status (Admin/HR only)
router.patch(
  '/:id/status',
  authorize('Admin', 'HR'),
  asyncHandler(async (req, res) => {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      throw ApiError.badRequest('Invalid leave request ID');
    }

    const { status, reviewComment } = req.body;
    if (!ALLOWED_LEAVE_STATUSES.has(status)) {
      throw ApiError.badRequest('Invalid leave status value');
    }

    const leave = await LeaveRequest.findByIdAndUpdate(
      req.params.id,
      {
        status,
        reviewComment: reviewComment ? String(reviewComment).trim() : null,
        reviewedBy: req.user.name,
        reviewedAt: new Date(),
      },
      { new: true }
    );

    if (!leave) {
      throw ApiError.notFound('Leave request not found');
    }

    await AuditLog.create({
      actor: req.user._id,
      action: 'LEAVE_STATUS_UPDATED',
      entityType: 'LeaveRequest',
      entityId: leave._id,
      changes: { status, reviewedBy: req.user.name },
    }).catch(() => {});

    res.json({ success: true, data: leave });
  })
);

export default router;
