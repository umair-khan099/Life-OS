import { MonthPlan } from '../models/MonthPlan.js';
import { ImportantDate } from '../models/ImportantDate.js';
import { MonthlyReview } from '../models/MonthlyReview.js';
import { JoyItem } from '../models/JoyItem.js';
import { LifeCheck } from '../models/LifeCheck.js';
import { Goal } from '../models/Goal.js';
import { ApiError } from '../utils/ApiError.js';
import { asyncHandler } from '../utils/asyncHandler.js';
import { daysBetweenStr, getTodayStr } from '../utils/dateUtils.js';
import { LONG_WEEKENDS_2027, PRESET_HOLIDAYS_2027 } from '../utils/presets2027.js';

export const getYearOverview = asyncHandler(async (req, res) => {
  const year = Number(req.query.year) || 2027;
  const today = getTodayStr();

  const [monthPlans, importantDates, reviews, joyItems, lifeCheck, goals] = await Promise.all([
    MonthPlan.find({ userId: req.userId, year }).sort({ month: 1, order: 1, createdAt: 1 }).lean(),
    ImportantDate.find({ userId: req.userId }).sort({ date: 1 }).lean(),
    MonthlyReview.find({ userId: req.userId, year }).sort({ month: 1 }).lean(),
    JoyItem.find({ userId: req.userId }).sort({ order: 1, createdAt: 1 }).lean(),
    LifeCheck.findOne({ userId: req.userId, year }).lean(),
    Goal.find({ userId: req.userId }).sort({ order: 1 }).lean(),
  ]);

  const enrichedDates = importantDates.map((d) => ({
    ...d,
    daysUntil: daysBetweenStr(today, d.date),
  }));

  const scoresObj = {};
  if (lifeCheck?.scores) {
    if (lifeCheck.scores instanceof Map) {
      for (const [k, v] of lifeCheck.scores.entries()) scoresObj[k] = v;
    } else {
      Object.assign(scoresObj, lifeCheck.scores);
    }
  }

  for (const area of req.user.lifeAreas || []) {
    if (scoresObj[area] === undefined) scoresObj[area] = 5;
  }

  res.json({
    success: true,
    data: {
      year,
      monthPlans,
      importantDates: enrichedDates,
      longWeekends: LONG_WEEKENDS_2027,
      reviews,
      joyItems,
      lifeCheck: {
        year,
        scores: scoresObj,
        note: lifeCheck?.note || '',
      },
      goals,
    },
  });
});

// Month Plans (up to 3 per month recommended, enforced softly or strictly by UI)
export const createMonthPlan = asyncHandler(async (req, res) => {
  const year = Number(req.body.year) || 2027;
  const month = Number(req.body.month);
  const count = await MonthPlan.countDocuments({ userId: req.userId, year, month });
  const plan = await MonthPlan.create({
    userId: req.userId,
    year,
    month,
    title: req.body.title,
    order: count,
  });
  res.status(201).json({ success: true, data: plan });
});

export const updateMonthPlan = asyncHandler(async (req, res) => {
  const updates = {};
  if (req.body.title !== undefined) updates.title = req.body.title;
  if (req.body.completed !== undefined) updates.completed = req.body.completed;

  const plan = await MonthPlan.findOneAndUpdate(
    { _id: req.params.id, userId: req.userId },
    { $set: updates },
    { new: true, runValidators: true }
  ).lean();
  if (!plan) throw new ApiError(404, 'Month plan not found.');
  res.json({ success: true, data: plan });
});

export const deleteMonthPlan = asyncHandler(async (req, res) => {
  const deleted = await MonthPlan.findOneAndDelete({ _id: req.params.id, userId: req.userId });
  if (!deleted) throw new ApiError(404, 'Month plan not found.');
  res.json({ success: true, message: 'Plan deleted.' });
});

// Important Dates
export const createImportantDate = asyncHandler(async (req, res) => {
  const item = await ImportantDate.create({
    userId: req.userId,
    date: req.body.date,
    title: req.body.title,
    category: req.body.category || 'event',
    notes: req.body.notes || '',
  });
  res.status(201).json({
    success: true,
    data: { ...item.toObject(), daysUntil: daysBetweenStr(getTodayStr(), item.date) },
  });
});

export const updateImportantDate = asyncHandler(async (req, res) => {
  const updates = {};
  for (const field of ['date', 'title', 'category', 'notes']) {
    if (req.body[field] !== undefined) updates[field] = req.body[field];
  }
  const item = await ImportantDate.findOneAndUpdate(
    { _id: req.params.id, userId: req.userId },
    { $set: updates },
    { new: true, runValidators: true }
  ).lean();
  if (!item) throw new ApiError(404, 'Date not found.');
  res.json({
    success: true,
    data: { ...item, daysUntil: daysBetweenStr(getTodayStr(), item.date) },
  });
});

export const deleteImportantDate = asyncHandler(async (req, res) => {
  const deleted = await ImportantDate.findOneAndDelete({ _id: req.params.id, userId: req.userId });
  if (!deleted) throw new ApiError(404, 'Date not found.');
  res.json({ success: true, message: 'Date removed.' });
});

export const loadHolidayPreset = asyncHandler(async (req, res) => {
  const existing = await ImportantDate.find({ userId: req.userId }).select('date title').lean();
  const keys = new Set(existing.map((e) => `${e.date}::${e.title.toLowerCase()}`));

  const toInsert = PRESET_HOLIDAYS_2027.filter(
    (h) => !keys.has(`${h.date}::${h.title.toLowerCase()}`)
  ).map((h) => ({
    userId: req.userId,
    date: h.date,
    title: h.title,
    category: h.category,
  }));

  if (toInsert.length) {
    await ImportantDate.insertMany(toInsert);
  }

  res.status(201).json({
    success: true,
    added: toInsert.length,
    message: toInsert.length
      ? `Added ${toInsert.length} 2027 holidays & festivals.`
      : 'All preset 2027 holidays are already added.',
  });
});

// Monthly Review (Check-in)
export const upsertMonthlyReview = asyncHandler(async (req, res) => {
  const year = Number(req.body.year) || 2027;
  const month = Number(req.params.month);
  if (month < 1 || month > 12) throw new ApiError(400, 'Month must be between 1 and 12.');

  const goalSnapshots = req.body.goalSnapshots || [];
  // Also sync updated goal progress back to Goal docs (ownership enforced)
  await Promise.all(
    goalSnapshots.map((snap) =>
      Goal.findOneAndUpdate(
        { _id: snap.goalId, userId: req.userId },
        {
          $set: {
            progress: Math.max(0, Math.min(100, Number(snap.progress))),
            status: Number(snap.progress) >= 100 ? 'completed' : 'active',
          },
        }
      )
    )
  );

  const review = await MonthlyReview.findOneAndUpdate(
    { userId: req.userId, year, month },
    {
      $set: {
        goalSnapshots,
        wentWell: req.body.wentWell || '',
        gotInTheWay: req.body.gotInTheWay || '',
        changesNext: req.body.changesNext || '',
        completedAt: new Date(),
      },
    },
    { new: true, upsert: true, runValidators: true }
  ).lean();

  res.json({ success: true, data: review });
});

// 27 Things Joy List
export const createJoyItem = asyncHandler(async (req, res) => {
  const count = await JoyItem.countDocuments({ userId: req.userId });
  const item = await JoyItem.create({
    userId: req.userId,
    title: req.body.title,
    order: count,
  });
  res.status(201).json({ success: true, data: item });
});

export const toggleJoyItem = asyncHandler(async (req, res) => {
  const item = await JoyItem.findOne({ _id: req.params.id, userId: req.userId });
  if (!item) throw new ApiError(404, 'Item not found.');
  item.completed = !item.completed;
  await item.save();
  res.json({ success: true, data: item });
});

export const deleteJoyItem = asyncHandler(async (req, res) => {
  const deleted = await JoyItem.findOneAndDelete({ _id: req.params.id, userId: req.userId });
  if (!deleted) throw new ApiError(404, 'Item not found.');
  res.json({ success: true, message: 'Item deleted.' });
});

// Life Check Radar
export const upsertLifeCheck = asyncHandler(async (req, res) => {
  const year = Number(req.body.year) || 2027;
  const scoresMap = new Map();
  for (const [area, val] of Object.entries(req.body.scores || {})) {
    scoresMap.set(area, Math.max(1, Math.min(10, Number(val) || 5)));
  }

  const doc = await LifeCheck.findOneAndUpdate(
    { userId: req.userId, year },
    { $set: { scores: scoresMap, note: req.body.note || '' } },
    { new: true, upsert: true }
  ).lean();

  const scoresOut = {};
  if (doc.scores instanceof Map) {
    for (const [k, v] of doc.scores.entries()) scoresOut[k] = v;
  } else {
    Object.assign(scoresOut, doc.scores);
  }

  res.json({
    success: true,
    data: { year, scores: scoresOut, note: doc.note || '' },
  });
});
