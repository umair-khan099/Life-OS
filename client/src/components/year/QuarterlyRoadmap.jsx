import { useState } from 'react';
import { Card } from '../common/Card';
import { QUARTERS } from '../../constants/categories';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';

export function QuarterlyRoadmap({ goals = [] }) {
  const [activeQ, setActiveQ] = useState('Q1');
  const filtered = goals.filter((g) => g.quarter === activeQ || g.quarter === 'ALL');

  return (
    <Card className="p-5 sm:p-6 space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
        <div>
          <h3 className="font-display font-bold text-xl text-white">Your 2027 roadmap</h3>
          <p className="text-xs text-white/45 mt-0.5">Your goals, quarter by quarter.</p>
        </div>
        <Link to="/vision" className="text-xs font-semibold text-accent hover:underline inline-flex items-center gap-1">
          Manage in Vision
          <ArrowUpRight className="w-3.5 h-3.5" />
        </Link>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
        {QUARTERS.map((q) => {
          const active = activeQ === q.id;
          const count = goals.filter((g) => g.quarter === q.id || g.quarter === 'ALL').length;
          return (
            <button
              key={q.id}
              onClick={() => setActiveQ(q.id)}
              className={`p-3 rounded-2xl border text-left transition ${
                active
                  ? 'bg-accent-soft border-accent/70'
                  : 'bg-white/[0.03] border-white/[0.08] hover:border-white/20'
              }`}
            >
              <p className={`font-display font-bold text-sm ${active ? 'text-accent' : 'text-white'}`}>
                {q.id}
              </p>
              <p className="text-[11px] text-white/50 mt-0.5">{q.label.slice(3)}</p>
              <p className="text-[10px] text-white/40 mt-1 tabular-nums">{count} goal{count === 1 ? '' : 's'}</p>
            </button>
          );
        })}
      </div>

      {filtered.length === 0 ? (
        <p className="text-xs text-white/45 py-4 text-center">
          No goals assigned to {activeQ} yet. Create or assign goals in the Vision tab.
        </p>
      ) : (
        <div className="grid sm:grid-cols-2 gap-3">
          {filtered.map((g) => (
            <div key={g._id} className="p-4 rounded-2xl bg-white/[0.04] border border-white/[0.08] space-y-2.5">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <span className="text-[10px] font-semibold text-white/45 uppercase tracking-wider">
                    {g.category} {g.quarter === 'ALL' ? '· All year' : ''}
                  </span>
                  <h4 className="font-semibold text-sm text-white mt-0.5">{g.title}</h4>
                </div>
                <span className="text-xs font-bold text-accent tabular-nums">{g.progress || 0}%</span>
              </div>
              <div className="h-2 rounded-full bg-white/10 overflow-hidden">
                <div
                  className="h-full rounded-full bg-accent transition-all duration-300"
                  style={{ width: `${g.progress || 0}%` }}
                />
              </div>
              {g.nextStep && (
                <p className="text-[11px] text-white/50 truncate">Next: {g.nextStep}</p>
              )}
            </div>
          ))}
        </div>
      )}
    </Card>
  );
}
