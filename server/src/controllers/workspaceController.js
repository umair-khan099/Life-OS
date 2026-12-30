import { User } from '../models/User.js';
import { Habit } from '../models/Habit.js';
import { Task } from '../models/Task.js';
import { DailyLog } from '../models/DailyLog.js';
import { TimeBlock } from '../models/TimeBlock.js';
import { Goal } from '../models/Goal.js';
import { SavingsJar } from '../models/SavingsJar.js';
import { TravelPlace } from '../models/TravelPlace.js';
import { VisionItem } from '../models/VisionItem.js';
import { MonthPlan } from '../models/MonthPlan.js';
import { ImportantDate } from '../models/ImportantDate.js';
import { MonthlyReview } from '../models/MonthlyReview.js';
import { JoyItem } from '../models/JoyItem.js';
import { LifeCheck } from '../models/LifeCheck.js';
import { asyncHandler } from '../utils/asyncHandler.js';
import { clearSampleDataForUser, seedSampleDataForUser } from '../services/sampleDataService.js';

export const toggleSampleYear = asyncHandler(async (req, res) => {
  const enable = Boolean(req.body.enable);

  if (enable) {
    await seedSampleDataForUser(req.userId);
  } else {
    await clearSampleDataForUser(req.userId);
  }

  const user = await User.findByIdAndUpdate(
    req.userId,
    { $set: { sampleDataEnabled: enable } },
    { new: true }
  );

  res.json({
    success: true,
    user: user.toSafeJSON(),
    message: enable ? 'Sample 2027 year loaded.' : 'Sample data cleared. Your personal data is intact.',
  });
});

export const exportBackup = asyncHandler(async (req, res) => {
  const uid = req.userId;
  const [
    habits,
    tasks,
    dailyLogs,
    timeBlocks,
    goals,
    jars,
    places,
    visionItems,
    monthPlans,
    importantDates,
    monthlyReviews,
    joyItems,
    lifeChecks,
  ] = await Promise.all([
    Habit.find({ userId: uid }).lean(),
    Task.find({ userId: uid }).lean(),
    DailyLog.find({ userId: uid }).lean(),
    TimeBlock.find({ userId: uid }).lean(),
    Goal.find({ userId: uid }).lean(),
    SavingsJar.find({ userId: uid }).lean(),
    TravelPlace.find({ userId: uid }).lean(),
    VisionItem.find({ userId: uid }).lean(),
    MonthPlan.find({ userId: uid }).lean(),
    ImportantDate.find({ userId: uid }).lean(),
    MonthlyReview.find({ userId: uid }).lean(),
    JoyItem.find({ userId: uid }).lean(),
    LifeCheck.find({ userId: uid }).lean(),
  ]);

  res.json({
    success: true,
    backup: {
      version: '1.0',
      exportedAt: new Date().toISOString(),
      profile: {
        wordForYear: req.user.wordForYear,
        yearLine: req.user.yearLine,
        theme: req.user.theme,
        targets: req.user.targets,
        lifeAreas: req.user.lifeAreas,
        manifestWords: req.user.manifestWords,
        customWords: req.user.customWords,
        futureLetter: req.user.futureLetter,
        currency: req.user.currency,
      },
      habits,
      tasks,
      dailyLogs,
      timeBlocks,
      goals,
      jars,
      places,
      visionItems,
      monthPlans,
      importantDates,
      monthlyReviews,
      joyItems,
      lifeChecks,
    },
  });
});

export const quickSetup = asyncHandler(async (req, res) => {
  const { name, wordForYear, yearLine, habitsText, lifeAreasText, targets } = req.body;

  const updates = {};
  if (name) updates.name = name;
  if (wordForYear) updates.wordForYear = wordForYear;
  if (yearLine) updates.yearLine = yearLine;
  if (targets) updates.targets = { ...req.user.targets?.toObject?.(), ...targets };
  if (lifeAreasText !== undefined) {
    const parsedAreas = lifeAreasText
      .split('\n')
      .map((s) => s.trim())
      .filter(Boolean)
      .slice(0, 8);
    if (parsedAreas.length >= 1) updates.lifeAreas = parsedAreas;
  }
  updates.onboardingCompleted = true;

  const user = await User.findByIdAndUpdate(
    req.userId,
    { $set: updates },
    { new: true, runValidators: true }
  );

  if (habitsText !== undefined) {
    const lines = habitsText
      .split('\n')
      .map((s) => s.trim())
      .filter(Boolean)
      .slice(0, 12);
    if (lines.length > 0) {
      const existing = await Habit.find({ userId: req.userId, archived: false }).select('title').lean();
      const existingSet = new Set(existing.map((h) => h.title.toLowerCase()));
      const newHabits = lines
        .filter((title) => !existingSet.has(title.toLowerCase()))
        .map((title, i) => ({
          userId: req.userId,
          title,
          cue: '',
          order: existing.length + i,
        }));
      if (newHabits.length) {
        await Habit.insertMany(newHabits);
      }
    }
  }

  res.json({
    success: true,
    user: user.toSafeJSON(),
    message: 'Workspace settings saved.',
  });
});
