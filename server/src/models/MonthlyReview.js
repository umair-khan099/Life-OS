import mongoose from 'mongoose';

const goalSnapshotSchema = new mongoose.Schema(
  {
    goalId: { type: mongoose.Schema.Types.ObjectId, ref: 'Goal', required: true },
    title: { type: String, required: true },
    progress: { type: Number, min: 0, max: 100, default: 0 },
  },
  { _id: false }
);

const monthlyReviewSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true,
    },
    year: { type: Number, default: 2027 },
    month: { type: Number, required: true, min: 1, max: 12 },
    goalSnapshots: { type: [goalSnapshotSchema], default: [] },
    wentWell: { type: String, default: '', maxlength: 1500 },
    gotInTheWay: { type: String, default: '', maxlength: 1500 },
    changesNext: { type: String, default: '', maxlength: 1500 },
    completedAt: { type: Date, default: Date.now },
    isSample: { type: Boolean, default: false },
  },
  { timestamps: true }
);

monthlyReviewSchema.index({ userId: 1, year: 1, month: 1 }, { unique: true });

export const MonthlyReview = mongoose.model('MonthlyReview', monthlyReviewSchema);
