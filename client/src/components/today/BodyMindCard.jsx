import { BookOpen, Droplets, Dumbbell, Minus, Moon, Plus } from 'lucide-react';
import { Card } from '../common/Card';

export function BodyMindCard({ log, targets, onUpdate }) {
  const waterTarget = targets?.waterGlasses || 8;
  const sleepTarget = targets?.sleepHours || 8;
  const readingTarget = targets?.readingPages || 20;

  const water = log?.waterGlasses || 0;
  const sleep = log?.sleepHours || 0;
  const reading = log?.readingPages || 0;
  const training = Boolean(log?.trainingDone);

  const waterPct = Math.min(100, Math.round((water / waterTarget) * 100));
  const readPct = Math.min(100, Math.round((reading / readingTarget) * 100));

  return (
    <Card className="p-5 sm:p-6">
      <div className="mb-4">
        <h3 className="font-display font-bold text-lg text-white">Body & Mind</h3>
        <p className="text-xs text-white/45 mt-0.5">Water, sleep, training, and reading — one tap each.</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {/* Water */}
        <div className="p-4 rounded-2xl bg-white/[0.04] border border-white/[0.08] space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-white/80 flex items-center gap-1.5">
              <Droplets className="w-4 h-4 text-sky-400" />
              Water
            </span>
            <span className="text-xs font-bold text-white tabular-nums">
              {water} / {waterTarget}
            </span>
          </div>
          <div className="h-2 rounded-full bg-white/10 overflow-hidden">
            <div
              className="h-full rounded-full bg-accent transition-all duration-300"
              style={{ width: `${waterPct}%` }}
            />
          </div>
          <div className="flex items-center justify-between gap-2">
            <button
              onClick={() => onUpdate({ waterGlasses: Math.max(0, water - 1) })}
              className="flex-1 h-8 rounded-xl bg-white/[0.06] hover:bg-white/[0.12] flex items-center justify-center text-white transition"
              aria-label="Remove water glass"
            >
              <Minus className="w-3.5 h-3.5" />
            </button>
            <button
              onClick={() => onUpdate({ waterGlasses: Math.min(30, water + 1) })}
              className="flex-1 h-8 rounded-xl bg-accent text-[var(--accent-ink)] font-bold flex items-center justify-center hover:brightness-105 transition"
              aria-label="Add water glass"
            >
              <Plus className="w-3.5 h-3.5 stroke-[2.5]" />
            </button>
          </div>
        </div>

        {/* Sleep */}
        <div className="p-4 rounded-2xl bg-white/[0.04] border border-white/[0.08] space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-white/80 flex items-center gap-1.5">
              <Moon className="w-4 h-4 text-indigo-300" />
              Sleep
            </span>
            <span className="text-xs font-bold text-white tabular-nums">
              {sleep}h / {sleepTarget}h
            </span>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => onUpdate({ sleepHours: Math.max(0, Number((sleep - 0.5).toFixed(1))) })}
              className="w-8 h-8 rounded-xl bg-white/[0.06] hover:bg-white/[0.12] flex items-center justify-center text-white transition"
              aria-label="Decrease sleep hours"
            >
              <Minus className="w-3.5 h-3.5" />
            </button>
            <input
              type="range"
              min={0}
              max={12}
              step={0.5}
              value={sleep}
              onChange={(e) => onUpdate({ sleepHours: Number(e.target.value) })}
              className="lifeos-slider flex-1"
            />
            <button
              onClick={() => onUpdate({ sleepHours: Math.min(16, Number((sleep + 0.5).toFixed(1))) })}
              className="w-8 h-8 rounded-xl bg-white/[0.06] hover:bg-white/[0.12] flex items-center justify-center text-white transition"
              aria-label="Increase sleep hours"
            >
              <Plus className="w-3.5 h-3.5" />
            </button>
          </div>
          <p className="text-[11px] text-white/40">
            {sleep >= sleepTarget ? 'Fully recharged' : sleep >= 7 ? 'Solid rest' : sleep > 0 ? 'Aim for deeper sleep tonight' : 'Log last night’s sleep'}
          </p>
        </div>

        {/* Training toggle */}
        <button
          onClick={() => onUpdate({ trainingDone: !training })}
          className={`p-4 rounded-2xl border text-left transition-all flex items-center justify-between gap-3 ${
            training
              ? 'bg-accent-soft border-accent/50'
              : 'bg-white/[0.04] border-white/[0.08] hover:border-white/20'
          }`}
        >
          <div>
            <span className="text-xs font-semibold text-white flex items-center gap-1.5">
              <Dumbbell className={`w-4 h-4 ${training ? 'text-accent' : 'text-white/50'}`} />
              Training
            </span>
            <p className="text-[11px] text-white/45 mt-1">
              {training ? 'Session logged!' : 'Tap when you move'}
            </p>
          </div>
          <span
            className={`px-3 py-1 rounded-full text-[11px] font-bold ${
              training ? 'bg-accent text-[var(--accent-ink)]' : 'bg-white/10 text-white/60'
            }`}
          >
            {training ? 'Done' : 'Log'}
          </span>
        </button>

        {/* Reading pages */}
        <div className="p-4 rounded-2xl bg-white/[0.04] border border-white/[0.08] space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-white/80 flex items-center gap-1.5">
              <BookOpen className="w-4 h-4 text-amber-300" />
              Reading
            </span>
            <span className="text-xs font-bold text-white tabular-nums">
              {reading} / {readingTarget}p
            </span>
          </div>
          <div className="h-2 rounded-full bg-white/10 overflow-hidden">
            <div
              className="h-full rounded-full bg-amber-300 transition-all duration-300"
              style={{ width: `${readPct}%` }}
            />
          </div>
          <div className="flex gap-1.5 pt-0.5">
            {[5, 10, 20].map((inc) => (
              <button
                key={inc}
                onClick={() => onUpdate({ readingPages: Math.min(500, reading + inc) })}
                className="flex-1 py-1 rounded-lg bg-white/[0.06] hover:bg-white/[0.12] text-[10px] font-semibold text-white/80 transition"
              >
                +{inc}p
              </button>
            ))}
            {reading > 0 && (
              <button
                onClick={() => onUpdate({ readingPages: 0 })}
                className="px-2 py-1 rounded-lg text-[10px] text-white/40 hover:text-white transition"
              >
                Reset
              </button>
            )}
          </div>
        </div>
      </div>
    </Card>
  );
}
