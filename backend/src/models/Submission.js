import mongoose from 'mongoose';

const SubmissionSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    challenge: { type: mongoose.Schema.Types.ObjectId, ref: 'Challenge', required: true },
    language: { type: String, enum: ['python', 'javascript'], required: true },
    code: { type: String, required: true },
    passed: { type: Boolean, default: false },
    totalTests: { type: Number, default: 0 },
    passedTests: { type: Number, default: 0 },
    timeMs: { type: Number, default: 0 },
    memoryKb: { type: Number, default: 0 },
    score: { type: Number, default: 0 },
  },
  { timestamps: true }
);

export default mongoose.model('Submission', SubmissionSchema);
