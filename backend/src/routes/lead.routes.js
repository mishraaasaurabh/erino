import { Router } from 'express';
import Lead from '../models/Lead.js';
import { requireAuth } from '../middleware/auth.js';
import { buildLeadQuery } from '../utils/filters.js';

const router = Router();
router.use(requireAuth);

// Create
router.post('/', async (req, res, next) => {
  try {
    const lead = await Lead.create(req.body);
    return res.status(201).json(lead);
  } catch (e) { next(e); }
});

// List with pagination + filters
router.get('/', async (req, res, next) => {
  try {
    const page = Math.max(1, parseInt(req.query.page) || 1);
    const limit = Math.min(100, parseInt(req.query.limit) || 20);
    const where = buildLeadQuery(req.query);

    const [data, total] = await Promise.all([
      Lead.find(where).select(" -created_at ").sort({ created_at: -1 }).skip((page - 1) * limit).limit(limit),
      Lead.countDocuments(where)
    ]);

    return res.status(200).json({
      data, page, limit, total, totalPages: Math.ceil(total / limit)
    });
  } catch (e) { next(e); }
});

// Single
router.get('/:id', async (req, res, next) => {
  try {
    // console.log(req.params.id)
    const lead = await Lead.findById(req.params.id);
    if (!lead) return res.status(404).json({ message: 'Lead not found' });
    return res.status(200).json(lead);
  } catch (e) { next(e); }
});

// Update
router.put('/:id', async (req, res, next) => {
  try {
    const lead = await Lead.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    if (!lead) return res.status(404).json({ message: 'Lead not found' });
    return res.status(200).json(lead);
  } catch (e) { next(e); }
});

// Delete
router.delete('/:id', async (req, res, next) => {
  try {
    const lead = await Lead.findByIdAndDelete(req.params.id);
    if (!lead) return res.status(404).json({ message: 'Lead not found' });
    return res.status(200).json({ success: true });
  } catch (e) { next(e); }
});

export default router;
