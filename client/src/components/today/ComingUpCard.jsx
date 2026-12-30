import { Link } from 'react-router-dom';
import { CalendarHeart, ChevronRight } from 'lucide-react';
import { Card } from '../common/Card';
import { formatShortDay } from '../../utils/dates';

export function ComingUpCard({ dates = [] }) {
  return (
    <Card className="p-5 sm:p-6">
      <div className="flex items-center justify-between gap-2 mb-3">
        <h3 className="font-display font-bold text-base text-white flex items-center gap-2">
          <CalendarHeart className="w-4 h-4 text-accent" />
          Coming up
        </h3>
        <Link
          to="/year"
          className="text-xs font-semibold text-accent hover:underline inline-flex items-center gap-0.5"
        >
          Year
          <ChevronRight className="w-3.5 h-3.5" />
        </Link>
      </div>

      {dates.length === 0 ? (
        <p className="text-xs text-white/45 py-2">
          No upcoming dates yet. Add birthdays, renewals, or holidays in the Year tab.
        </p>
      ) : (
        <ul className="space-y-2">
          {dates.map((d) => {
            const short = formatShortDay(d.date);
            return (
              <li
                key={d._id}
                className="flex items-center gap-3 p-2.5 rounded-2xl bg-white/[0.03] border border-white/[0.06]"
              >
                <div className="w-10 h-10 rounded-xl bg-white/[0.06] flex flex-col items-center justify-center shrink-0">
                  <span className="text-xs font-bold text-white leading-none">{short.day}</span>
                  <span className="text-[9px] uppercase text-white/50 mt-0.5">{short.monthShort}</span>
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-xs font-semibold text-white truncate">{d.title}</p>
                  <p className="text-[10px] text-white/40 capitalize">{d.category}</p>
                </div>
                <span className="text-[10px] font-semibold text-accent shrink-0 tabular-nums">
                  {d.daysUntil === 0 ? 'Today' : d.daysUntil === 1 ? 'Tomorrow' : `in ${d.daysUntil}d`}
                </span>
              </li>
            );
          })}
        </ul>
      )}
    </Card>
  );
}
