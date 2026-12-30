export const WEEK_CATEGORIES = [
  {
    id: 'Work',
    label: 'Work',
    color: 'var(--accent)',
    hex: '#C8FF3E',
    text: '#0B0D0C',
    badgeClass: 'bg-[var(--accent)] text-[#0B0D0C]',
  },
  {
    id: 'Health',
    label: 'Health',
    color: '#F2F5F3',
    hex: '#F2F5F3',
    text: '#0B0D0C',
    badgeClass: 'bg-[#F2F5F3] text-[#0B0D0C]',
  },
  {
    id: 'Personal',
    label: 'Personal',
    color: '#8E99A2',
    hex: '#8E99A2',
    text: '#0B0D0C',
    badgeClass: 'bg-[#8E99A2] text-[#0B0D0C]',
  },
  {
    id: 'Meeting',
    label: 'Meeting',
    color: '#7DD3C8',
    hex: '#7DD3C8',
    text: '#0B0D0C',
    badgeClass: 'bg-[#7DD3C8] text-[#0B0D0C]',
  },
];

export const CATEGORY_MAP = Object.fromEntries(WEEK_CATEGORIES.map((c) => [c.id, c]));

export const MOODS = [
  { id: 'great', label: 'Great', emoji: '✨', desc: 'High energy & proud' },
  { id: 'good', label: 'Good', emoji: '😌', desc: 'Steady & focused' },
  { id: 'okay', label: 'Okay', emoji: '😐', desc: 'Showed up anyway' },
  { id: 'tired', label: 'Tired', emoji: '😴', desc: 'Need deeper rest' },
  { id: 'rough', label: 'Rough', emoji: '🌧️', desc: 'Reset tomorrow' },
];

export const GOAL_ARTWORKS = [
  { id: 'rocket', label: 'Rocket Launch' },
  { id: 'chart', label: 'Growth Chart' },
  { id: 'mountain', label: 'Mountain Peak' },
  { id: 'compass', label: 'Horizon Compass' },
  { id: 'trophy', label: 'Trophy' },
  { id: 'sunrise', label: 'Calm Sunrise' },
  { id: 'spark', label: 'Spotlight Spark' },
  { id: 'book', label: 'Open Book' },
];

export const GOAL_CATEGORIES = ['Work', 'Money', 'Health', 'Travel', 'Growth', 'Personal', 'Relationships'];

export const QUARTERS = [
  { id: 'Q1', label: '01 Jan to Mar', title: 'Quarter 1' },
  { id: 'Q2', label: '02 Apr to Jun', title: 'Quarter 2' },
  { id: 'Q3', label: '03 Jul to Sep', title: 'Quarter 3' },
  { id: 'Q4', label: '04 Oct to Dec', title: 'Quarter 4' },
];

export const MONTHS = [
  { num: 1, short: 'Jan', name: 'January' },
  { num: 2, short: 'Feb', name: 'February' },
  { num: 3, short: 'Mar', name: 'March' },
  { num: 4, short: 'Apr', name: 'April' },
  { num: 5, short: 'May', name: 'May' },
  { num: 6, short: 'Jun', name: 'June' },
  { num: 7, short: 'Jul', name: 'July' },
  { num: 8, short: 'Aug', name: 'August' },
  { num: 9, short: 'Sep', name: 'September' },
  { num: 10, short: 'Oct', name: 'October' },
  { num: 11, short: 'Nov', name: 'November' },
  { num: 12, short: 'Dec', name: 'December' },
];

export const DATE_CATEGORIES = [
  { id: 'birthday', label: 'Birthday' },
  { id: 'anniversary', label: 'Anniversary' },
  { id: 'holiday', label: 'Holiday' },
  { id: 'renewal', label: 'Renewal' },
  { id: 'event', label: 'Event' },
];
