import { useState } from 'react';
import { Check, Plus, Trash2 } from 'lucide-react';
import { Modal } from '../common/Modal';
import { Button } from '../common/Button';

export function MonthPlanModal({ open, onClose, month, plans = [], onCreate, onToggle, onDelete, onOpenReview }) {
  const [title, setTitle] = useState('');
  const [adding, setAdding] = useState(false);

  if (!month) return null;

  async function handleAdd(e) {
    e.preventDefault();
    if (!title.trim()) return;
    setAdding(true);
    try {
      await onCreate(month.num, title.trim());
      setTitle('');
    } finally {
      setAdding(false);
    }
  }

  return (
    <Modal
      open={open}
      onClose={onClose}
      title={`${month.name} 2027`}
      subtitle="Keep it focused — up to three meaningful priorities for this month."
    >
      <div className="space-y-4">
        {plans.length === 0 ? (
          <p className="text-xs text-white/45 py-4 text-center">No plans for {month.name} yet.</p>
        ) : (
          <ul className="space-y-2">
            {plans.map((p) => (
              <li
                key={p._id}
                className="flex items-center gap-3 p-3 rounded-2xl bg-white/[0.04] border border-white/10"
              >
                <button
                  onClick={() => onToggle(p)}
                  className={`w-6 h-6 rounded-full flex items-center justify-center shrink-0 transition ${
                    p.completed
                      ? 'bg-accent text-[var(--accent-ink)]'
                      : 'border-2 border-white/25 hover:border-accent'
                  }`}
                >
                  {p.completed && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                </button>
                <span className={`flex-1 text-sm ${p.completed ? 'line-through text-white/40' : 'text-white'}`}>
                  {p.title}
                </span>
                <button
                  onClick={() => onDelete(p._id)}
                  className="p-1.5 text-white/40 hover:text-rose-400 transition"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </li>
            ))}
          </ul>
        )}

        <form onSubmit={handleAdd} className="flex gap-2">
          <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder={plans.length >= 3 ? 'Add an extra plan...' : `Plan #${plans.length + 1} for ${month.short}...`}
            className="flex-1 rounded-2xl bg-white/[0.05] border border-white/10 px-4 py-2 text-xs text-white placeholder:text-white/35 focus:outline-none focus:border-accent/60"
          />
          <Button type="submit" size="sm" disabled={adding || !title.trim()}>
            <Plus className="w-3.5 h-3.5" />
            Add
          </Button>
        </form>

        <div className="pt-3 border-t border-white/10 flex items-center justify-between">
          <Button
            variant="outline"
            size="sm"
            onClick={() => {
              onClose();
              onOpenReview(month.num);
            }}
          >
            Open {month.short} check-in
          </Button>
          <Button variant="ghost" size="sm" onClick={onClose}>
            Done
          </Button>
        </div>
      </div>
    </Modal>
  );
}
