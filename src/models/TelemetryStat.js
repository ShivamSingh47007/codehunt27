import mongoose from 'mongoose';

// One document per counter, e.g. { key: 'unstop_clicks', count: 1284 }.
const TelemetryStatSchema = new mongoose.Schema(
  {
    key: { type: String, required: true, unique: true, trim: true },
    count: { type: Number, default: 0, min: 0 },
    meta: { type: mongoose.Schema.Types.Mixed, default: {} },
  },
  { timestamps: true }
);

export default mongoose.models.TelemetryStat || mongoose.model('TelemetryStat', TelemetryStatSchema);
