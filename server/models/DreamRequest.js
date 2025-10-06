import mongoose from 'mongoose';

const DreamRequestSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  theme: { type: String, required: true },
  details: { type: String },
  status: { type: String, default: 'Scheduled' },
  rating: { type: Number, min: 1, max: 5 },
  journal: { type: String },
  createdAt: { type: Date, default: Date.now },
  deliveredAt: { type: Date },
  dreamReport: {
    summary: String,
    dominantEmotion: String,
    colorPalette: [String],
    clarityScore: Number,
  }
});

export default mongoose.model('DreamRequest', DreamRequestSchema);