import mongoose from 'mongoose';

const savingsJarSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true,
    },
    title: { type: String, required: true, trim: true, maxlength: 100 },
    targetAmount: { type: Number, required: true, min: 1 },
    currentAmount: { type: Number, default: 0, min: 0 },
    notes: { type: String, default: '', maxlength: 250 },
    order: { type: Number, default: 0 },
    isSample: { type: Boolean, default: false },
  },
  { timestamps: true }
);

savingsJarSchema.index({ userId: 1, order: 1 });

export const SavingsJar = mongoose.model('SavingsJar', savingsJarSchema);
