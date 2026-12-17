import { Router } from 'express';
import mongoose from 'mongoose';
import { Announcement } from '../models/Announcement.js';
import { AuditLog } from '../models/AuditLog.js';
import { authenticate } from '../middleware/authenticate.js';
import { authorize } from '../middleware/authorize.js';
import { asyncHandler } from '../utils/asyncHandler.js';
import { ApiError } from '../utils/ApiError.js';

const router = Router();

router.use(authenticate);

// List announcements (Visible to all authenticated employees)
router.get(
  '/',
  asyncHandler(async (req, res) => {
    const { category, q } = req.query;
    const query = {};
    if (category && category !== 'All') {
      query.category = String(category).trim();
    }

    let items = await Announcement.find(query).sort({ isPinned: -1, createdAt: -1 });
    if (q) {
      const qLower = String(q).toLowerCase();
      items = items.filter(
        (a) => a.title.toLowerCase().includes(qLower) || a.content.toLowerCase().includes(qLower)
      );
    }
    res.json({ success: true, data: items });
  })
);

// Create announcement (Admin & HR only, whitelisted fields & server-enforced author)
router.post(
  '/',
  authorize('Admin', 'HR'),
  asyncHandler(async (req, res) => {
    const { title, content, category, isPinned } = req.body;
    if (!title || !content) {
      throw ApiError.badRequest('Title and content are required');
    }

    const announcement = await Announcement.create({
      title: String(title).trim(),
      content: String(content).trim(),
      category: category ? String(category).trim() : 'General',
      isPinned: Boolean(isPinned),
      author: req.user.name,
    });

    await AuditLog.create({
      actor: req.user._id,
      action: 'ANNOUNCEMENT_CREATED',
      entityType: 'Announcement',
      entityId: announcement._id,
      changes: { title: announcement.title },
    }).catch(() => {});

    res.status(201).json({ success: true, data: announcement });
  })
);

// Delete announcement (Admin & HR only)
router.delete(
  '/:id',
  authorize('Admin', 'HR'),
  asyncHandler(async (req, res) => {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      throw ApiError.badRequest('Invalid announcement ID');
    }

    const deleted = await Announcement.findByIdAndDelete(req.params.id);
    if (!deleted) {
      throw ApiError.notFound('Announcement not found');
    }

    await AuditLog.create({
      actor: req.user._id,
      action: 'ANNOUNCEMENT_DELETED',
      entityType: 'Announcement',
      entityId: req.params.id,
      changes: { title: deleted.title },
    }).catch(() => {});

    res.json({ success: true, message: 'Announcement deleted' });
  })
);

export default router;
