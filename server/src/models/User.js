import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';
import { ALLOWED_THEMES, DEFAULT_LIFE_AREAS } from '../utils/presets2027.js';

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Name is required'],
      trim: true,
      maxlength: 80,
    },
    email: {
      type: String,
      required: [true, 'Email is required'],
      unique: true,
      lowercase: true,
      trim: true,
      index: true,
    },
    password: {
      type: String,
      required: [true, 'Password is required'],
      minlength: 6,
      select: false,
    },
    wordForYear: {
      type: String,
      default: 'RISE',
      trim: true,
      maxlength: 30,
    },
    yearLine: {
      type: String,
      default: '2027 is my year',
      trim: true,
      maxlength: 120,
    },
    theme: {
      type: String,
      enum: ALLOWED_THEMES,
      default: 'lime',
    },
    targets: {
      waterGlasses: { type: Number, default: 8, min: 1, max: 24 },
      sleepHours: { type: Number, default: 8, min: 4, max: 14 },
      readingPages: { type: Number, default: 20, min: 1, max: 200 },
      trainingDaysPerWeek: { type: Number, default: 5, min: 1, max: 7 },
    },
    lifeAreas: {
      type: [String],
      default: () => DEFAULT_LIFE_AREAS.slice(0, 6),
    },
    manifestWords: {
      type: [String],
      default: () => ['MONEY', 'GROWTH', 'TRIPS', 'PEACE', 'HEALTH', 'FOCUS'],
    },
    customWords: {
      type: [String],
      default: () => [],
    },
    futureLetter: {
      content: { type: String, default: '' },
      sealed: { type: Boolean, default: false },
      openDate: { type: String, default: '2027-12-31' },
      updatedAt: { type: Date, default: null },
    },
    currency: {
      type: String,
      default: 'USD',
      maxlength: 6,
    },
    sampleDataEnabled: {
      type: Boolean,
      default: false,
    },
    onboardingCompleted: {
      type: Boolean,
      default: false,
    },
  },
  { timestamps: true }
);

userSchema.pre('save', async function hashPassword(next) {
  if (!this.isModified('password')) return next();
  const salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password, salt);
  next();
});

userSchema.methods.comparePassword = async function comparePassword(candidate) {
  return bcrypt.compare(candidate, this.password);
};

userSchema.methods.toSafeJSON = function toSafeJSON() {
  return {
    id: this._id.toString(),
    name: this.name,
    email: this.email,
    wordForYear: this.wordForYear,
    yearLine: this.yearLine,
    theme: this.theme,
    targets: this.targets,
    lifeAreas: this.lifeAreas,
    manifestWords: this.manifestWords,
    customWords: this.customWords,
    futureLetter: this.futureLetter,
    currency: this.currency,
    sampleDataEnabled: this.sampleDataEnabled,
    onboardingCompleted: this.onboardingCompleted,
    createdAt: this.createdAt,
  };
};

export const User = mongoose.model('User', userSchema);
