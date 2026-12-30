import mongoose from 'mongoose';

const importantDateSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true,
    },
    date: {
      type: String,
      required: true,
      match: /^\d{4}-\d{2}-\d{2}$/,
    },
    title: { type: String, required: true, trim: true, maxlength: 140 },
    category: {
      type: String,
      enum: ['birthday', 'anniversary', 'renewal', 'holiday', 'event'],
      default: 'event',
    },
    notes: { type: String, default: '', maxlength: 300 },
    isSample: { type: Boolean, default: false },
  },
  { timestamps: true }
);

importantDateSchema.index({ userId: 1, date: 1 });

export const ImportantDate = mongoose.model('ImportantDate', importantDateSchema);
