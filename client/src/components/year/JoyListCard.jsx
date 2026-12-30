import { useState } from 'react';
import { Check, Plus, Sparkles, Trash2 } from 'lucide-react';
import { Card } from '../common/Card';
import { Button } from '../common/Button';

export function JoyListCard({ items = [], onCreate, onToggle, onDelete }) {
  const [title, setTitle] = useState('');
  const doneCount = items.filter((i) => i.completed).length;

  async function handleAdd(e) {
    e.preventDefault();
    if (!title.trim()) return;
    await onCreate(title.trim());
    setTitle('');
  }

  return (
    <Card className="p-5 sm:p-6 space-y-4">
      <div className="flex items-start justify-between gap-2">
        <div>
          <h3 className="font-display font-bold text-xl text-white flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-accent" />
            27 Things for 2027
          </h3>
          <p className="text-xs text-white/45 mt-0.5">
            Small joys to do once this year ({doneCount} / 27 completed).
          </p>
        </div>
      </div>

      <form onSubmit={handleAdd} className="flex gap-2">
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Add a small joy (e.g. Watch a sunrise from a rooftop)..."
          className="flex-1 rounded-2xl bg-white/[0.04] border border-white/10 px-4 py-2 text-xs text-white placeholder:text-white/35 focus:outline-none focus:border-accent/60"
        />
        <Button type="submit" size="sm" disabled={!title.trim()}>
          <Plus className="w-3.5 h-3.5" />
          Add
        </Button>
      </form>

      {items.length === 0 ? (
        <p className="text-xs text-white/45 py-4 text-center">
          Start your list of 27 fun, restorative experiences to enjoy in 2027.
        </p>
      ) : (
        <ul className="grid sm:grid-cols-2 gap-2">
          {items.map((item) => (
            <li
              key={item._id}
              className="group flex items-center gap-2.5 p-2.5 rounded-2xl bg-white/[0.03] border border-white/[0.07]"
            >
              <button
                onClick={() => onToggle(item._id)}
                className={`w-5 h-5 rounded-full flex items-center justify-center shrink-0 transition ${
                  item.completed
                    ? 'bg-accent text-[var(--accent-ink)]'
                    : 'border border-white/30 hover:border-accent'
                }`}
              >
                {item.completed && <Check className="w-3 h-3 stroke-[3]" />}
              </button>
              <span
                className={`flex-1 text-xs truncate ${
                  item.completed ? 'line-through text-white/40' : 'text-white/80'
                }`}
              >
                {item.title}
              </span>
              <button
                onClick={() => onDelete(item._id)}
                className="opacity-0 group-hover:opacity-100 text-white/35 hover:text-rose-400 transition"
                aria-label="Delete joy item"
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            </li>
          ))}
        </ul>
      )}
    </Card>
  );
}
