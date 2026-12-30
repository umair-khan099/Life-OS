import { Habit } from '../models/Habit.js';
import { Task } from '../models/Task.js';
import { DailyLog } from '../models/DailyLog.js';
import { Goal } from '../models/Goal.js';
import { ImportantDate } from '../models/ImportantDate.js';
import { ApiError } from '../utils/ApiError.js';
import { asyncHandler } from '../utils/asyncHandler.js';
import { daysBetweenStr, getDayOfYear, getTodayStr, isValidDateStr } from '../utils/dateUtils.js';
import {
  computeDailyProgress,
  computeFullDayStreak,
  computeHabitStreak,
} from '../services/streakService.js';

export const getTodayDashboard = asyncHandler(async (req, res) => {
  const dateStr = req.params.date || req.query.date || getTodayStr();
  if (!isValidDateStr(dateStr)) {
    throw new ApiError(400, 'Invalid date format. Use YYYY-MM-DD.');
  }

  const [habits, tasks, log, upcomingDates, activeGoals] = await Promise.all([
    Habit.find({ userId: req.userId, archived: false }).sort({ order: 1, createdAt: 1 }).lean(),
    Task.find({ userId: req.userId, date: dateStr }).sort({ order: 1, createdAt: 1 }).lean(),
    DailyLog.findOne({ userId: req.userId, date: dateStr }).lean(),
    ImportantDate.find({ userId: req.userId, date: { $gte: dateStr } })
      .sort({ date: 1 })
      .limit(5)
      .lean(),
    Goal.find({ userId: req.userId, status: 'active', nextStep: { $ne: '' } })
      .select('title nextStep category quarter')
      .sort({ order: 1 })
      .lean(),
  ]);

  const enrichedHabits = habits.map((h) => ({
    ...h,
    completedToday: (h.completedDates || []).includes(dateStr),
    streak: computeHabitStreak(h.completedDates || [], dateStr),
  }));

  const fullDayStreak = computeFullDayStreak(habits, dateStr);
  const effectiveLog = log || {
    date: dateStr,
    waterGlasses: 0,
    sleepHours: 0,
    sleepQuality: 0,
    trainingDone: false,
    readingPages: 0,
    mood: '',
    reflection: '',
    closedAt: null,
  };

  const progress = computeDailyProgress({
    habits,
    dateStr,
    tasks,
    log: effectiveLog,
    targets: req.user.targets,
  });

  const dayOfYear = getDayOfYear(dateStr);
  const words = req.user.manifestWords?.length ? req.user.manifestWords : [req.user.wordForYear || 'RISE'];
  const wordOfTheDay = words[(dayOfYear - 1) % words.length];

  const datesWithCountdown = upcomingDates.map((d) => ({
    ...d,
    daysUntil: daysBetweenStr(dateStr, d.date),
  }));

  res.json({
    success: true,
    data: {
      date: dateStr,
      dayOfYear,
      wordOfTheDay,
      progress,
      fullDayStreak,
      habits: enrichedHabits,
      tasks,
      log: effectiveLog,
      upcomingDates: datesWithCountdown,
      goalNextSteps: activeGoals,
    },
  });
});

export const upsertDailyLog = asyncHandler(async (req, res) => {
  const dateStr = req.params.date;
  if (!isValidDateStr(dateStr)) {
    throw new ApiError(400, 'Invalid date format. Use YYYY-MM-DD.');
  }

  const update = {};
  const fields = [
    'waterGlasses',
    'sleepHours',
    'sleepQuality',
    'trainingDone',
    'readingPages',
    'mood',
    'reflection',
  ];
  for (const field of fields) {
    if (req.body[field] !== undefined) update[field] = req.body[field];
  }
  if (req.body.closeDay) {
    update.closedAt = new Date();
  }

  const log = await DailyLog.findOneAndUpdate(
    { userId: req.userId, date: dateStr },
    { $set: update, $setOnInsert: { userId: req.userId, date: dateStr } },
    { new: true, upsert: true, runValidators: true }
  ).lean();

  const [habits, tasks] = await Promise.all([
    Habit.find({ userId: req.userId, archived: false }).lean(),
    Task.find({ userId: req.userId, date: dateStr }).lean(),
  ]);

  const progress = computeDailyProgress({
    habits,
    dateStr,
    tasks,
    log,
    targets: req.user.targets,
  });

  res.json({ success: true, data: { log, progress } });
});
