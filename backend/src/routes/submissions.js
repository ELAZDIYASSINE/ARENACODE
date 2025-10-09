import express from 'express';
import axios from 'axios';
import { requireAuth } from '../middleware/auth.js';
import Challenge from '../models/Challenge.js';
import Submission from '../models/Submission.js';
import rateLimit from 'express-rate-limit';

const router = express.Router();
const SANDBOX_BASE = process.env.SANDBOX_BASE || 'http://sandbox:7070';

const subLimiter = rateLimit({ windowMs: 60 * 1000, max: 30 });
router.use(subLimiter);

router.post('/', requireAuth, async (req, res) => {
  try {
    const { challengeId, language, code } = req.body || {};
    if (!challengeId || !language || !code) {
      return res.status(400).json({ error: 'challengeId, language, code required' });
    }

    const challenge = await Challenge.findById(challengeId);
    if (!challenge) return res.status(404).json({ error: 'challenge not found' });

    const tests = challenge.testCases || [];
    let passed = 0;
    let totalTime = 0;
    let totalMem = 0;
    const results = [];

    async function runWithRetry(payload, attempts = 3) {
      let lastErr;
      for (let i = 0; i < attempts; i++) {
        try {
          return await axios.post(`${SANDBOX_BASE}/execute`, payload, { timeout: 6000 });
        } catch (e) {
          lastErr = e;
          await new Promise(r => setTimeout(r, 250 * (i + 1)));
        }
      }
      throw lastErr;
    }
    for (const [i, t] of tests.entries()) {
      const input = t.input ?? '';
      const expected = String(t.output ?? '');
      const { data } = await runWithRetry({ language, code, input });
      const actual = String((data.stdout ?? '').trim());
      if (actual === expected.trim()) passed += 1;
      totalTime += Number(data.timeMs || 0);
      totalMem += Number(data.memoryKb || 0);
      results.push({ index: i, input, expected, actual, passed: actual === expected.trim(), timeMs: Number(data.timeMs || 0) });
    }

    const total = tests.length;
    const ok = passed === total && total > 0;
    // Scoring: only award if all tests pass; no partial credit
    const score = ok ? Math.max(0, Math.round(100 - totalTime / 50 - totalMem / 1000)) : 0;

    const sub = await Submission.create({
      user: req.user.id,
      challenge: challenge._id,
      language,
      code,
      passed: ok,
      totalTests: total,
      passedTests: passed,
      timeMs: totalTime,
      memoryKb: totalMem,
      score,
    });

    // Emit leaderboard update
    try {
      const io = req.app.get('io');
      if (io) io.emit('leaderboard:update', { userId: req.user.id, challengeId: String(challenge._id), score });
    } catch (_) {}

    res.status(201).json({
      submissionId: sub._id,
      passed: ok,
      passedTests: passed,
      totalTests: total,
      timeMs: totalTime,
      memoryKb: totalMem,
      score,
      ok,
      results,
    });
  } catch (e) {
    console.error('submit error', e.message);
    res.status(500).json({ error: 'internal error' });
  }
});

router.get('/mine', requireAuth, async (req, res) => {
  const items = await Submission.find({ user: req.user.id })
    .sort({ createdAt: -1 })
    .limit(50)
    .select('-__v')
    .populate('challenge', 'title slug');
  res.json(items);
});

export default router;
