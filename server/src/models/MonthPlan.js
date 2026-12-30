import mongoose from 'mongoose';

const monthPlanSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true,
    },
    year: { type: Number, default: 2027, index: true },
    month: { type: Number, required: true, min: 1, max: 12 },
    title: { type: String, required: true, trim: true, maxlength: 140 },
    completed: { type: Boolean, default: false },
    order: { type: Number, default: 0 },
    isSample: { type: Boolean, default: false },
  },
  { timestamps: true }
);

monthPlanSchema.index({ userId: 1, year: 1, month: 1, order: 1 });

export const MonthPlan = mongoose.model('MonthPlan', monthPlanSchema);
