import mongoose from 'mongoose';

const visionItemSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true,
    },
    type: {
      type: String,
      enum: ['quote', 'affirmation', 'image'],
      default: 'affirmation',
    },
    title: { type: String, required: true, trim: true, maxlength: 100 },
    content: { type: String, default: '', maxlength: 400 },
    imageUrl: { type: String, default: '', maxlength: 500 },
    tag: { type: String, default: '2027', trim: true, maxlength: 40 },
    order: { type: Number, default: 0 },
    isSample: { type: Boolean, default: false },
  },
  { timestamps: true }
);

visionItemSchema.index({ userId: 1, order: 1 });

export const VisionItem = mongoose.model('VisionItem', visionItemSchema);
