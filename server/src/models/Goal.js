import mongoose from 'mongoose';

const milestoneSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true, maxlength: 140 },
    completed: { type: Boolean, default: false },
  },
  { _id: true }
);

const goalSchema = new mongoose.Schema(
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
    category: {
      type: String,
      default: 'Work',
      trim: true,
      maxlength: 40,
    },
    description: {
      type: String,
      default: '',
      maxlength: 600,
    },
    doneDefinition: {
      type: String,
      default: '',
      maxlength: 300,
    },
    nextStep: {
      type: String,
      default: '',
      maxlength: 200,
    },
    quarter: {
      type: String,
      enum: ['Q1', 'Q2', 'Q3', 'Q4', 'ALL'],
      default: 'Q1',
    },
    artwork: {
      type: String,
      enum: ['rocket', 'chart', 'mountain', 'compass', 'trophy', 'sunrise', 'spark', 'book'],
      default: 'rocket',
    },
    progress: {
      type: Number,
      default: 0,
      min: 0,
      max: 100,
    },
    milestones: {
      type: [milestoneSchema],
      default: [],
    },
    status: {
      type: String,
      enum: ['active', 'completed', 'paused'],
      default: 'active',
    },
    order: {
      type: Number,
      default: 0,
    },
    isSample: {
      type: Boolean,
      default: false,
    },
  },
  { timestamps: true }
);

goalSchema.index({ userId: 1, quarter: 1, order: 1 });

export const Goal = mongoose.model('Goal', goalSchema);
