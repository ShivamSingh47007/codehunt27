import mongoose from 'mongoose';

const ScheduleItemSchema = new mongoose.Schema(
  {
    code: { type: String, required: true, unique: true },
    session: { type: String, required: true },
    kind: { type: String, enum: ['practice', 'qualifying', 'sprint', 'race'], required: true },
    startsAt: { type: Date, required: true },
    endsAt: { type: Date, required: true },
    durationLabel: { type: String, default: '' },
    format: { type: String, required: true },
    location: { type: String, default: '' },
    order: { type: Number, default: 0 },
  },
  { timestamps: true }
);

export default mongoose.models.ScheduleItem || mongoose.model('ScheduleItem', ScheduleItemSchema);
