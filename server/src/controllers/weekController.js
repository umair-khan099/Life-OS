import { TimeBlock } from '../models/TimeBlock.js';
import { ApiError } from '../utils/ApiError.js';
import { asyncHandler } from '../utils/asyncHandler.js';
import { addDaysStr, getMondayStr, getTodayStr, isValidDateStr } from '../utils/dateUtils.js';

function computeWeekStats(blocks, weekDates) {
  const categoryMinutes = { Work: 0, Health: 0, Personal: 0, Meeting: 0 };
  const dailyMinutes = {};
  for (const d of weekDates) {
    dailyMinutes[d] = { date: d, Work: 0, Health: 0, Personal: 0, Meeting: 0, totalHours: 0 };
  }

  for (const b of blocks) {
    if (categoryMinutes[b.category] !== undefined) {
      categoryMinutes[b.category] += b.durationMinutes;
    }
    if (dailyMinutes[b.date]) {
      dailyMinutes[b.date][b.category] += b.durationMinutes;
      dailyMinutes[b.date].totalHours = Number(
        (dailyMinutes[b.date].totalHours + b.durationMinutes / 60).toFixed(1)
      );
    }
  }

  const totalMinutes = Object.values(categoryMinutes).reduce((a, b) => a + b, 0);
  const categoryHours = Object.fromEntries(
    Object.entries(categoryMinutes).map(([k, mins]) => [k, Number((mins / 60).toFixed(1))])
  );

  return {
    totalHours: Number((totalMinutes / 60).toFixed(1)),
    blockCount: blocks.length,
    categoryHours,
    dailyBreakdown: weekDates.map((d) => ({
      date: d,
      Work: Number((dailyMinutes[d].Work / 60).toFixed(1)),
      Health: Number((dailyMinutes[d].Health / 60).toFixed(1)),
      Personal: Number((dailyMinutes[d].Personal / 60).toFixed(1)),
      Meeting: Number((dailyMinutes[d].Meeting / 60).toFixed(1)),
      totalHours: dailyMinutes[d].totalHours,
    })),
  };
}

export const getWeek = asyncHandler(async (req, res) => {
  const ref = req.query.start && isValidDateStr(req.query.start) ? req.query.start : getTodayStr();
  const weekStart = getMondayStr(ref);
  const weekDates = Array.from({ length: 7 }, (_, i) => addDaysStr(weekStart, i));
  const weekEnd = weekDates[6];

  const blocks = await TimeBlock.find({
    userId: req.userId,
    date: { $gte: weekStart, $lte: weekEnd },
  })
    .sort({ date: 1, startMinutes: 1 })
    .lean();

  res.json({
    success: true,
    data: {
      weekStart,
      weekEnd,
      weekDates,
      blocks,
      stats: computeWeekStats(blocks, weekDates),
    },
  });
});

export const createBlock = asyncHandler(async (req, res) => {
  const block = await TimeBlock.create({
    userId: req.userId,
    date: req.body.date,
    startMinutes: req.body.startMinutes,
    durationMinutes: req.body.durationMinutes,
    title: req.body.title,
    category: req.body.category,
    notes: req.body.notes || '',
  });

  res.status(201).json({ success: true, data: block });
});

export const updateBlock = asyncHandler(async (req, res) => {
  const allowed = ['date', 'startMinutes', 'durationMinutes', 'title', 'category', 'notes'];
  const updates = {};
  for (const field of allowed) {
    if (req.body[field] !== undefined) updates[field] = req.body[field];
  }

  const block = await TimeBlock.findOneAndUpdate(
    { _id: req.params.id, userId: req.userId },
    { $set: updates },
    { new: true, runValidators: true }
  ).lean();

  if (!block) throw new ApiError(404, 'Time block not found.');
  res.json({ success: true, data: block });
});

export const deleteBlock = asyncHandler(async (req, res) => {
  const deleted = await TimeBlock.findOneAndDelete({ _id: req.params.id, userId: req.userId });
  if (!deleted) throw new ApiError(404, 'Time block not found.');
  res.json({ success: true, message: 'Time block deleted.' });
});

export const copyLastWeek = asyncHandler(async (req, res) => {
  const weekStart = getMondayStr(req.body.weekStart || getTodayStr());
  const prevStart = addDaysStr(weekStart, -7);
  const prevEnd = addDaysStr(weekStart, -1);

  const prevBlocks = await TimeBlock.find({
    userId: req.userId,
    date: { $gte: prevStart, $lte: prevEnd },
  }).lean();

  if (!prevBlocks.length) {
    return res.json({
      success: true,
      copied: 0,
      message: 'No blocks found in the previous week to copy.',
    });
  }

  const copies = prevBlocks.map((b) => ({
    userId: req.userId,
    date: addDaysStr(b.date, 7),
    startMinutes: b.startMinutes,
    durationMinutes: b.durationMinutes,
    title: b.title,
    category: b.category,
    notes: b.notes || '',
  }));

  await TimeBlock.insertMany(copies);

  res.status(201).json({
    success: true,
    copied: copies.length,
    message: `Copied ${copies.length} block${copies.length > 1 ? 's' : ''} from last week.`,
  });
});
