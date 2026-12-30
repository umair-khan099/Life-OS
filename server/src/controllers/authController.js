import { User } from '../models/User.js';
import { ApiError } from '../utils/ApiError.js';
import { asyncHandler } from '../utils/asyncHandler.js';
import { clearAuthCookie, setAuthCookie, signAuthToken } from '../services/authService.js';
import { seedSampleDataForUser } from '../services/sampleDataService.js';

export const register = asyncHandler(async (req, res) => {
  const { name, email, password, wordForYear, yearLine, seedSample } = req.body;

  const existing = await User.findOne({ email: email.toLowerCase() });
  if (existing) {
    throw new ApiError(409, 'An account with this email already exists.');
  }

  const user = await User.create({
    name,
    email: email.toLowerCase(),
    password,
    wordForYear: wordForYear || 'RISE',
    yearLine: yearLine || '2027 is my year',
    sampleDataEnabled: Boolean(seedSample),
  });

  if (seedSample) {
    await seedSampleDataForUser(user._id);
  }

  const token = signAuthToken(user._id);
  setAuthCookie(res, token);

  res.status(201).json({
    success: true,
    user: user.toSafeJSON(),
  });
});

export const login = asyncHandler(async (req, res) => {
  const { email, password } = req.body;

  const user = await User.findOne({ email: email.toLowerCase() }).select('+password');
  if (!user) {
    throw new ApiError(401, 'Invalid email or password.');
  }

  const matches = await user.comparePassword(password);
  if (!matches) {
    throw new ApiError(401, 'Invalid email or password.');
  }

  const token = signAuthToken(user._id);
  setAuthCookie(res, token);

  res.json({
    success: true,
    user: user.toSafeJSON(),
  });
});

export const logout = asyncHandler(async (_req, res) => {
  clearAuthCookie(res);
  res.json({ success: true, message: 'Signed out successfully.' });
});

export const me = asyncHandler(async (req, res) => {
  res.json({
    success: true,
    user: req.user.toSafeJSON(),
  });
});

export const updateProfile = asyncHandler(async (req, res) => {
  const allowedFields = [
    'name',
    'wordForYear',
    'yearLine',
    'theme',
    'currency',
    'targets',
    'lifeAreas',
    'onboardingCompleted',
  ];

  const updates = {};
  for (const field of allowedFields) {
    if (req.body[field] !== undefined) {
      updates[field] = req.body[field];
    }
  }

  const user = await User.findByIdAndUpdate(
    req.userId,
    { $set: updates },
    { new: true, runValidators: true }
  );

  res.json({
    success: true,
    user: user.toSafeJSON(),
  });
});
