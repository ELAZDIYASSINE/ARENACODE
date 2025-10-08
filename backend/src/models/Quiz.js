import mongoose from 'mongoose'

const ChoiceSchema = new mongoose.Schema({
  text: { type: String, required: true }
}, { _id: false })

const QuestionSchema = new mongoose.Schema({
  language: { type: String, enum: ['javascript', 'python'], required: true },
  snippet: { type: String, required: true },
  choices: { type: [ChoiceSchema], required: true, validate: v => v.length >= 2 },
  answerIndex: { type: Number, required: true },
  explanation: { type: String }
}, { _id: true })

const QuizSchema = new mongoose.Schema({
  title: { type: String, required: true },
  slug: { type: String, required: true, unique: true },
  difficulty: { type: String, enum: ['easy', 'medium', 'hard'], default: 'easy' },
  description: { type: String },
  questions: { type: [QuestionSchema], default: [] },
}, { timestamps: true })

export default mongoose.model('Quiz', QuizSchema)
