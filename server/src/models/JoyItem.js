import mongoose from 'mongoose';

const joyItemSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true,
    },
    title: { type: String, required: true, trim: true, maxlength: 140 },
    completed: { type: Boolean, default: false },
    order: { type: Number, default: 0 },
    isSample: { type: Boolean, default: false },
  },
  { timestamps: true }
);

joyItemSchema.index({ userId: 1, order: 1 });

export const JoyItem = mongoose.model('JoyItem', joyItemSchema);
