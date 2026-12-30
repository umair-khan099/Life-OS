import { useState } from 'react';
import { Minus, PiggyBank, Plus, Trash2 } from 'lucide-react';
import { Card } from '../common/Card';
import { Button } from '../common/Button';
import { Input } from '../common/Input';
import { EmptyState } from '../common/EmptyState';
import { formatCurrency } from '../../utils/dates';

export function SavingsJarsCard({ jars = [], currency = 'USD', onCreate, onDelta, onDelete }) {
  const [showAdd, setShowAdd] = useState(false);
  const [title, setTitle] = useState('');
  const [targetAmount, setTargetAmount] = useState('');
  const [currentAmount, setCurrentAmount] = useState('');

  const totalSaved = jars.reduce((s, j) => s + (j.currentAmount || 0), 0);
  const totalTarget = jars.reduce((s, j) => s + (j.targetAmount || 0), 0);

  async function handleAdd(e) {
    e.preventDefault();
    if (!title.trim() || !Number(targetAmount)) return;
    await onCreate({
      title: title.trim(),
      targetAmount: Number(targetAmount),
      currentAmount: Number(currentAmount) || 0,
    });
    setTitle('');
    setTargetAmount('');
    setCurrentAmount('');
    setShowAdd(false);
  }

  return (
    <Card className="p-5 sm:p-6 space-y-5">
      <div className="flex items-start justify-between gap-3">
        <div>
          <h3 className="font-display font-bold text-xl text-white flex items-center gap-2">
            <PiggyBank className="w-5 h-5 text-accent" />
            Savings Jars
          </h3>
          <p className="text-xs text-white/45 mt-1 tabular-nums">
            {formatCurrency(totalSaved, currency)} saved of {formatCurrency(totalTarget, currency)} target
          </p>
        </div>
        <Button size="sm" onClick={() => setShowAdd((v) => !v)}>
          <Plus className="w-3.5 h-3.5" />
          New jar
        </Button>
      </div>

      {showAdd && (
        <form
          onSubmit={handleAdd}
          className="p-4 rounded-2xl bg-white/[0.04] border border-white/10 space-y-3 animate-fade-in"
        >
          <Input
            label="What are you saving for?"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Japan Trip"
            required
          />
          <div className="grid grid-cols-2 gap-3">
            <Input
              label="Target amount"
              type="number"
              min={1}
              value={targetAmount}
              onChange={(e) => setTargetAmount(e.target.value)}
              placeholder="4500"
              required
            />
            <Input
              label="Saved so far"
              type="number"
              min={0}
              value={currentAmount}
              onChange={(e) => setCurrentAmount(e.target.value)}
              placeholder="0"
            />
          </div>
          <div className="flex justify-end gap-2">
            <Button variant="ghost" size="sm" onClick={() => setShowAdd(false)}>
              Cancel
            </Button>
            <Button type="submit" size="sm">
              Create jar
            </Button>
          </div>
        </form>
      )}

      {jars.length === 0 ? (
        <EmptyState
          icon={PiggyBank}
          title="No savings jars yet"
          description="Create a jar for each big thing you are saving for in 2027."
        />
      ) : (
        <div className="grid sm:grid-cols-2 gap-3">
          {jars.map((jar) => {
            const pct = Math.min(100, Math.round(((jar.currentAmount || 0) / jar.targetAmount) * 100));
            return (
              <div
                key={jar._id}
                className="relative overflow-hidden rounded-2xl border border-white/10 bg-[#111412] p-4 flex flex-col justify-between min-h-[140px]"
              >
                {/* Animated jar liquid fill */}
                <div
                  className="absolute bottom-0 inset-x-0 bg-accent/15 border-t border-accent/40 transition-all duration-500 pointer-events-none"
                  style={{ height: `${pct}%` }}
                />

                <div className="relative z-10 flex items-start justify-between gap-2">
                  <div>
                    <h4 className="font-semibold text-sm text-white">{jar.title}</h4>
                    <p className="text-[11px] text-white/55 tabular-nums mt-0.5">
                      {formatCurrency(jar.currentAmount, currency)} / {formatCurrency(jar.targetAmount, currency)}
                    </p>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <span className="text-xs font-bold text-accent tabular-nums">{pct}%</span>
                    <button
                      onClick={() => onDelete(jar._id)}
                      className="p-1 rounded-lg text-white/35 hover:text-rose-400 transition"
                      aria-label="Delete jar"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                <div className="relative z-10 flex items-center gap-1.5 mt-4">
                  <button
                    onClick={() => onDelta(jar._id, -100)}
                    className="px-2.5 py-1.5 rounded-xl bg-black/40 border border-white/10 text-[11px] font-semibold text-white/75 hover:text-white transition inline-flex items-center gap-0.5"
                  >
                    <Minus className="w-3 h-3" /> 100
                  </button>
                  <button
                    onClick={() => onDelta(jar._id, 100)}
                    className="flex-1 py-1.5 rounded-xl bg-accent text-[var(--accent-ink)] text-[11px] font-bold hover:brightness-105 transition inline-flex items-center justify-center gap-0.5"
                  >
                    <Plus className="w-3 h-3 stroke-[2.5]" /> 100
                  </button>
                  <button
                    onClick={() => onDelta(jar._id, 500)}
                    className="px-2.5 py-1.5 rounded-xl bg-white/10 hover:bg-white/20 text-[11px] font-semibold text-white transition"
                  >
                    +500
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </Card>
  );
}
