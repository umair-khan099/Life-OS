import { useState } from 'react';
import { Check, Plus, Sparkles, Trash2 } from 'lucide-react';
import { Card } from '../common/Card';
import { Button } from '../common/Button';
import { EmptyState } from '../common/EmptyState';

export function TopThreeCard({ tasks = [], onToggle, onCreate, onDelete, onPullFromGoals }) {
  const [title, setTitle] = useState('');
  const [adding, setAdding] = useState(false);
  const [pulling, setPulling] = useState(false);

  const topTasks = tasks.filter((t) => t.isTopThree);
  const extraTasks = tasks.filter((t) => !t.isTopThree);
  const isFull = topTasks.length >= 3;

  async function handleAdd(e) {
    e.preventDefault();
    if (!title.trim()) return;
    setAdding(true);
    try {
      await onCreate({ title: title.trim(), isTopThree: !isFull });
      setTitle('');
    } finally {
      setAdding(false);
    }
  }

  async function handlePull() {
    setPulling(true);
    try {
      await onPullFromGoals();
    } finally {
      setPulling(false);
    }
  }

  const renderTask = (task) => (
    <li
      key={task._id}
      className="group flex items-center gap-3 p-3 rounded-2xl bg-white/[0.04] border border-white/[0.08] hover:border-white/20 transition"
    >
      <button
        onClick={() => onToggle(task)}
        aria-label={`Toggle ${task.title}`}
        className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 transition active:scale-90 ${
          task.completed
            ? 'bg-accent text-[var(--accent-ink)]'
            : 'border-2 border-white/25 hover:border-accent/70'
        }`}
      >
        {task.completed && <Check className="w-4 h-4 stroke-[3]" />}
      </button>
      <span
        className={`flex-1 text-sm leading-snug ${
          task.completed ? 'line-through text-white/40' : 'text-white'
        }`}
      >
        {task.title}
      </span>
      <button
        onClick={() => onDelete(task._id)}
        className="opacity-0 group-hover:opacity-100 p-1.5 rounded-xl text-white/40 hover:text-rose-400 hover:bg-rose-500/10 transition"
        aria-label="Delete task"
      >
        <Trash2 className="w-3.5 h-3.5" />
      </button>
    </li>
  );

  return (
    <Card className="p-5 sm:p-6">
      <div className="flex items-center justify-between gap-2 mb-4">
        <div>
          <h3 className="font-display font-bold text-lg text-white">Top 3</h3>
          <p className="text-xs text-white/45 mt-0.5">
            {topTasks.filter((t) => t.completed).length} of {topTasks.length || 3} priorities complete
          </p>
        </div>
        <button
          onClick={handlePull}
          disabled={pulling || isFull}
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-accent hover:underline disabled:opacity-40 disabled:no-underline transition"
        >
          <Sparkles className="w-3.5 h-3.5" />
          {pulling ? 'Pulling...' : 'Pull from goals'}
        </button>
      </div>

      {topTasks.length === 0 ? (
        <EmptyState
          title="Pick your top 3 for today"
          description='Add your must-win tasks or tap "Pull from goals" to import active next steps.'
        />
      ) : (
        <ul className="space-y-2">{topTasks.map(renderTask)}</ul>
      )}

      {extraTasks.length > 0 && (
        <div className="mt-4 pt-3 border-t border-white/[0.06]">
          <p className="text-[11px] font-semibold uppercase tracking-wider text-white/35 mb-2">
            Bonus tasks
          </p>
          <ul className="space-y-2">{extraTasks.map(renderTask)}</ul>
        </div>
      )}

      <form onSubmit={handleAdd} className="mt-4 pt-4 border-t border-white/[0.07] flex gap-2">
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder={isFull ? 'Add a bonus task...' : 'Add a top 3 priority...'}
          className="flex-1 rounded-2xl bg-white/[0.04] border border-white/10 px-3.5 py-2 text-xs text-white placeholder:text-white/35 focus:outline-none focus:border-accent/60"
        />
        <Button type="submit" size="sm" disabled={adding || !title.trim()}>
          <Plus className="w-3.5 h-3.5" />
          Add
        </Button>
      </form>
    </Card>
  );
}
