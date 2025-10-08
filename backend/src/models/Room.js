import mongoose from 'mongoose';

const RoomSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, unique: true },
    challenge: { type: mongoose.Schema.Types.ObjectId, ref: 'Challenge' },
    participants: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }],
    status: { type: String, enum: ['waiting', 'active', 'finished'], default: 'waiting' },
  },
  { timestamps: true }
);

export default mongoose.model('Room', RoomSchema);
