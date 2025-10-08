import express from 'express';
import User from '../models/User.js';
import { signToken } from '../lib/jwt.js';
import rateLimit from 'express-rate-limit';

const router = express.Router();

const authLimiter = rateLimit({ windowMs: 60 * 1000, max: 20 });
router.use(authLimiter);

router.post('/register', async (req, res) => {
  try {
    const { username, email, password } = req.body || {};
    if (!username || !email || !password) {
      return res.status(400).json({ error: 'username, email, password required' });
    }
    const exists = await User.findOne({ $or: [{ username }, { email }] });
    if (exists) return res.status(409).json({ error: 'username or email already exists' });

    const passwordHash = await User.hashPassword(password);
    const user = await User.create({ username, email, passwordHash });
    const token = signToken({ id: user._id, username: user.username });
    return res.status(201).json({ token, user: { id: user._id, username, email, rating: user.rating } });
  } catch (e) {
    console.error('register error', e);
    return res.status(500).json({ error: 'internal error' });
  }
});

router.post('/login', async (req, res) => {
  try {
    const { usernameOrEmail, password } = req.body || {};
    if (!usernameOrEmail || !password) {
      return res.status(400).json({ error: 'usernameOrEmail and password required' });
    }
    const user = await User.findOne({ $or: [{ username: usernameOrEmail }, { email: usernameOrEmail }] });
    if (!user) return res.status(401).json({ error: 'invalid credentials' });
    const ok = await user.comparePassword(password);
    if (!ok) return res.status(401).json({ error: 'invalid credentials' });
    const token = signToken({ id: user._id, username: user.username });
    return res.json({ token, user: { id: user._id, username: user.username, email: user.email, rating: user.rating } });
  } catch (e) {
    console.error('login error', e);
    return res.status(500).json({ error: 'internal error' });
  }
});

export default router;
