import { useEffect, useState } from 'react';
import { MOODS } from '../../constants/categories';
import { Card } from '../common/Card';
import { Button } from '../common/Button';
import { CheckCircle2 } from 'lucide-react';

export function MoodCloseCard({ log, onSave }) {
  const [reflection, setReflection] = useState(log?.reflection || '');
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    setReflection(log?.reflection || '');
  }, [log?.date, log?.reflection]);

  async function handleMoodPick(moodId) {
    await onSave({ mood: moodId });
  }

  async function handleCloseDay() {
    setSaving(true);
    try {
      await onSave({ reflection, closeDay: true });
    } finally {
      setSaving(false);
    }
  }

  return (
    <Card className="p-5 sm:p-6">
      <div className="flex items-start justify-between gap-3 mb-4">
        <div>
          <h3 className="font-display font-bold text-lg text-white">Close the day</h3>
          <p className="text-xs text-white/45 mt-0.5">
            Pick your mood at night. Your horizon rises with every check-in.
          </p>
        </div>
        {log?.closedAt && (
          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-accent-soft border border-accent/40 text-[10px] font-semibold text-accent shrink-0">
            <CheckCircle2 className="w-3 h-3" />
            Closed
          </span>
        )}
      </div>

      <div className="grid grid-cols-5 gap-2 mb-4">
        {MOODS.map((m) => {
          const active = log?.mood === m.id;
          return (
            <button
              key={m.id}
              onClick={() => handleMoodPick(m.id)}
              title={m.desc}
              className={`flex flex-col items-center gap-1 py-2.5 px-1 rounded-2xl border transition-all ${
                active
                  ? 'bg-accent-soft border-accent/60 scale-[1.03]'
                  : 'bg-white/[0.03] border-white/[0.07] hover:border-white/20'
              }`}
            >
              <span className="text-xl leading-none">{m.emoji}</span>
              <span className={`text-[10px] font-semibold ${active ? 'text-accent' : 'text-white/55'}`}>
                {m.label}
              </span>
            </button>
          );
        })}
      </div>

      <textarea
        value={reflection}
        onChange={(e) => setReflection(e.target.value)}
        placeholder="One line about today — what felt good, what did you learn?"
        rows={2}
        className="w-full rounded-2xl bg-white/[0.04] border border-white/10 px-4 py-2.5 text-xs text-white placeholder:text-white/35 focus:outline-none focus:border-accent/60 resize-none"
      />

      <div className="flex justify-end mt-3">
        <Button size="sm" onClick={handleCloseDay} disabled={saving}>
          {saving ? 'Saving...' : log?.closedAt ? 'Update evening note' : 'Close today'}
        </Button>
      </div>
    </Card>
  );
}
