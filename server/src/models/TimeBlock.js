import mongoose from 'mongoose';

const timeBlockSchema = new mongoose.Schema(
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
    startMinutes: {
      type: Number,
      required: true,
      min: 0,
      max: 1410,
    },
    durationMinutes: {
      type: Number,
      required: true,
      min: 30,
      max: 720,
    },
    title: {
      type: String,
      required: true,
      trim: true,
      maxlength: 120,
    },
    category: {
      type: String,
      enum: ['Work', 'Health', 'Personal', 'Meeting'],
      default: 'Work',
    },
    notes: {
      type: String,
      default: '',
      maxlength: 500,
    },
    isSample: {
      type: Boolean,
      default: false,
    },
  },
  { timestamps: true }
);

timeBlockSchema.index({ userId: 1, date: 1, startMinutes: 1 });

export const TimeBlock = mongoose.model('TimeBlock', timeBlockSchema);
