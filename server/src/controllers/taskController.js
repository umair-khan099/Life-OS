import { Task } from '../models/Task.js';
import { Goal } from '../models/Goal.js';
import { ApiError } from '../utils/ApiError.js';
import { asyncHandler } from '../utils/asyncHandler.js';
import { getTodayStr, isValidDateStr } from '../utils/dateUtils.js';

export const listTasks = asyncHandler(async (req, res) => {
  const dateStr = req.query.date && isValidDateStr(req.query.date) ? req.query.date : getTodayStr();
  const tasks = await Task.find({ userId: req.userId, date: dateStr })
    .sort({ order: 1, createdAt: 1 })
    .lean();

  res.json({ success: true, data: tasks });
});

export const createTask = asyncHandler(async (req, res) => {
  const dateStr = req.body.date || getTodayStr();
  if (!isValidDateStr(dateStr)) {
    throw new ApiError(400, 'Invalid date format. Use YYYY-MM-DD.');
  }

  let goalId = null;
  if (req.body.goalId) {
    const goal = await Goal.findOne({ _id: req.body.goalId, userId: req.userId });
    if (!goal) throw new ApiError(404, 'Linked goal not found.');
    goalId = goal._id;
  }

  const count = await Task.countDocuments({ userId: req.userId, date: dateStr });
  const task = await Task.create({
    userId: req.userId,
    date: dateStr,
    title: req.body.title,
    isTopThree: req.body.isTopThree !== undefined ? req.body.isTopThree : count < 3,
    goalId,
    order: count,
  });

  res.status(201).json({ success: true, data: task });
});

export const updateTask = asyncHandler(async (req, res) => {
  const updates = {};
  if (req.body.title !== undefined) updates.title = req.body.title;
  if (req.body.completed !== undefined) updates.completed = req.body.completed;
  if (req.body.isTopThree !== undefined) updates.isTopThree = req.body.isTopThree;
  if (req.body.order !== undefined) updates.order = req.body.order;

  const task = await Task.findOneAndUpdate(
    { _id: req.params.id, userId: req.userId },
    { $set: updates },
    { new: true, runValidators: true }
  ).lean();

  if (!task) throw new ApiError(404, 'Task not found.');
  res.json({ success: true, data: task });
});

export const deleteTask = asyncHandler(async (req, res) => {
  const deleted = await Task.findOneAndDelete({ _id: req.params.id, userId: req.userId });
  if (!deleted) throw new ApiError(404, 'Task not found.');
  res.json({ success: true, message: 'Task deleted.' });
});

export const pullFromGoals = asyncHandler(async (req, res) => {
  const dateStr = req.body.date || getTodayStr();
  if (!isValidDateStr(dateStr)) {
    throw new ApiError(400, 'Invalid date format. Use YYYY-MM-DD.');
  }

  const existing = await Task.find({ userId: req.userId, date: dateStr }).lean();
  const remainingSlots = Math.max(0, 3 - existing.filter((t) => t.isTopThree).length);
  if (remainingSlots === 0) {
    return res.json({
      success: true,
      data: existing,
      added: 0,
      message: 'Your Top 3 is already full.',
    });
  }

  const existingTitles = new Set(existing.map((t) => t.title.toLowerCase()));
  const goals = await Goal.find({
    userId: req.userId,
    status: 'active',
    nextStep: { $ne: '' },
  })
    .sort({ order: 1 })
    .lean();

  const toCreate = [];
  for (const goal of goals) {
    if (toCreate.length >= remainingSlots) break;
    if (!goal.nextStep?.trim()) continue;
    if (existingTitles.has(goal.nextStep.trim().toLowerCase())) continue;

    toCreate.push({
      userId: req.userId,
      date: dateStr,
      title: goal.nextStep.trim(),
      isTopThree: true,
      goalId: goal._id,
      order: existing.length + toCreate.length,
    });
  }

  const created = toCreate.length ? await Task.insertMany(toCreate) : [];
  const allTasks = await Task.find({ userId: req.userId, date: dateStr })
    .sort({ order: 1, createdAt: 1 })
    .lean();

  res.json({
    success: true,
    data: allTasks,
    added: created.length,
    message: created.length
      ? `Pulled ${created.length} next step${created.length > 1 ? 's' : ''} from your goals.`
      : 'No new next steps available in active goals.',
  });
});
