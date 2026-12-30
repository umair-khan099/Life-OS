import { Check, Pencil } from 'lucide-react';
import { GoalArtwork } from '../common/GoalArtwork';

export function GoalPosterCard({ goal, onEdit, onToggleMilestone }) {
  const milestones = goal.milestones || [];
  const doneMilestones = milestones.filter((m) => m.completed).length;

  return (
    <div className="group glass-card glass-card-hover rounded-3xl overflow-hidden flex flex-col">
      {/* Poster Artwork Header */}
      <div className="relative h-44 overflow-hidden">
        <GoalArtwork type={goal.artwork || 'rocket'} />
        <div className="absolute inset-0 bg-gradient-to-t from-[#121611] via-black/15 to-transparent" />

        <div className="absolute top-3 left-3 right-3 flex items-center justify-between">
          <span className="px-2.5 py-1 rounded-full bg-black/50 backdrop-blur-md border border-white/10 text-[10px] font-semibold text-white/90">
            {goal.category} · {goal.quarter}
          </span>
          <button
            onClick={() => onEdit(goal)}
            className="w-8 h-8 rounded-full bg-black/50 backdrop-blur-md border border-white/15 text-white/80 hover:text-accent hover:border-accent/60 flex items-center justify-center transition"
            aria-label={`Edit ${goal.title}`}
          >
            <Pencil className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="absolute bottom-3 left-4 right-4">
          <h3 className="font-display font-bold text-xl text-white leading-tight drop-shadow">
            {goal.title}
          </h3>
          {goal.nextStep && (
            <p className="text-xs text-white/75 truncate mt-1">
              <span className="text-accent font-semibold">Next:</span> {goal.nextStep}
            </p>
          )}
        </div>
      </div>

      {/* Body & Progress */}
      <div className="p-4 flex-1 flex flex-col justify-between gap-4">
        <div className="space-y-3">
          {goal.description && (
            <p className="text-xs text-white/55 line-clamp-2 leading-relaxed">{goal.description}</p>
          )}

          {milestones.length > 0 && (
            <ul className="space-y-1.5">
              {milestones.slice(0, 4).map((m) => (
                <li key={m._id} className="flex items-center gap-2">
                  <button
                    onClick={() => onToggleMilestone(goal._id, m._id)}
                    className={`w-4 h-4 rounded-full flex items-center justify-center shrink-0 transition ${
                      m.completed
                        ? 'bg-accent text-[var(--accent-ink)]'
                        : 'border border-white/30 hover:border-accent'
                    }`}
                    aria-label={`Toggle milestone ${m.title}`}
                  >
                    {m.completed && <Check className="w-2.5 h-2.5 stroke-[3]" />}
                  </button>
                  <span
                    className={`text-[11px] truncate ${
                      m.completed ? 'line-through text-white/40' : 'text-white/75'
                    }`}
                  >
                    {m.title}
                  </span>
                </li>
              ))}
              {milestones.length > 4 && (
                <li className="text-[10px] text-white/35 pl-6">+{milestones.length - 4} more steps</li>
              )}
            </ul>
          )}
        </div>

        <div className="space-y-1.5">
          <div className="flex items-center justify-between text-[11px]">
            <span className="text-white/45">
              {milestones.length ? `${doneMilestones}/${milestones.length} milestones` : 'Progress'}
            </span>
            <strong className="text-accent tabular-nums">{goal.progress || 0}%</strong>
          </div>
          <div className="h-2 rounded-full bg-white/10 overflow-hidden">
            <div
              className="h-full rounded-full bg-accent transition-all duration-300"
              style={{ width: `${goal.progress || 0}%` }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
