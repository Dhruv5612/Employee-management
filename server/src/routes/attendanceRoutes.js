import { Router } from 'express';
import mongoose from 'mongoose';
import { Attendance } from '../models/Attendance.js';
import { Employee } from '../models/Employee.js';
import { AuditLog } from '../models/AuditLog.js';
import { authenticate } from '../middleware/authenticate.js';
import { authorize } from '../middleware/authorize.js';
import { asyncHandler } from '../utils/asyncHandler.js';
import { ApiError } from '../utils/ApiError.js';

const router = Router();

router.use(authenticate);

const ALLOWED_ATTENDANCE_STATUSES = new Set(['Present', 'Absent', 'On Leave', 'Half Day', 'Late']);

async function getAttendanceScopeFilter(user) {
  if (['Admin', 'HR'].includes(user.role)) return {};
  const emp = await Employee.findOne({ email: user.email }).select('employeeId').lean();
  if (!emp) return { _id: null };
  return { employeeId: emp.employeeId };
}

// Get attendance stats (Row-level scoped for Viewer)
router.get(
  '/stats',
  asyncHandler(async (req, res) => {
    const targetDate = req.query.date ? String(req.query.date).trim() : new Date().toISOString().split('T')[0];
    const scopeFilter = await getAttendanceScopeFilter(req.user);
    const records = await Attendance.find({ ...scopeFilter, date: targetDate });

    const present = records.filter((r) => r.status === 'Present').length;
    const absent = records.filter((r) => r.status === 'Absent').length;
    const onLeave = records.filter((r) => r.status === 'On Leave').length;
    const halfDay = records.filter((r) => r.status === 'Half Day').length;
    const late = records.filter((r) => r.status === 'Late').length;
    const total = records.length;
    const rate = total > 0 ? Math.round(((present + halfDay) / total) * 100) : 100;

    res.json({
      success: true,
      data: {
        total,
        present,
        absent,
        onLeave,
        halfDay,
        late,
        rate,
      },
    });
  })
);

// List attendance for date (Row-level scoped for Viewer)
router.get(
  '/',
  asyncHandler(async (req, res) => {
    const targetDate = req.query.date ? String(req.query.date).trim() : new Date().toISOString().split('T')[0];
    const scopeFilter = await getAttendanceScopeFilter(req.user);
    let records = await Attendance.find({ ...scopeFilter, date: targetDate });

    // Auto-populate daily records only for Admin/HR
    if (records.length === 0 && ['Admin', 'HR'].includes(req.user.role)) {
      const emps = await Employee.find({ status: 'Active' }).populate('department');
      if (emps.length > 0) {
        const toCreate = emps.map((emp) => ({
          employeeId: emp.employeeId,
          employeeName: emp.fullName,
          department: emp.department?.name || 'General',
          date: targetDate,
          status: 'Present',
          checkIn: '09:00 AM',
          checkOut: '05:30 PM',
          notes: '',
        }));
        records = await Attendance.insertMany(toCreate);
      }
    }

    res.json({ success: true, data: records });
  })
);

// Update single attendance (Admin/HR only, whitelisted fields)
router.patch(
  '/:id',
  authorize('Admin', 'HR'),
  asyncHandler(async (req, res) => {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      throw ApiError.badRequest('Invalid attendance record ID');
    }

    const updates = {};
    if (req.body.status !== undefined) {
      if (!ALLOWED_ATTENDANCE_STATUSES.has(req.body.status)) {
        throw ApiError.badRequest('Invalid attendance status');
      }
      updates.status = req.body.status;
    }
    if (req.body.checkIn !== undefined) updates.checkIn = String(req.body.checkIn).trim();
    if (req.body.checkOut !== undefined) updates.checkOut = String(req.body.checkOut).trim();
    if (req.body.notes !== undefined) updates.notes = String(req.body.notes).trim();

    const record = await Attendance.findByIdAndUpdate(req.params.id, updates, { new: true });
    if (!record) {
      throw ApiError.notFound('Attendance record not found');
    }

    await AuditLog.create({
      actor: req.user._id,
      action: 'ATTENDANCE_UPDATED',
      entityType: 'Attendance',
      entityId: record._id,
      changes: updates,
    }).catch(() => {});

    res.json({ success: true, data: record });
  })
);

// Batch mark attendance (Admin/HR only)
router.post(
  '/batch',
  authorize('Admin', 'HR'),
  asyncHandler(async (req, res) => {
    const { date, status } = req.body;
    if (!ALLOWED_ATTENDANCE_STATUSES.has(status)) {
      throw ApiError.badRequest('Invalid attendance status');
    }

    const targetDate = date ? String(date).trim() : new Date().toISOString().split('T')[0];
    const checkIn = status === 'Present' ? '09:00 AM' : '-';
    const checkOut = status === 'Present' ? '05:30 PM' : '-';

    await Attendance.updateMany({ date: targetDate }, { $set: { status, checkIn, checkOut } });
    const updated = await Attendance.find({ date: targetDate });

    await AuditLog.create({
      actor: req.user._id,
      action: 'ATTENDANCE_BATCH_UPDATED',
      entityType: 'Attendance',
      changes: { date: targetDate, status },
    }).catch(() => {});

    res.json({ success: true, data: updated });
  })
);

export default router;
