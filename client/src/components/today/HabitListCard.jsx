import { useState } from 'react';
import { Check, Flame, Pencil, Plus, Trash2, X } from 'lucide-react';
import { Card } from '../common/Card';
import { Button } from '../common/Button';
import { EmptyState } from '../common/EmptyState';

export function HabitListCard({
  habits = [],
  fullDayStreak = 0,
  onToggle,
  onCreate,
  onUpdate,
  onDelete,
}) {
  const [editingMode, setEditingMode] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newCue, setNewCue] = useState('');
  const [adding, setAdding] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [editTitle, setEditTitle] = useState('');
  const [editCue, setEditCue] = useState('');

  const doneCount = habits.filter((h) => h.completedToday).length;
  const allDone = habits.length > 0 && doneCount === habits.length;

  async function handleAdd(e) {
    e.preventDefault();
    if (!newTitle.trim()) return;
    setAdding(true);
    try {
      await onCreate({ title: newTitle.trim(), cue: newCue.trim() });
      setNewTitle('');
      setNewCue('');
    } finally {
      setAdding(false);
    }
  }

  async function saveEdit(id) {
    if (!editTitle.trim()) return;
    await onUpdate(id, { title: editTitle.trim(), cue: editCue.trim() });
    setEditingId(null);
  }

  return (
    <Card className="p-5 sm:p-6">
      <div className="flex items-center justify-between gap-3 mb-4">
        <div>
          <h3 className="font-display font-bold text-lg text-white">Habits</h3>
          <p className="text-xs text-white/45 mt-0.5">
            {doneCount} of {habits.length} done today
          </p>
        </div>
        <button
          onClick={() => setEditingMode((v) => !v)}
          className="text-xs font-semibold text-accent hover:underline transition px-2 py-1"
        >
          {editingMode ? 'Done' : 'Edit'}
        </button>
      </div>

      {allDone && (
        <div className="mb-4 px-4 py-2.5 rounded-2xl bg-accent-soft border border-accent/40 text-xs font-semibold text-accent flex items-center gap-2 animate-fade-in">
          <Flame className="w-4 h-4 shrink-0" />
          Every habit complete today! Streak locked in.
        </div>
      )}

      {habits.length === 0 ? (
        <EmptyState
          title="No habits yet"
          description="Start with 3 simple daily habits — not 10."
        />
      ) : (
        <ul className="space-y-2">
          {habits.map((h) => (
            <li
              key={h._id}
              className={`group flex items-center gap-3 p-3 rounded-2xl border transition-all ${
                h.completedToday
                  ? 'bg-white/[0.03] border-white/[0.06]'
                  : 'bg-white/[0.04] border-white/[0.08] hover:border-white/20'
              }`}
            >
              {editingId === h._id ? (
                <div className="flex-1 space-y-2">
                  <input
                    value={editTitle}
                    onChange={(e) => setEditTitle(e.target.value)}
                    className="w-full rounded-xl bg-black/40 border border-white/15 px-3 py-1.5 text-sm text-white focus:outline-none focus:border-accent"
                    placeholder="Habit name"
                  />
                  <div className="flex items-center gap-2">
                    <input
                      value={editCue}
                      onChange={(e) => setEditCue(e.target.value)}
                      className="flex-1 rounded-xl bg-black/40 border border-white/15 px-3 py-1.5 text-xs text-white/80 focus:outline-none focus:border-accent"
                      placeholder="Cue (e.g. When I wake up)"
                    />
                    <Button size="xs" onClick={() => saveEdit(h._id)}>
                      Save
                    </Button>
                    <button
                      onClick={() => setEditingId(null)}
                      className="p-1.5 text-white/40 hover:text-white"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ) : (
                <>
                  <button
                    onClick={() => onToggle(h._id)}
                    aria-label={`Toggle ${h.title}`}
                    className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 transition-all active:scale-90 ${
                      h.completedToday
                        ? 'bg-accent text-[var(--accent-ink)] shadow-[0_0_14px_-2px_var(--accent)]'
                        : 'border-2 border-white/25 hover:border-accent/70'
                    }`}
                  >
                    {h.completedToday && <Check className="w-4 h-4 stroke-[3]" />}
                  </button>

                  <div className="flex-1 min-w-0">
                    <p
                      className={`text-sm font-medium transition-all ${
                        h.completedToday ? 'line-through text-white/45' : 'text-white'
                      }`}
                    >
                      {h.title}
                    </p>
                    {h.cue && <p className="text-[11px] text-white/40 truncate mt-0.5">{h.cue}</p>}
                  </div>

                  {h.streak > 0 && !editingMode && (
                    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-white/[0.06] text-[10px] font-semibold text-white/65 tabular-nums shrink-0">
                      <Flame className="w-3 h-3 text-accent" />
                      {h.streak}d
                    </span>
                  )}

                  {editingMode && (
                    <div className="flex items-center gap-1 shrink-0">
                      <button
                        onClick={() => {
                          setEditingId(h._id);
                          setEditTitle(h.title);
                          setEditCue(h.cue || '');
                        }}
                        className="p-1.5 rounded-xl text-white/50 hover:text-white hover:bg-white/10 transition"
                        aria-label="Edit habit"
                      >
                        <Pencil className="w-3.5 h-3.5" />
                      </button>
                      <button
                        onClick={() => onDelete(h._id)}
                        className="p-1.5 rounded-xl text-white/50 hover:text-rose-400 hover:bg-rose-500/10 transition"
                        aria-label="Delete habit"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  )}
                </>
              )}
            </li>
          ))}
        </ul>
      )}

      {/* Quick add habit form */}
      <form onSubmit={handleAdd} className="mt-4 pt-4 border-t border-white/[0.07] space-y-2">
        <div className="flex gap-2">
          <input
            value={newTitle}
            onChange={(e) => setNewTitle(e.target.value)}
            placeholder="Add a daily habit..."
            className="flex-1 rounded-2xl bg-white/[0.04] border border-white/10 px-3.5 py-2 text-xs text-white placeholder:text-white/35 focus:outline-none focus:border-accent/60"
          />
          <Button type="submit" size="sm" disabled={adding || !newTitle.trim()}>
            <Plus className="w-3.5 h-3.5" />
            Add
          </Button>
        </div>
        {newTitle.trim() && (
          <input
            value={newCue}
            onChange={(e) => setNewCue(e.target.value)}
            placeholder="When do you do it? (optional cue, e.g. After coffee)"
            className="w-full rounded-2xl bg-white/[0.03] border border-white/10 px-3.5 py-1.5 text-[11px] text-white/80 placeholder:text-white/30 focus:outline-none focus:border-accent/50"
          />
        )}
      </form>

      {/* Streak footer */}
      <div className="mt-4 flex items-center justify-between text-xs text-white/45">
        <span className="flex items-center gap-1.5">
          <Flame className={`w-3.5 h-3.5 ${fullDayStreak > 0 ? 'text-accent' : 'text-white/30'}`} />
          <strong className="text-white/85 tabular-nums">{fullDayStreak}</strong> full{' '}
          {fullDayStreak === 1 ? 'day' : 'days'} in a row
        </span>
      </div>
    </Card>
  );
}
