import mongoose from 'mongoose';

const dailyLogSchema = new mongoose.Schema(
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
    waterGlasses: {
      type: Number,
      default: 0,
      min: 0,
      max: 30,
    },
    sleepHours: {
      type: Number,
      default: 0,
      min: 0,
      max: 24,
    },
    sleepQuality: {
      type: Number,
      default: 0,
      min: 0,
      max: 5,
    },
    trainingDone: {
      type: Boolean,
      default: false,
    },
    readingPages: {
      type: Number,
      default: 0,
      min: 0,
      max: 500,
    },
    mood: {
      type: String,
      enum: ['', 'great', 'good', 'okay', 'tired', 'rough'],
      default: '',
    },
    reflection: {
      type: String,
      default: '',
      maxlength: 1000,
    },
    closedAt: {
      type: Date,
      default: null,
    },
    isSample: {
      type: Boolean,
      default: false,
    },
  },
  { timestamps: true }
);

dailyLogSchema.index({ userId: 1, date: 1 }, { unique: true });

export const DailyLog = mongoose.model('DailyLog', dailyLogSchema);
