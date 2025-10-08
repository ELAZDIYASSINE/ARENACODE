import express from 'express';
import Submission from '../models/Submission.js';
import User from '../models/User.js';

const router = express.Router();

// GET /api/leaderboard - Top users by total score
router.get('/', async (_req, res) => {
  try {
    // Aggregate total score per user
    const agg = await Submission.aggregate([
      { $group: { _id: '$user', totalScore: { $sum: '$score' }, submissions: { $sum: 1 } } },
      { $sort: { totalScore: -1 } },
      { $limit: 100 },
    ]);

    // Fetch user profiles for names
    const userIds = agg.map(a => a._id).filter(Boolean);
    const users = await User.find({ _id: { $in: userIds } }).select('username email rating').lean();
    const userMap = new Map(users.map(u => [String(u._id), u]));

    const results = agg.map(a => {
      const u = userMap.get(String(a._id));
      return {
        userId: String(a._id),
        username: u?.username || 'unknown',
        rating: u?.rating ?? 0,
        totalScore: a.totalScore || 0,
        submissions: a.submissions || 0,
      };
    });

    res.json({ items: results });
  } catch (e) {
    console.error('leaderboard error', e.message);
    res.status(500).json({ error: 'internal error' });
  }
});

export default router;
