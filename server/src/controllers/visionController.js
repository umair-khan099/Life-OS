import { Goal } from '../models/Goal.js';
import { SavingsJar } from '../models/SavingsJar.js';
import { TravelPlace } from '../models/TravelPlace.js';
import { VisionItem } from '../models/VisionItem.js';
import { User } from '../models/User.js';
import { ApiError } from '../utils/ApiError.js';
import { asyncHandler } from '../utils/asyncHandler.js';
import { DEFAULT_MANIFEST_WORDS } from '../utils/presets2027.js';

export const getVisionOverview = asyncHandler(async (req, res) => {
  const [goals, jars, places, boardItems] = await Promise.all([
    Goal.find({ userId: req.userId }).sort({ order: 1, createdAt: 1 }).lean(),
    SavingsJar.find({ userId: req.userId }).sort({ order: 1, createdAt: 1 }).lean(),
    TravelPlace.find({ userId: req.userId }).sort({ createdAt: -1 }).lean(),
    VisionItem.find({ userId: req.userId }).sort({ order: 1, createdAt: 1 }).lean(),
  ]);

  res.json({
    success: true,
    data: {
      goals,
      jars,
      places,
      boardItems,
      manifestWords: req.user.manifestWords || [],
      customWords: req.user.customWords || [],
      wordPool: DEFAULT_MANIFEST_WORDS,
      futureLetter: req.user.futureLetter || { content: '', sealed: false, openDate: '2027-12-31' },
      currency: req.user.currency || 'USD',
    },
  });
});

// Manifest Words
export const updateManifestWords = asyncHandler(async (req, res) => {
  const user = await User.findByIdAndUpdate(
    req.userId,
    {
      $set: {
        manifestWords: req.body.manifestWords,
        ...(req.body.customWords !== undefined ? { customWords: req.body.customWords } : {}),
      },
    },
    { new: true }
  );

  res.json({
    success: true,
    data: {
      manifestWords: user.manifestWords,
      customWords: user.customWords,
    },
  });
});

// Future Letter
export const updateFutureLetter = asyncHandler(async (req, res) => {
  const user = await User.findByIdAndUpdate(
    req.userId,
    {
      $set: {
        futureLetter: {
          content: req.body.content ?? req.user.futureLetter?.content ?? '',
          sealed: Boolean(req.body.sealed),
          openDate: req.body.openDate || '2027-12-31',
          updatedAt: new Date(),
        },
      },
    },
    { new: true }
  );

  res.json({ success: true, data: user.futureLetter });
});

// Savings Jars
export const createSavingsJar = asyncHandler(async (req, res) => {
  const count = await SavingsJar.countDocuments({ userId: req.userId });
  const jar = await SavingsJar.create({
    userId: req.userId,
    title: req.body.title,
    targetAmount: req.body.targetAmount,
    currentAmount: req.body.currentAmount || 0,
    notes: req.body.notes || '',
    order: count,
  });
  res.status(201).json({ success: true, data: jar });
});

export const updateSavingsJar = asyncHandler(async (req, res) => {
  const jar = await SavingsJar.findOne({ _id: req.params.id, userId: req.userId });
  if (!jar) throw new ApiError(404, 'Savings jar not found.');

  if (req.body.title !== undefined) jar.title = req.body.title;
  if (req.body.targetAmount !== undefined) jar.targetAmount = req.body.targetAmount;
  if (req.body.currentAmount !== undefined) jar.currentAmount = Math.max(0, req.body.currentAmount);
  if (req.body.delta !== undefined) {
    jar.currentAmount = Math.max(0, jar.currentAmount + Number(req.body.delta));
  }
  if (req.body.notes !== undefined) jar.notes = req.body.notes;

  await jar.save();
  res.json({ success: true, data: jar });
});

export const deleteSavingsJar = asyncHandler(async (req, res) => {
  const deleted = await SavingsJar.findOneAndDelete({ _id: req.params.id, userId: req.userId });
  if (!deleted) throw new ApiError(404, 'Savings jar not found.');
  res.json({ success: true, message: 'Savings jar deleted.' });
});

// Travel Bucket List
export const createTravelPlace = asyncHandler(async (req, res) => {
  const place = await TravelPlace.create({
    userId: req.userId,
    name: req.body.name,
    country: req.body.country || '',
    region: req.body.region || 'Asia',
    status: req.body.status || 'dreaming',
    targetSeason: req.body.targetSeason || '',
    notes: req.body.notes || '',
  });
  res.status(201).json({ success: true, data: place });
});

export const updateTravelPlace = asyncHandler(async (req, res) => {
  const updates = {};
  for (const field of ['name', 'country', 'region', 'status', 'targetSeason', 'notes']) {
    if (req.body[field] !== undefined) updates[field] = req.body[field];
  }
  const place = await TravelPlace.findOneAndUpdate(
    { _id: req.params.id, userId: req.userId },
    { $set: updates },
    { new: true, runValidators: true }
  ).lean();
  if (!place) throw new ApiError(404, 'Place not found.');
  res.json({ success: true, data: place });
});

export const deleteTravelPlace = asyncHandler(async (req, res) => {
  const deleted = await TravelPlace.findOneAndDelete({ _id: req.params.id, userId: req.userId });
  if (!deleted) throw new ApiError(404, 'Place not found.');
  res.json({ success: true, message: 'Place removed.' });
});

// Vision Board Items
export const createVisionItem = asyncHandler(async (req, res) => {
  const count = await VisionItem.countDocuments({ userId: req.userId });
  const item = await VisionItem.create({
    userId: req.userId,
    type: req.body.type || 'affirmation',
    title: req.body.title,
    content: req.body.content || '',
    imageUrl: req.body.imageUrl || '',
    tag: req.body.tag || '2027',
    order: count,
  });
  res.status(201).json({ success: true, data: item });
});

export const deleteVisionItem = asyncHandler(async (req, res) => {
  const deleted = await VisionItem.findOneAndDelete({ _id: req.params.id, userId: req.userId });
  if (!deleted) throw new ApiError(404, 'Vision card not found.');
  res.json({ success: true, message: 'Vision card deleted.' });
});
