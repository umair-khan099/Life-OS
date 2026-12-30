import { Goal } from '../models/Goal.js';
import { ApiError } from '../utils/ApiError.js';
import { asyncHandler } from '../utils/asyncHandler.js';

function calcMilestoneProgress(milestones, fallback = 0) {
  if (!milestones || !milestones.length) return fallback;
  const done = milestones.filter((m) => m.completed).length;
  return Math.round((done / milestones.length) * 100);
}

export const listGoals = asyncHandler(async (req, res) => {
  const filter = { userId: req.userId };
  if (req.query.quarter) filter.quarter = req.query.quarter;
  if (req.query.status) filter.status = req.query.status;

  const goals = await Goal.find(filter).sort({ order: 1, createdAt: 1 }).lean();
  res.json({ success: true, data: goals });
});

export const createGoal = asyncHandler(async (req, res) => {
  const count = await Goal.countDocuments({ userId: req.userId });
  const milestones = Array.isArray(req.body.milestones) ? req.body.milestones : [];
  const progress =
    req.body.progress !== undefined
      ? req.body.progress
      : calcMilestoneProgress(milestones, 0);

  const goal = await Goal.create({
    userId: req.userId,
    title: req.body.title,
    category: req.body.category || 'Work',
    description: req.body.description || '',
    doneDefinition: req.body.doneDefinition || '',
    nextStep: req.body.nextStep || '',
    quarter: req.body.quarter || 'Q1',
    artwork: req.body.artwork || 'rocket',
    milestones,
    progress,
    status: progress === 100 ? 'completed' : 'active',
    order: count,
  });

  res.status(201).json({ success: true, data: goal });
});

export const updateGoal = asyncHandler(async (req, res) => {
  const goal = await Goal.findOne({ _id: req.params.id, userId: req.userId });
  if (!goal) throw new ApiError(404, 'Goal not found.');

  const fields = [
    'title',
    'category',
    'description',
    'doneDefinition',
    'nextStep',
    'quarter',
    'artwork',
    'status',
    'order',
  ];
  for (const field of fields) {
    if (req.body[field] !== undefined) goal[field] = req.body[field];
  }

  if (req.body.milestones !== undefined) {
    goal.milestones = req.body.milestones;
    if (req.body.progress === undefined) {
      goal.progress = calcMilestoneProgress(goal.milestones, goal.progress);
    }
  }

  if (req.body.progress !== undefined) {
    goal.progress = Math.max(0, Math.min(100, Number(req.body.progress)));
  }

  if (goal.progress === 100 && req.body.status === undefined) {
    goal.status = 'completed';
  } else if (goal.progress < 100 && goal.status === 'completed' && req.body.status === undefined) {
    goal.status = 'active';
  }

  await goal.save();
  res.json({ success: true, data: goal });
});

export const toggleMilestone = asyncHandler(async (req, res) => {
  const goal = await Goal.findOne({ _id: req.params.id, userId: req.userId });
  if (!goal) throw new ApiError(404, 'Goal not found.');

  const milestone = goal.milestones.id(req.params.milestoneId);
  if (!milestone) throw new ApiError(404, 'Milestone not found.');

  milestone.completed = !milestone.completed;
  goal.progress = calcMilestoneProgress(goal.milestones, goal.progress);
  goal.status = goal.progress === 100 ? 'completed' : 'active';
  await goal.save();

  res.json({ success: true, data: goal });
});

export const deleteGoal = asyncHandler(async (req, res) => {
  const deleted = await Goal.findOneAndDelete({ _id: req.params.id, userId: req.userId });
  if (!deleted) throw new ApiError(404, 'Goal not found.');
  res.json({ success: true, message: 'Goal deleted.' });
});
