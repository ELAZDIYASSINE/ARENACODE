import express from 'express';
import { requireAuth } from '../middleware/auth.js';
import Message from '../models/Message.js';
import Challenge from '../models/Challenge.js';

const router = express.Router();

// List latest messages for a challenge
router.get('/:challengeId', requireAuth, async (req, res) => {
  try {
    const { challengeId } = req.params;
    const challenge = await Challenge.findById(challengeId).select('_id');
    if (!challenge) return res.status(404).json({ error: 'challenge not found' });

    const items = await Message.find({ challenge: challenge._id })
      .sort({ createdAt: -1 })
      .limit(100)
      .select('-__v')
      .lean();

    res.json({ items: items.reverse() });
  } catch (e) {
    console.error('messages:list error', e.message);
    res.status(500).json({ error: 'internal error' });
  }
});

// List latest messages for a named room
router.get('/room/:room', requireAuth, async (req, res) => {
  try {
    const { room } = req.params;
    if (!room) return res.status(400).json({ error: 'room required' });
    const items = await Message.find({ room })
      .sort({ createdAt: -1 })
      .limit(100)
      .select('-__v')
      .lean();
    res.json({ items: items.reverse() });
  } catch (e) {
    console.error('messages:list room error', e.message);
    res.status(500).json({ error: 'internal error' });
  }
});

// Create message
router.post('/', requireAuth, async (req, res) => {
  try {
    const { challengeId, room, content } = req.body || {};
    if ((!challengeId && !room) || !content || !String(content).trim()) {
      return res.status(400).json({ error: 'content and (challengeId or room) required' });
    }

    let challenge = null;
    if (challengeId) {
      challenge = await Challenge.findById(challengeId).select('_id');
      if (!challenge) return res.status(404).json({ error: 'challenge not found' });
    }

    const doc = {
      user: req.user.id,
      username: req.user.username,
      content: String(content).trim(),
    };
    if (challenge) doc.challenge = challenge._id; else doc.room = String(room);

    const msg = await Message.create(doc);

    // Broadcast
    try {
      const io = req.app.get('io');
      const target = challenge ? String(challenge._id) : String(room);
      if (io) io.to(target).emit('chat:created', {
        _id: String(msg._id),
        challenge: challenge ? String(challenge._id) : undefined,
        room: challenge ? undefined : String(room),
        user: String(req.user.id),
        username: req.user.username,
        content: msg.content,
        createdAt: msg.createdAt,
        editedAt: msg.editedAt,
      });
    } catch (_) {}

    res.status(201).json(msg);
  } catch (e) {
    console.error('messages:create error', e.message);
    res.status(500).json({ error: 'internal error' });
  }
});

// Update own message
router.patch('/:id', requireAuth, async (req, res) => {
  try {
    const { id } = req.params;
    const { content } = req.body || {};
    if (!content || !String(content).trim()) return res.status(400).json({ error: 'content required' });

    const msg = await Message.findById(id);
    if (!msg) return res.status(404).json({ error: 'message not found' });
    if (String(msg.user) !== String(req.user.id)) return res.status(403).json({ error: 'forbidden' });

    msg.content = String(content).trim();
    msg.editedAt = new Date();
    await msg.save();

    // Broadcast
    try {
      const io = req.app.get('io');
      const target = msg.challenge ? String(msg.challenge) : String(msg.room);
      if (io) io.to(target).emit('chat:updated', {
        _id: String(msg._id),
        content: msg.content,
        editedAt: msg.editedAt,
      });
    } catch (_) {}

    res.json(msg);
  } catch (e) {
    console.error('messages:update error', e.message);
    res.status(500).json({ error: 'internal error' });
  }
});

// Delete own message
router.delete('/:id', requireAuth, async (req, res) => {
  try {
    const { id } = req.params;
    const msg = await Message.findById(id);
    if (!msg) return res.status(404).json({ error: 'message not found' });
    if (String(msg.user) !== String(req.user.id)) return res.status(403).json({ error: 'forbidden' });

    await Message.deleteOne({ _id: id });

    // Broadcast
    try {
      const io = req.app.get('io');
      const target = msg.challenge ? String(msg.challenge) : String(msg.room);
      if (io) io.to(target).emit('chat:deleted', { _id: String(id) });
    } catch (_) {}

    res.json({ ok: true });
  } catch (e) {
    console.error('messages:delete error', e.message);
    res.status(500).json({ error: 'internal error' });
  }
});

export default router;
