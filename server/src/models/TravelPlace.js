import mongoose from 'mongoose';

const travelPlaceSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true,
    },
    name: { type: String, required: true, trim: true, maxlength: 100 },
    country: { type: String, default: '', trim: true, maxlength: 80 },
    region: { type: String, default: 'Asia', trim: true, maxlength: 60 },
    status: {
      type: String,
      enum: ['dreaming', 'planned', 'visited'],
      default: 'dreaming',
    },
    targetSeason: { type: String, default: '', trim: true, maxlength: 60 },
    notes: { type: String, default: '', maxlength: 300 },
    isSample: { type: Boolean, default: false },
  },
  { timestamps: true }
);

travelPlaceSchema.index({ userId: 1, status: 1 });

export const TravelPlace = mongoose.model('TravelPlace', travelPlaceSchema);
