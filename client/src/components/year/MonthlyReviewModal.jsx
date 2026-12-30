import { useEffect, useState } from 'react';
import { Modal } from '../common/Modal';
import { Button } from '../common/Button';
import { Textarea } from '../common/Input';
import { MONTHS } from '../../constants/categories';

export function MonthlyReviewModal({ open, onClose, initialMonth = 1, goals = [], reviews = [], onSave }) {
  const [month, setMonth] = useState(initialMonth);
  const [progressMap, setProgressMap] = useState({});
  const [wentWell, setWentWell] = useState('');
  const [gotInTheWay, setGotInTheWay] = useState('');
  const [changesNext, setChangesNext] = useState('');
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (open) {
      setMonth(initialMonth);
    }
  }, [open, initialMonth]);

  useEffect(() => {
    if (!open) return;
    const existing = reviews.find((r) => r.month === month);
    const map = {};
    for (const g of goals) {
      const snap = existing?.goalSnapshots?.find((s) => s.goalId === g._id || s.goalId?.toString?.() === g._id);
      map[g._id] = snap ? snap.progress : g.progress || 0;
    }
    setProgressMap(map);
    setWentWell(existing?.wentWell || '');
    setGotInTheWay(existing?.gotInTheWay || '');
    setChangesNext(existing?.changesNext || '');
  }, [open, month, goals, reviews]);

  const monthObj = MONTHS.find((m) => m.num === month) || MONTHS[0];
  const prevReview = reviews.find((r) => r.month === month - 1);

  async function handleSave(e) {
    e.preventDefault();
    setSaving(true);
    try {
      const goalSnapshots = goals.map((g) => ({
        goalId: g._id,
        title: g.title,
        progress: Number(progressMap[g._id] ?? g.progress ?? 0),
      }));
      await onSave(month, {
        year: 2027,
        goalSnapshots,
        wentWell: wentWell.trim(),
        gotInTheWay: gotInTheWay.trim(),
        changesNext: changesNext.trim(),
      });
      onClose();
    } finally {
      setSaving(false);
    }
  }

  return (
    <Modal
      open={open}
      onClose={onClose}
      title={`${monthObj.name} check-in`}
      subtitle="Move the sliders for each goal, then answer three quick reflection prompts."
      maxWidth="max-w-xl"
    >
      <form onSubmit={handleSave} className="space-y-5">
        {/* Month selector */}
        <div className="flex gap-1.5 overflow-x-auto pb-1">
          {MONTHS.map((m) => {
            const hasReview = reviews.some((r) => r.month === m.num);
            const active = m.num === month;
            return (
              <button
                key={m.num}
                type="button"
                onClick={() => setMonth(m.num)}
                className={`px-3 py-1 rounded-full text-xs font-semibold shrink-0 border transition ${
                  active
                    ? 'bg-accent text-[var(--accent-ink)] border-accent'
                    : hasReview
                    ? 'bg-accent-soft border-accent/40 text-accent'
                    : 'bg-white/[0.04] border-white/10 text-white/60 hover:text-white'
                }`}
              >
                {m.short}
              </button>
            );
          })}
        </div>

        {/* Goal Sliders (mirrors Page 15 of Focus 2027 PDF) */}
        {goals.length > 0 && (
          <div className="space-y-4">
            {goals.map((g) => {
              const val = progressMap[g._id] ?? g.progress ?? 0;
              const prevSnap = prevReview?.goalSnapshots?.find((s) => s.goalId === g._id);
              return (
                <div key={g._id} className="space-y-1.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-sm font-medium text-white truncate">{g.title}</span>
                    <strong className="text-sm font-bold text-accent tabular-nums">{val}%</strong>
                  </div>
                  <input
                    type="range"
                    min={0}
                    max={100}
                    step={5}
                    value={val}
                    onChange={(e) => setProgressMap((p) => ({ ...p, [g._id]: Number(e.target.value) }))}
                    className="lifeos-slider"
                  />
                  {prevSnap && (
                    <p className="text-[10px] text-white/40">{prevSnap.progress}% last month</p>
                  )}
                </div>
              );
            })}
          </div>
        )}

        {/* Three Reflection Questions */}
        <div className="space-y-3 pt-3 border-t border-white/10">
          <Textarea
            label="What went well?"
            value={wentWell}
            onChange={(e) => setWentWell(e.target.value)}
            rows={2}
            placeholder="Wins, habits that stuck, proud moments..."
          />
          <Textarea
            label="What got in the way?"
            value={gotInTheWay}
            onChange={(e) => setGotInTheWay(e.target.value)}
            rows={2}
            placeholder="Friction, distractions, over-committing..."
          />
          <Textarea
            label="What changes next month?"
            value={changesNext}
            onChange={(e) => setChangesNext(e.target.value)}
            rows={2}
            placeholder="One small adjustment to test next month..."
          />
        </div>

        <div className="flex justify-end gap-2">
          <Button variant="ghost" onClick={onClose}>
            Cancel
          </Button>
          <Button type="submit" disabled={saving}>
            {saving ? 'Saving...' : `Save ${monthObj.short} check-in`}
          </Button>
        </div>
      </form>
    </Modal>
  );
}
