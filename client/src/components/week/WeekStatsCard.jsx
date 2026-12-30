import { Bar, BarChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { Card } from '../common/Card';
import { WEEK_CATEGORIES } from '../../constants/categories';
import { formatShortDay } from '../../utils/dates';
import { useTheme } from '../../context/ThemeContext';

export function WeekStatsCard({ stats }) {
  const { theme } = useTheme();
  const total = stats?.totalHours || 0;
  const catHours = stats?.categoryHours || { Work: 0, Health: 0, Personal: 0, Meeting: 0 };

  const catColor = (id) => (id === 'Work' ? theme.accent : WEEK_CATEGORIES.find((c) => c.id === id)?.hex);

  const chartData = (stats?.dailyBreakdown || []).map((d) => ({
    label: formatShortDay(d.date).weekday,
    Work: d.Work,
    Health: d.Health,
    Personal: d.Personal,
    Meeting: d.Meeting,
  }));

  return (
    <Card className="p-5 sm:p-6 space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
        <div>
          <p className="text-xs text-white/45 font-medium">Weekly time allocation</p>
          <p className="font-display font-bold text-2xl text-white tabular-nums mt-0.5">
            {total.toFixed(1)} <span className="text-sm font-normal text-white/50">hours planned</span>
          </p>
        </div>
        <span className="text-xs text-white/45 tabular-nums">
          {stats?.blockCount || 0} blocks scheduled
        </span>
      </div>

      {/* Horizontal Stacked Progress Bar (mirrors Focus 2027 PDF Week view) */}
      <div className="h-4 rounded-full bg-white/[0.06] overflow-hidden flex gap-0.5 p-0.5">
        {total === 0 ? (
          <div className="w-full h-full rounded-full bg-white/[0.04]" />
        ) : (
          WEEK_CATEGORIES.map((c) => {
            const hrs = catHours[c.id] || 0;
            if (hrs <= 0) return null;
            const pct = (hrs / total) * 100;
            return (
              <div
                key={c.id}
                style={{ width: `${pct}%`, backgroundColor: catColor(c.id) }}
                className="h-full rounded-full transition-all duration-300"
                title={`${c.label}: ${hrs}h`}
              />
            );
          })
        )}
      </div>

      {/* Legend pills */}
      <div className="flex flex-wrap gap-x-5 gap-y-2">
        {WEEK_CATEGORIES.map((c) => (
          <div key={c.id} className="flex items-center gap-2 text-xs">
            <span className="w-2.5 h-2.5 rounded-full shrink-0" style={{ backgroundColor: catColor(c.id) }} />
            <span className="text-white/65">{c.label}</span>
            <strong className="text-white tabular-nums">{catHours[c.id] || 0} h</strong>
          </div>
        ))}
      </div>

      {/* Daily stacked bar chart */}
      <div className="h-44 pt-2 border-t border-white/[0.06]">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={chartData} margin={{ top: 8, right: 4, left: -24, bottom: 0 }}>
            <XAxis
              dataKey="label"
              axisLine={false}
              tickLine={false}
              tick={{ fill: 'rgba(255,255,255,0.5)', fontSize: 11 }}
            />
            <YAxis
              axisLine={false}
              tickLine={false}
              tick={{ fill: 'rgba(255,255,255,0.35)', fontSize: 10 }}
            />
            <Tooltip
              cursor={{ fill: 'rgba(255,255,255,0.04)' }}
              contentStyle={{
                backgroundColor: '#141715',
                border: '1px solid rgba(255,255,255,0.12)',
                borderRadius: 14,
                fontSize: 12,
                color: '#fff',
              }}
            />
            <Bar dataKey="Work" stackId="a" fill={theme.accent} radius={[0, 0, 4, 4]} />
            <Bar dataKey="Health" stackId="a" fill="#F2F5F3" />
            <Bar dataKey="Meeting" stackId="a" fill="#7DD3C8" />
            <Bar dataKey="Personal" stackId="a" fill="#8E99A2" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </Card>
  );
}
