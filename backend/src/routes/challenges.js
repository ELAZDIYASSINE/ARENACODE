import express from 'express';
import Challenge from '../models/Challenge.js';
import { requireAuth } from '../middleware/auth.js';

const router = express.Router();

// List challenges
router.get('/', async (_req, res) => {
  const items = await Challenge.find({}).select('-__v').sort({ createdAt: -1 });
  res.json(items);
});

// Get one by slug
router.get('/:slug', async (req, res) => {
  const item = await Challenge.findOne({ slug: req.params.slug }).select('-__v');
  if (!item) return res.status(404).json({ error: 'not found' });
  res.json(item);
});

// Create (protected - could be admin; for now any auth)
router.post('/', requireAuth, async (req, res) => {
  try {
    const { title, slug, description, difficulty = 'easy', starterCode = {}, testCases = [], constraints = {} } =
      req.body || {};
    if (!title || !slug || !description) return res.status(400).json({ error: 'title, slug, description required' });
    const exists = await Challenge.findOne({ $or: [{ title }, { slug }] });
    if (exists) return res.status(409).json({ error: 'title or slug exists' });
    const created = await Challenge.create({ title, slug, description, difficulty, starterCode, testCases, constraints });
    res.status(201).json(created);
  } catch (e) {
    console.error('create challenge error', e);
    res.status(500).json({ error: 'internal error' });
  }
});

export default router;
