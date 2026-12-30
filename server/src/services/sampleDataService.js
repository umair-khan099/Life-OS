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
import { addDaysStr, getMondayStr, getTodayStr } from '../utils/dateUtils.js';

export async function clearSampleDataForUser(userId) {
  await Promise.all([
    Habit.deleteMany({ userId, isSample: true }),
    Task.deleteMany({ userId, isSample: true }),
    DailyLog.deleteMany({ userId, isSample: true }),
    TimeBlock.deleteMany({ userId, isSample: true }),
    Goal.deleteMany({ userId, isSample: true }),
    SavingsJar.deleteMany({ userId, isSample: true }),
    TravelPlace.deleteMany({ userId, isSample: true }),
    VisionItem.deleteMany({ userId, isSample: true }),
    MonthPlan.deleteMany({ userId, isSample: true }),
    ImportantDate.deleteMany({ userId, isSample: true }),
    MonthlyReview.deleteMany({ userId, isSample: true }),
    JoyItem.deleteMany({ userId, isSample: true }),
  ]);
}

export async function seedSampleDataForUser(userId) {
  await clearSampleDataForUser(userId);

  const today = getTodayStr();
  const monday = getMondayStr(today);
  const past6Days = Array.from({ length: 6 }, (_, i) => addDaysStr(today, -(i + 1)));

  // 1. Habits with streaks
  await Habit.insertMany([
    {
      userId,
      title: 'Train for 45 minutes',
      cue: 'When I wake up',
      completedDates: [...past6Days, today],
      order: 0,
      isSample: true,
    },
    {
      userId,
      title: 'Two hours of deep work',
      cue: 'When I sit at my desk',
      completedDates: [...past6Days, today],
      order: 1,
      isSample: true,
    },
    {
      userId,
      title: 'Publish one thing',
      cue: 'Before lunch break',
      completedDates: past6Days,
      order: 2,
      isSample: true,
    },
    {
      userId,
      title: 'Read 20 pages',
      cue: 'When I get into bed',
      completedDates: past6Days,
      order: 3,
      isSample: true,
    },
    {
      userId,
      title: 'No phone after 10 PM',
      cue: 'Plug in outside bedroom',
      completedDates: past6Days,
      order: 4,
      isSample: true,
    },
  ]);

  // 2. Goals
  const goals = await Goal.insertMany([
    {
      userId,
      title: 'Launch my flagship SaaS product',
      category: 'Work',
      description: 'Ship LIFE OS to real paying creators and founders who care about calm focus.',
      doneDefinition: '100 paying subscribers and 4.8+ user satisfaction score',
      nextStep: 'Test onboarding flow with 20 beta users',
      quarter: 'Q1',
      artwork: 'rocket',
      progress: 60,
      milestones: [
        { title: 'Lock MVP architecture & design system', completed: true },
        { title: 'Finish core daily & weekly workflows', completed: true },
        { title: 'Run closed beta with 50 testers', completed: true },
        { title: 'Launch public landing page & waitlist', completed: false },
        { title: 'Hit first $2k MRR', completed: false },
      ],
      order: 0,
      isSample: true,
    },
    {
      userId,
      title: 'Grow a portfolio that compounds',
      category: 'Money',
      description: 'Automate monthly investments and maintain a 12-month emergency runway.',
      doneDefinition: 'Consistent monthly SIP + full emergency fund funded',
      nextStep: 'Book Q1 portfolio rebalancing review',
      quarter: 'Q2',
      artwork: 'chart',
      progress: 75,
      milestones: [
        { title: 'Automate 25% monthly investing', completed: true },
        { title: 'Consolidate high-fee accounts', completed: true },
        { title: 'Build 6-month cash cushion', completed: true },
        { title: 'Reach 12-month runway target', completed: false },
      ],
      order: 1,
      isSample: true,
    },
    {
      userId,
      title: 'Run a half marathon under 2 hours',
      category: 'Health',
      description: 'Train consistently four days a week and build strong aerobic base.',
      doneDefinition: 'Cross finish line feeling strong under 2:00:00',
      nextStep: 'Complete Saturday 12km progressive run',
      quarter: 'Q2',
      artwork: 'mountain',
      progress: 45,
      milestones: [
        { title: 'Run 5km comfortably', completed: true },
        { title: 'Complete 10km race simulation', completed: true },
        { title: 'Build weekly mileage to 35km', completed: false },
        { title: 'Race day half marathon', completed: false },
      ],
      order: 2,
      isSample: true,
    },
    {
      userId,
      title: 'Japan in cherry blossom season',
      category: 'Travel',
      description: 'Two slow weeks across Tokyo, Kyoto, and Kanazawa with friends.',
      doneDefinition: 'Flights, JR Pass, and stays booked with offline itinerary',
      nextStep: 'Compare flight dates around early April',
      quarter: 'Q2',
      artwork: 'compass',
      progress: 70,
      milestones: [
        { title: 'Renew passport & check visa docs', completed: true },
        { title: 'Save full trip budget', completed: true },
        { title: 'Book Kyoto ryokan stay', completed: false },
      ],
      order: 3,
      isSample: true,
    },
    {
      userId,
      title: 'Speak on a global design stage',
      category: 'Growth',
      description: 'Share practical workflows on calm software and intentional planning.',
      doneDefinition: 'Deliver a 20-minute talk at an international conference',
      nextStep: 'Lock the keynote story outline',
      quarter: 'Q3',
      artwork: 'spark',
      progress: 50,
      milestones: [
        { title: 'Draft 3 talk proposals', completed: true },
        { title: 'Submit to 5 conferences', completed: true },
        { title: 'Record rehearsal run', completed: false },
        { title: 'Deliver live keynote', completed: false },
      ],
      order: 4,
      isSample: true,
    },
    {
      userId,
      title: 'Read 24 foundational books',
      category: 'Personal',
      description: 'Two books a month across design, strategy, biographies, and fiction.',
      doneDefinition: '24 books finished with short notes saved',
      nextStep: 'Finish chapter four tonight',
      quarter: 'ALL',
      artwork: 'book',
      progress: 33,
      milestones: [
        { title: 'Curate 2027 reading list', completed: true },
        { title: 'Complete Q1 (6 books)', completed: true },
        { title: 'Complete Q2 (6 books)', completed: false },
        { title: 'Complete Q3–Q4 (12 books)', completed: false },
      ],
      order: 5,
      isSample: true,
    },
  ]);

  // 3. Top 3 tasks for today
  await Task.insertMany([
    {
      userId,
      date: today,
      title: 'Send the partnership proposal',
      completed: true,
      isTopThree: true,
      goalId: goals[0]._id,
      order: 0,
      isSample: true,
    },
    {
      userId,
      date: today,
      title: 'Ship version 2 to beta testers',
      completed: false,
      isTopThree: true,
      goalId: goals[0]._id,
      order: 1,
      isSample: true,
    },
    {
      userId,
      date: today,
      title: 'Lock the keynote outline',
      completed: false,
      isTopThree: true,
      goalId: goals[4]._id,
      order: 2,
      isSample: true,
    },
  ]);

  // 4. Daily log for today
  await DailyLog.create({
    userId,
    date: today,
    waterGlasses: 5,
    sleepHours: 7.5,
    sleepQuality: 4,
    trainingDone: true,
    readingPages: 12,
    mood: 'good',
    reflection: 'Strong morning energy. Kept notifications off during deep work.',
    isSample: true,
  });

  // 5. Weekly Time Blocks (Mon - Sun)
  const blockSpecs = [
    [0, 390, 60, 'Morning strength training', 'Health'],
    [0, 480, 30, 'Inbox zero & planning', 'Personal'],
    [0, 540, 150, 'Deep work: product sprint', 'Work'],
    [0, 720, 60, 'Team stand-up & sync', 'Meeting'],
    [0, 840, 120, 'Feature polish & review', 'Work'],
    [1, 360, 60, 'Zone 2 morning run', 'Health'],
    [1, 510, 150, 'Write keynote chapter four', 'Work'],
    [1, 690, 60, 'Design critique', 'Meeting'],
    [1, 840, 90, 'User interviews', 'Meeting'],
    [2, 390, 60, 'Yoga & mobility', 'Health'],
    [2, 540, 180, 'Build release pipeline', 'Work'],
    [2, 780, 60, 'Mentor check-in', 'Meeting'],
    [2, 1020, 90, 'Dinner with friends', 'Personal'],
    [3, 420, 60, 'Intervals & core', 'Health'],
    [3, 540, 120, 'Content & launch assets', 'Work'],
    [3, 690, 90, 'Partner call', 'Meeting'],
    [4, 390, 60, 'Recovery walk & stretch', 'Health'],
    [4, 510, 150, 'Ship weekly release', 'Work'],
    [4, 720, 60, 'Weekly retrospective', 'Meeting'],
    [4, 960, 120, 'Reading & wind down', 'Personal'],
    [5, 420, 120, 'Long outdoor run', 'Health'],
    [5, 660, 120, 'Side project exploration', 'Personal'],
    [6, 540, 90, 'Sunday weekly planning', 'Personal'],
    [6, 780, 120, 'Family lunch & recharge', 'Personal'],
  ];
  await TimeBlock.insertMany(
    blockSpecs.map(([dayOffset, startMinutes, durationMinutes, title, category]) => ({
      userId,
      date: addDaysStr(monday, dayOffset),
      startMinutes,
      durationMinutes,
      title,
      category,
      isSample: true,
    }))
  );

  // 6. Savings Jars
  await SavingsJar.insertMany([
    { userId, title: 'Japan Spring Trip', targetAmount: 4500, currentAmount: 3150, notes: 'Flights + Kyoto ryokan', order: 0, isSample: true },
    { userId, title: 'Emergency Runway', targetAmount: 15000, currentAmount: 11250, notes: '12 months essential expenses', order: 1, isSample: true },
    { userId, title: 'Studio Desk Upgrade', targetAmount: 2400, currentAmount: 960, notes: 'Standing desk & monitor', order: 2, isSample: true },
    { userId, title: 'Index Portfolio Top-up', targetAmount: 10000, currentAmount: 6400, notes: 'Automated monthly transfers', order: 3, isSample: true },
  ]);

  // 7. Travel Bucket List
  await TravelPlace.insertMany([
    { userId, name: 'Kyoto', country: 'Japan', region: 'Asia', status: 'planned', targetSeason: 'April 2027', notes: 'Cherry blossom walks & tea houses', isSample: true },
    { userId, name: 'Dolomites', country: 'Italy', region: 'Europe', status: 'dreaming', targetSeason: 'September 2027', notes: 'Seceda ridge sunrise hike', isSample: true },
    { userId, name: 'Reykjavik', country: 'Iceland', region: 'Europe', status: 'dreaming', targetSeason: 'Winter 2027', notes: 'Northern lights & ring road', isSample: true },
    { userId, name: 'Lisbon', country: 'Portugal', region: 'Europe', status: 'visited', targetSeason: '2026', notes: 'Favorite coffee shops in Alfama', isSample: true },
    { userId, name: 'Bali', country: 'Indonesia', region: 'Asia', status: 'visited', targetSeason: '2026', notes: 'Ubud deep-work retreat', isSample: true },
  ]);

  // 8. Vision Board Items
  await VisionItem.insertMany([
    {
      userId,
      type: 'quote',
      title: 'Small daily wins compound',
      content: 'Three focused minutes a day beats one frantic weekend of planning.',
      tag: 'MINDSET',
      order: 0,
      isSample: true,
    },
    {
      userId,
      type: 'affirmation',
      title: 'Calm builder energy',
      content: 'I protect my mornings for deep creative work and finish what I start.',
      tag: 'WORK',
      order: 1,
      isSample: true,
    },
    {
      userId,
      type: 'affirmation',
      title: 'Health is the multiplier',
      content: 'Every run, meal, and early bedtime gives me sharper focus for the people I love.',
      tag: 'HEALTH',
      order: 2,
      isSample: true,
    },
  ]);

  // 9. 12-Month Plans
  const monthPlans = [
    [1, 'Lock launch date for flagship app', true],
    [1, 'Book keynote outline review', true],
    [1, 'Send chapter four draft', false],
    [2, 'Open beta to 500 testers', false],
    [2, 'Run first 15km training loop', false],
    [3, 'Public product launch', false],
    [3, 'Host spring dinner with friends', false],
    [4, 'Japan in cherry blossom season', false],
    [4, 'Rebalance investment portfolio', false],
    [5, 'Run half marathon race', false],
    [6, 'Mid-year reflection & Q3 reset', false],
    [7, 'Take a 4-day digital detox', false],
    [8, 'Record keynote rehearsal', false],
    [9, 'Deliver global conference talk', false],
    [10, 'Plan Diwali trip with family', false],
    [11, 'Annual financial review', false],
    [12, 'Unseal 2027 letter to self', false],
  ];
  await MonthPlan.insertMany(
    monthPlans.map(([month, title, completed], idx) => ({
      userId,
      year: 2027,
      month,
      title,
      completed,
      order: idx,
      isSample: true,
    }))
  );

  // 10. Important Dates
  await ImportantDate.insertMany([
    { userId, date: '2027-01-01', title: "New Year's Day", category: 'holiday', isSample: true },
    { userId, date: '2027-01-04', title: "Riya's birthday", category: 'birthday', isSample: true },
    { userId, date: '2027-01-10', title: 'Dinner for our anniversary', category: 'anniversary', isSample: true },
    { userId, date: '2027-01-15', title: 'Domain & cloud renewal', category: 'renewal', isSample: true },
    { userId, date: '2027-02-18', title: "Grandma's birthday", category: 'birthday', isSample: true },
    { userId, date: '2027-03-22', title: 'Holi festival', category: 'holiday', isSample: true },
    { userId, date: '2027-10-29', title: 'Diwali celebration', category: 'holiday', isSample: true },
  ]);

  // 11. Sample Monthly Review (Jan)
  await MonthlyReview.findOneAndUpdate(
    { userId, year: 2027, month: 1 },
    {
      $set: {
        goalSnapshots: goals.slice(0, 4).map((g) => ({
          goalId: g._id,
          title: g.title,
          progress: Math.max(0, g.progress - 10),
        })),
        wentWell: 'Showed up for morning workouts 5 days a week and stayed consistent with deep work blocks.',
        gotInTheWay: 'Late-night phone scrolling crept back during launch week.',
        changesNext: 'Leave phone charging in the hallway at 10 PM every night.',
        completedAt: new Date(),
        isSample: true,
      },
    },
    { upsert: true }
  );

  // 12. 27 Things Joy List
  const joys = [
    'Watch a sunrise from a rooftop',
    'Cook a 3-course meal for friends',
    'Spend a Sunday completely offline',
    'Take a solo coffee morning with a notebook',
    'Try a pottery or ceramics class',
    'Write a handwritten letter to a mentor',
    'See cherry blossoms in person',
    'Host a backyard movie night',
    'Learn one new recipe every month',
    'Finish a novel in one rainy weekend',
  ];
  await JoyItem.insertMany(
    joys.map((title, idx) => ({
      userId,
      title,
      completed: idx < 2,
      order: idx,
      isSample: true,
    }))
  );

  // 13. Life Check radar scores
  await LifeCheck.findOneAndUpdate(
    { userId, year: 2027 },
    {
      $set: {
        scores: new Map([
          ['Work', 8],
          ['Money', 7],
          ['Health', 8],
          ['Relationships', 7],
          ['Growth', 9],
          ['Travel', 6],
        ]),
        note: 'Strong momentum in work and growth. Schedule more slow time with friends and travel.',
      },
    },
    { upsert: true }
  );
}
