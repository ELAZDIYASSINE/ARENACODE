import mongoose from 'mongoose';

const TestCaseSchema = new mongoose.Schema(
  {
    input: { type: String, default: '' },
    output: { type: String, required: true },
    hidden: { type: Boolean, default: true },
  },
  { _id: false }
);

const ChallengeSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, unique: true },
    slug: { type: String, required: true, unique: true },
    difficulty: { type: String, enum: ['easy', 'medium', 'hard'], default: 'easy' },
    description: { type: String, required: true },
    starterCode: {
      python: { type: String, default: '' },
      javascript: { type: String, default: '' },
    },
    testCases: { type: [TestCaseSchema], default: [] },
    constraints: { type: Object, default: {} },
  },
  { timestamps: true }
);

export default mongoose.model('Challenge', ChallengeSchema);
