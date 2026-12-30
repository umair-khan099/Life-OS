import { MONTHS } from '../../constants/categories';
import { SkyBanner } from '../common/SkyBanner';

export function MonthGridCard({ monthPlans = [], importantDates = [], onSelectMonth }) {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3.5">
      {MONTHS.map((m) => {
        const plans = monthPlans.filter((p) => p.month === m.num);
        const doneCount = plans.filter((p) => p.completed).length;
        const datesInMonth = importantDates.filter((d) => {
          const [, mo] = d.date.split('-');
          return Number(mo) === m.num;
        });

        const currentMonth = new Date().getMonth() + 1;
        const isCurrent = m.num === currentMonth;

        return (
          <button
            key={m.num}
            onClick={() => onSelectMonth(m)}
            className={`group text-left rounded-3xl overflow-hidden glass-card transition-all hover:border-accent/60 hover:-translate-y-0.5 flex flex-col ${
              isCurrent ? 'ring-2 ring-[var(--accent)] ring-offset-2 ring-offset-obsidian' : ''
            }`}
          >
            <SkyBanner compact sunProgress={0.35 + (m.num / 12) * 0.55} className="h-20 w-full">
              <div className="h-full p-3 flex items-end justify-between bg-gradient-to-t from-black/65 to-transparent">
                <span className="font-display font-bold text-lg text-white leading-none">{m.short}</span>
                <span className="text-[10px] font-bold text-accent tabular-nums">
                  {plans.length > 0 ? `${doneCount}/${plans.length} done` : 'Plan'}
                </span>
              </div>
            </SkyBanner>

            <div className="p-3.5 flex-1 flex flex-col justify-between gap-2 w-full">
              {plans.length === 0 ? (
                <p className="text-[11px] text-white/35 italic">Tap to add up to 3 plans</p>
              ) : (
                <ul className="space-y-1">
                  {plans.slice(0, 3).map((p) => (
                    <li
                      key={p._id}
                      className={`text-[11px] leading-snug line-clamp-2 ${
                        p.completed ? 'line-through text-white/35' : 'text-white/80'
                      }`}
                    >
                      {p.title}
                    </li>
                  ))}
                </ul>
              )}

              {datesInMonth.length > 0 && (
                <div className="pt-1.5 border-t border-white/[0.06] space-y-0.5">
                  {datesInMonth.slice(0, 2).map((d) => (
                    <p key={d._id} className="text-[10px] font-semibold text-accent truncate">
                      {Number(d.date.slice(8, 10))} {m.short}: {d.title}
                    </p>
                  ))}
                  {datesInMonth.length > 2 && (
                    <p className="text-[9px] text-white/40">+{datesInMonth.length - 2} more dates</p>
                  )}
                </div>
              )}
            </div>
          </button>
        );
      })}
    </div>
  );
}
