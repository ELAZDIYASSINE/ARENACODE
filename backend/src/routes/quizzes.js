import express from 'express'
import Quiz from '../models/Quiz.js'
import mongoose from 'mongoose'
import { requireAuth } from '../middleware/auth.js'

const router = express.Router()

// List quizzes (basic fields), optional filter by language
router.get('/', async (req, res) => {
  const { language } = req.query || {}
  const q = {}
  if (language && ['javascript','python'].includes(String(language))) {
    q['questions.language'] = String(language)
  }
  const items = await Quiz.find(q, { title: 1, slug: 1, difficulty: 1, description: 1, createdAt: 1 }).sort({ createdAt: -1 })
  res.json(items)
})

// Get quiz by slug (hide answerIndex)
router.get('/:slug', async (req, res) => {
  const q = await Quiz.findOne({ slug: req.params.slug })
  if (!q) return res.status(404).json({ error: 'quiz not found' })
  const safe = q.toObject()
  if (Array.isArray(safe.questions)) {
    safe.questions = safe.questions.map(({ _id, language, snippet, choices, explanation }) => ({ _id, language, snippet, choices, explanation: undefined }))
  }
  res.json(safe)
})

// Submit answers and score
router.post('/:id/submit', requireAuth, async (req, res) => {
  const { id } = req.params
  const { answers } = req.body || {}
  if (!Array.isArray(answers)) return res.status(400).json({ error: 'answers array required' })
  if (!mongoose.isValidObjectId(id)) return res.status(400).json({ error: 'invalid id' })
  const q = await Quiz.findById(id)
  if (!q) return res.status(404).json({ error: 'quiz not found' })

  const total = q.questions.length
  let correct = 0
  const results = []
  for (let i = 0; i < total; i++){
    const userIdx = answers[i]
    const ok = Number(userIdx) === q.questions[i].answerIndex
    if (ok) correct++
    results.push({ index: i, correct: ok, answerIndex: q.questions[i].answerIndex })
  }
  const score = correct

  res.json({ total, correct, score, results })
})

export default router
