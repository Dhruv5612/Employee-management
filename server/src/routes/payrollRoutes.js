import { Router } from 'express';
import mongoose from 'mongoose';
import { Payroll } from '../models/Payroll.js';
import { Employee } from '../models/Employee.js';
import { AuditLog } from '../models/AuditLog.js';
import { authenticate } from '../middleware/authenticate.js';
import { authorize } from '../middleware/authorize.js';
import { asyncHandler } from '../utils/asyncHandler.js';
import { ApiError } from '../utils/ApiError.js';

const router = Router();

router.use(authenticate);

const ALLOWED_PAYMENT_STATUSES = new Set(['Paid', 'Processing', 'Pending']);
const ALLOWED_PAYMENT_METHODS = new Set(['Direct Deposit', 'Bank Transfer', 'Cheque', 'Cash']);

async function getPayrollScopeFilter(user) {
  if (['Admin', 'HR'].includes(user.role)) return {};
  const emp = await Employee.findOne({ email: user.email }).select('employeeId').lean();
  if (!emp) return { _id: null };
  return { employeeId: emp.employeeId };
}

// Get payroll stats (Row-level scoped for Viewer)
router.get(
  '/stats',
  asyncHandler(async (req, res) => {
    const scopeFilter = await getPayrollScopeFilter(req.user);
    const records = await Payroll.find(scopeFilter);
    const totalPayroll = records.reduce((sum, r) => sum + (Number(r.netSalary) || 0), 0);
    const paidCount = records.filter((r) => r.paymentStatus === 'Paid').length;
    const pendingCount = records.filter((r) => r.paymentStatus === 'Pending' || r.paymentStatus === 'Processing').length;
    const avgSalary = records.length ? Math.round(totalPayroll / records.length) : 0;

    res.json({
      success: true,
      data: {
        totalPayroll,
        paidCount,
        pendingCount,
        avgSalary,
        totalRecords: records.length,
      },
    });
  })
);

// List payroll (Row-level scoped for Viewer)
router.get(
  '/',
  asyncHandler(async (req, res) => {
    const { month, year, status, q } = req.query;
    const query = await getPayrollScopeFilter(req.user);
    if (month) query.month = String(month).trim();
    if (year && !Number.isNaN(Number(year))) query.year = Number(year);
    if (status && status !== 'All' && ALLOWED_PAYMENT_STATUSES.has(status)) {
      query.paymentStatus = status;
    }

    let records = await Payroll.find(query).sort({ createdAt: -1 });
    if (q) {
      const qLower = String(q).toLowerCase();
      records = records.filter(
        (r) =>
          r.employeeName.toLowerCase().includes(qLower) ||
          r.employeeId.toLowerCase().includes(qLower) ||
          r.department.toLowerCase().includes(qLower)
      );
    }
    res.json({ success: true, data: records });
  })
);

// Create payroll (Admin/HR only, whitelisted fields)
router.post(
  '/',
  authorize('Admin', 'HR'),
  asyncHandler(async (req, res) => {
    const { employeeId, employeeName, designation, department, month, year, paymentStatus, paymentMethod, paymentDate, notes } = req.body;

    if (!employeeId || !employeeName || !designation || !department || !month || !year) {
      throw ApiError.badRequest('Missing required payroll fields');
    }

    const base = Math.max(0, Number(req.body.baseSalary) || 0);
    const allow = Math.max(0, Number(req.body.allowances) || 0);
    const deduct = Math.max(0, Number(req.body.deductions) || 0);
    const net = Math.max(0, base + allow - deduct);

    const record = await Payroll.create({
      employeeId: String(employeeId).trim(),
      employeeName: String(employeeName).trim(),
      designation: String(designation).trim(),
      department: String(department).trim(),
      month: String(month).trim(),
      year: Number(year),
      baseSalary: base,
      allowances: allow,
      deductions: deduct,
      netSalary: net,
      paymentStatus: ALLOWED_PAYMENT_STATUSES.has(paymentStatus) ? paymentStatus : 'Pending',
      paymentMethod: ALLOWED_PAYMENT_METHODS.has(paymentMethod) ? paymentMethod : 'Direct Deposit',
      paymentDate: paymentDate ? String(paymentDate).trim() : null,
      notes: notes ? String(notes).trim() : '',
    });

    await AuditLog.create({
      actor: req.user._id,
      action: 'PAYROLL_CREATED',
      entityType: 'Payroll',
      entityId: record._id,
      changes: { employeeId: record.employeeId, month: record.month, year: record.year },
    }).catch(() => {});

    res.status(201).json({ success: true, data: record });
  })
);

// Update status (Admin/HR only, whitelisted fields)
router.patch(
  '/:id/status',
  authorize('Admin', 'HR'),
  asyncHandler(async (req, res) => {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      throw ApiError.badRequest('Invalid payroll record ID');
    }

    const updates = {};
    if (req.body.paymentStatus) {
      if (!ALLOWED_PAYMENT_STATUSES.has(req.body.paymentStatus)) {
        throw ApiError.badRequest('Invalid payment status');
      }
      updates.paymentStatus = req.body.paymentStatus;
    }
    if (req.body.paymentMethod && ALLOWED_PAYMENT_METHODS.has(req.body.paymentMethod)) {
      updates.paymentMethod = req.body.paymentMethod;
    }
    if (req.body.paymentDate !== undefined) {
      updates.paymentDate = req.body.paymentDate ? String(req.body.paymentDate).trim() : null;
    }
    if (req.body.notes !== undefined) {
      updates.notes = String(req.body.notes || '').trim();
    }

    const record = await Payroll.findByIdAndUpdate(req.params.id, updates, { new: true });
    if (!record) {
      throw ApiError.notFound('Payroll record not found');
    }

    await AuditLog.create({
      actor: req.user._id,
      action: 'PAYROLL_UPDATED',
      entityType: 'Payroll',
      entityId: record._id,
      changes: updates,
    }).catch(() => {});

    res.json({ success: true, data: record });
  })
);

// Delete payroll (Admin only)
router.delete(
  '/:id',
  authorize('Admin'),
  asyncHandler(async (req, res) => {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      throw ApiError.badRequest('Invalid payroll record ID');
    }

    const deleted = await Payroll.findByIdAndDelete(req.params.id);
    if (!deleted) {
      throw ApiError.notFound('Payroll record not found');
    }

    await AuditLog.create({
      actor: req.user._id,
      action: 'PAYROLL_DELETED',
      entityType: 'Payroll',
      entityId: req.params.id,
      changes: { employeeId: deleted.employeeId, month: deleted.month, year: deleted.year },
    }).catch(() => {});

    res.json({ success: true, message: 'Payroll record deleted' });
  })
);

export default router;
