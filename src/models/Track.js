import mongoose from 'mongoose';

const TrackSchema = new mongoose.Schema(
  {
    slug: { type: String, required: true, unique: true, trim: true },
    code: { type: String, required: true },
    name: { type: String, required: true },
    circuit: { type: String, required: true },
    domain: { type: String, required: true },
    description: { type: String, required: true },
    difficulty: { type: String, enum: ['Easy', 'Medium', 'Hard', 'Extreme'], default: 'Medium' },
    difficultyLevel: { type: Number, min: 1, max: 5, default: 3 },
    teamSize: { type: String, required: true },
    prizePool: { type: String, required: true },
    laps: { type: Number, default: 3 },
    stack: { type: [String], default: [] },
    accent: { type: String, default: '#E10600' },
    order: { type: Number, default: 0 },
  },
  { timestamps: true }
);

export default mongoose.models.Track || mongoose.model('Track', TrackSchema);
