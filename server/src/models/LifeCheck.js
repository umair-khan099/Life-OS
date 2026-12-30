import mongoose from 'mongoose';

const lifeCheckSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true,
    },
    year: { type: Number, default: 2027 },
    scores: {
      type: Map,
      of: Number,
      default: () => new Map(),
    },
    note: { type: String, default: '', maxlength: 600 },
  },
  { timestamps: true }
);

lifeCheckSchema.index({ userId: 1, year: 1 }, { unique: true });

export const LifeCheck = mongoose.model('LifeCheck', lifeCheckSchema);
