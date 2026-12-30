import { Habit } from '../models/Habit.js';
import { ApiError } from '../utils/ApiError.js';
import { asyncHandler } from '../utils/asyncHandler.js';
import { getTodayStr, isValidDateStr } from '../utils/dateUtils.js';
import { computeFullDayStreak, computeHabitStreak } from '../services/streakService.js';

export const listHabits = asyncHandler(async (req, res) => {
  const dateStr = req.query.date && isValidDateStr(req.query.date) ? req.query.date : getTodayStr();
  const habits = await Habit.find({ userId: req.userId, archived: false })
    .sort({ order: 1, createdAt: 1 })
    .lean();

  res.json({
    success: true,
    data: {
      habits: habits.map((h) => ({
        ...h,
        completedToday: (h.completedDates || []).includes(dateStr),
        streak: computeHabitStreak(h.completedDates || [], dateStr),
      })),
      fullDayStreak: computeFullDayStreak(habits, dateStr),
    },
  });
});

export const createHabit = asyncHandler(async (req, res) => {
  const count = await Habit.countDocuments({ userId: req.userId, archived: false });
  const habit = await Habit.create({
    userId: req.userId,
    title: req.body.title,
    cue: req.body.cue || '',
    order: count,
  });

  res.status(201).json({
    success: true,
    data: {
      ...habit.toObject(),
      completedToday: false,
      streak: 0,
    },
  });
});

export const updateHabit = asyncHandler(async (req, res) => {
  const updates = {};
  if (req.body.title !== undefined) updates.title = req.body.title;
  if (req.body.cue !== undefined) updates.cue = req.body.cue;
  if (req.body.order !== undefined) updates.order = req.body.order;

  const habit = await Habit.findOneAndUpdate(
    { _id: req.params.id, userId: req.userId },
    { $set: updates },
    { new: true, runValidators: true }
  ).lean();

  if (!habit) throw new ApiError(404, 'Habit not found.');

  res.json({ success: true, data: habit });
});

export const toggleHabitDate = asyncHandler(async (req, res) => {
  const dateStr = req.body.date || getTodayStr();
  if (!isValidDateStr(dateStr)) {
    throw new ApiError(400, 'Invalid date format. Use YYYY-MM-DD.');
  }

  const habit = await Habit.findOne({ _id: req.params.id, userId: req.userId });
  if (!habit) throw new ApiError(404, 'Habit not found.');

  const idx = habit.completedDates.indexOf(dateStr);
  let completedToday;
  if (idx >= 0) {
    habit.completedDates.splice(idx, 1);
    completedToday = false;
  } else {
    habit.completedDates.push(dateStr);
    completedToday = true;
  }

  await habit.save();

  const allHabits = await Habit.find({ userId: req.userId, archived: false }).lean();
  const fullDayStreak = computeFullDayStreak(allHabits, dateStr);
  const allDoneToday = allHabits.length > 0 && allHabits.every((h) => (h.completedDates || []).includes(dateStr));

  res.json({
    success: true,
    data: {
      habit: {
        ...habit.toObject(),
        completedToday,
        streak: computeHabitStreak(habit.completedDates, dateStr),
      },
      fullDayStreak,
      allDoneToday,
    },
  });
});

export const deleteHabit = asyncHandler(async (req, res) => {
  const deleted = await Habit.findOneAndDelete({ _id: req.params.id, userId: req.userId });
  if (!deleted) throw new ApiError(404, 'Habit not found.');

  res.json({ success: true, message: 'Habit deleted.' });
});
