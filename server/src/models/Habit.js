import mongoose from 'mongoose';

const habitSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true,
    },
    title: {
      type: String,
      required: true,
      trim: true,
      maxlength: 120,
    },
    cue: {
      type: String,
      default: '',
      trim: true,
      maxlength: 120,
    },
    completedDates: {
      type: [String],
      default: [],
    },
    order: {
      type: Number,
      default: 0,
    },
    archived: {
      type: Boolean,
      default: false,
    },
    isSample: {
      type: Boolean,
      default: false,
    },
  },
  { timestamps: true }
);

habitSchema.index({ userId: 1, archived: 1, order: 1 });

export const Habit = mongoose.model('Habit', habitSchema);
