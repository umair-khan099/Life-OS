import { useEffect, useState } from 'react';
import { PolarAngleAxis, PolarGrid, Radar, RadarChart, ResponsiveContainer } from 'recharts';
import { Card } from '../common/Card';
import { Button } from '../common/Button';
import { useTheme } from '../../context/ThemeContext';

export function LifeCheckCard({ lifeCheck, lifeAreas = [], onSave }) {
  const { theme } = useTheme();
  const [scores, setScores] = useState({});
  const [note, setNote] = useState('');
  const [saving, setSaving] = useState(false);

  const areas = lifeAreas.length ? lifeAreas : Object.keys(lifeCheck?.scores || {});

  useEffect(() => {
    const initial = {};
    for (const a of areas) {
      initial[a] = lifeCheck?.scores?.[a] ?? 5;
    }
    setScores(initial);
    setNote(lifeCheck?.note || '');
  }, [lifeCheck, areas.join('|')]);

  const chartData = areas.map((area) => ({
    area,
    score: scores[area] ?? 5,
    fullMark: 10,
  }));

  async function handleSave() {
    setSaving(true);
    try {
      await onSave({ year: 2027, scores, note });
    } finally {
      setSaving(false);
    }
  }

  return (
    <Card className="p-5 sm:p-6 space-y-5">
      <div>
        <h3 className="font-display font-bold text-xl text-white">Life check</h3>
        <p className="text-xs text-white/45 mt-0.5">Rate each area (1–10) and see what needs you.</p>
      </div>

      <div className="grid md:grid-cols-2 gap-6 items-center">
        <div className="h-56">
          <ResponsiveContainer width="100%" height="100%">
            <RadarChart data={chartData}>
              <PolarGrid stroke="rgba(255,255,255,0.12)" />
              <PolarAngleAxis
                dataKey="area"
                tick={{ fill: 'rgba(255,255,255,0.7)', fontSize: 11 }}
              />
              <Radar
                dataKey="score"
                stroke={theme.accent}
                fill={theme.accent}
                fillOpacity={0.28}
                strokeWidth={2}
              />
            </RadarChart>
          </ResponsiveContainer>
        </div>

        <div className="space-y-3">
          {areas.map((area) => (
            <div key={area} className="space-y-1">
              <div className="flex justify-between text-xs">
                <span className="text-white/80 font-medium">{area}</span>
                <strong className="text-accent tabular-nums">{scores[area] ?? 5} / 10</strong>
              </div>
              <input
                type="range"
                min={1}
                max={10}
                value={scores[area] ?? 5}
                onChange={(e) => setScores((p) => ({ ...p, [area]: Number(e.target.value) }))}
                className="lifeos-slider"
              />
            </div>
          ))}
        </div>
      </div>

      <div className="flex flex-col sm:flex-row gap-2">
        <input
          value={note}
          onChange={(e) => setNote(e.target.value)}
          placeholder="Quick note on what needs more attention this quarter..."
          className="flex-1 rounded-2xl bg-white/[0.04] border border-white/10 px-4 py-2 text-xs text-white placeholder:text-white/35 focus:outline-none focus:border-accent/60"
        />
        <Button size="sm" onClick={handleSave} disabled={saving}>
          {saving ? 'Saving...' : 'Save check-in'}
        </Button>
      </div>
    </Card>
  );
}
