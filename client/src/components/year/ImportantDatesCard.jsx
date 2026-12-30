import { useState } from 'react';
import { CalendarPlus, ChevronDown, ChevronUp, Sparkles, Trash2 } from 'lucide-react';
import { Card } from '../common/Card';
import { Button } from '../common/Button';
import { DATE_CATEGORIES } from '../../constants/categories';
import { formatShortDay } from '../../utils/dates';

export function ImportantDatesCard({
  dates = [],
  longWeekends = [],
  onCreate,
  onDelete,
  onLoadHolidays,
}) {
  const [showAdd, setShowAdd] = useState(false);
  const [showAll, setShowAll] = useState(false);
  const [showWeekends, setShowWeekends] = useState(false);
  const [date, setDate] = useState('2027-01-15');
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('event');
  const [loadingPreset, setLoadingPreset] = useState(false);

  const visibleDates = showAll ? dates : dates.slice(0, 6);

  async function handleAdd(e) {
    e.preventDefault();
    if (!title.trim() || !date) return;
    await onCreate({ date, title: title.trim(), category });
    setTitle('');
    setShowAdd(false);
  }

  async function handlePreset() {
    setLoadingPreset(true);
    try {
      await onLoadHolidays();
    } finally {
      setLoadingPreset(false);
    }
  }

  return (
    <Card className="p-5 sm:p-6 space-y-4">
      <div className="flex items-start justify-between gap-2">
        <div>
          <h3 className="font-display font-bold text-xl text-white">Dates that matter</h3>
          <p className="text-xs text-white/45 mt-0.5">Birthdays, holidays, and renewals in one list.</p>
        </div>
        <Button size="sm" onClick={() => setShowAdd((v) => !v)}>
          <CalendarPlus className="w-3.5 h-3.5" />
          Add date
        </Button>
      </div>

      {showAdd && (
        <form onSubmit={handleAdd} className="p-4 rounded-2xl bg-white/[0.04] border border-white/10 space-y-2.5 animate-fade-in">
          <div className="grid sm:grid-cols-[150px_1fr_130px] gap-2">
            <input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="rounded-xl bg-[#1A1E1B] border border-white/10 px-3 py-2 text-xs text-white focus:outline-none focus:border-accent"
              required
            />
            <input
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Birthday, anniversary, renewal..."
              className="rounded-xl bg-black/30 border border-white/10 px-3 py-2 text-xs text-white placeholder:text-white/35 focus:outline-none focus:border-accent"
              required
            />
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="rounded-xl bg-[#1A1E1B] border border-white/10 px-3 py-2 text-xs text-white focus:outline-none focus:border-accent"
            >
              {DATE_CATEGORIES.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.label}
                </option>
              ))}
            </select>
          </div>
          <div className="flex justify-end gap-2">
            <Button variant="ghost" size="sm" onClick={() => setShowAdd(false)}>
              Cancel
            </Button>
            <Button type="submit" size="sm">
              Save date
            </Button>
          </div>
        </form>
      )}

      {/* Preset Pill Actions */}
      <div className="flex flex-wrap gap-2">
        <button
          onClick={handlePreset}
          disabled={loadingPreset}
          className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full border border-accent/50 bg-accent-soft text-accent text-xs font-semibold hover:brightness-110 transition"
        >
          <Sparkles className="w-3.5 h-3.5" />
          {loadingPreset ? 'Adding...' : 'Add 2027 holidays'}
        </button>
        <button
          onClick={() => setShowWeekends((v) => !v)}
          className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full border border-white/10 bg-white/[0.04] text-white/75 text-xs font-semibold hover:text-white transition"
        >
          Long weekends 2027
          {showWeekends ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
        </button>
      </div>

      {showWeekends && (
        <div className="grid sm:grid-cols-2 gap-2 p-3 rounded-2xl bg-white/[0.03] border border-white/[0.08] animate-fade-in">
          {longWeekends.map((w) => (
            <div key={w.date} className="p-2.5 rounded-xl bg-black/25">
              <p className="text-xs font-semibold text-accent">{w.title}</p>
              <p className="text-[11px] text-white/50 mt-0.5">{w.tip}</p>
            </div>
          ))}
        </div>
      )}

      {dates.length === 0 ? (
        <p className="text-xs text-white/45 py-4 text-center">
          No important dates yet. Add one above or load the 2027 holidays preset.
        </p>
      ) : (
        <ul className="divide-y divide-white/[0.06]">
          {visibleDates.map((d) => {
            const s = formatShortDay(d.date);
            return (
              <li key={d._id} className="flex items-center gap-3 py-2.5">
                <div className="w-12 shrink-0">
                  <p className="text-xs font-bold text-white leading-tight">
                    {s.day} {s.monthShort}
                  </p>
                  <p className="text-[10px] text-white/40">{s.weekday}</p>
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-xs font-semibold text-white truncate">{d.title}</p>
                  <p className="text-[10px] text-white/40 capitalize">{d.category}</p>
                </div>
                <span className="text-[10px] font-semibold text-white/50 tabular-nums shrink-0">
                  {d.daysUntil === 0
                    ? 'Today'
                    : d.daysUntil > 0
                    ? `in ${d.daysUntil}d`
                    : `${Math.abs(d.daysUntil)}d ago`}
                </span>
                <button
                  onClick={() => onDelete(d._id)}
                  className="p-1.5 text-white/30 hover:text-rose-400 transition"
                  aria-label="Delete date"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </li>
            );
          })}
        </ul>
      )}

      {dates.length > 6 && (
        <button
          onClick={() => setShowAll((v) => !v)}
          className="text-xs font-semibold text-accent hover:underline"
        >
          {showAll ? 'Show less' : `See ${dates.length - 6} more dates`}
        </button>
      )}
    </Card>
  );
}
