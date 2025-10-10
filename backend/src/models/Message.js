import mongoose from 'mongoose';

const MessageSchema = new mongoose.Schema(
  {
    // Either challenge or room
    challenge: { type: mongoose.Schema.Types.ObjectId, ref: 'Challenge', required: false, index: true },
    room: { type: String, required: false, index: true },
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
    username: { type: String, required: true },
    content: { type: String, required: true, trim: true, maxlength: 2000 },
    editedAt: { type: Date, default: null },
  },
  { timestamps: true }
);

export default mongoose.model('Message', MessageSchema);
