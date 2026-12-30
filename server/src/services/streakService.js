import { addDaysStr } from '../utils/dateUtils.js';

export function computeHabitStreak(completedDates = [], referenceDateStr) {
  if (!completedDates.length) return 0;
  const set = new Set(completedDates);
  let streak = 0;
  let cursor = set.has(referenceDateStr) ? referenceDateStr : addDaysStr(referenceDateStr, -1);

  while (set.has(cursor)) {
    streak += 1;
    cursor = addDaysStr(cursor, -1);
    if (streak > 3660) break;
  }
  return streak;
}

export function computeFullDayStreak(habits = [], referenceDateStr) {
  if (!habits.length) return 0;
  const sets = habits.map((h) => new Set(h.completedDates || []));
  const isFull = (dateStr) => sets.every((s) => s.has(dateStr));

  let streak = 0;
  let cursor = isFull(referenceDateStr) ? referenceDateStr : addDaysStr(referenceDateStr, -1);

  while (isFull(cursor)) {
    streak += 1;
    cursor = addDaysStr(cursor, -1);
    if (streak > 3660) break;
  }
  return streak;
}

export function computeDailyProgress({ habits, dateStr, tasks, log, targets }) {
  let totalWeight = 0;
  let earned = 0;

  // Habits: 40%
  if (habits.length > 0) {
    totalWeight += 40;
    const done = habits.filter((h) => (h.completedDates || []).includes(dateStr)).length;
    earned += (done / habits.length) * 40;
  }

  // Top 3 tasks: 30%
  const topTasks = tasks.filter((t) => t.isTopThree);
  if (topTasks.length > 0) {
    totalWeight += 30;
    const done = topTasks.filter((t) => t.completed).length;
    earned += (done / topTasks.length) * 30;
  }

  // Water: 15%
  totalWeight += 15;
  const waterTarget = targets?.waterGlasses || 8;
  earned += Math.min(1, (log?.waterGlasses || 0) / waterTarget) * 15;

  // Sleep & Mood: 15%
  totalWeight += 15;
  if (log?.sleepHours > 0) earned += 8;
  if (log?.mood) earned += 7;

  if (totalWeight === 0) return 0;
  return Math.round((earned / totalWeight) * 100);
}
