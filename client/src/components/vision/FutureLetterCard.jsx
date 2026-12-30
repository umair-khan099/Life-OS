import { useEffect, useState } from 'react';
import { Lock, Unlock } from 'lucide-react';
import { Card } from '../common/Card';
import { Button } from '../common/Button';

export function FutureLetterCard({ letter, onSave }) {
  const [content, setContent] = useState(letter?.content || '');
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    setContent(letter?.content || '');
  }, [letter?.content]);

  const sealed = Boolean(letter?.sealed);

  async function saveLetter(nextSealed) {
    setSaving(true);
    try {
      await onSave({
        content,
        sealed: nextSealed,
        openDate: letter?.openDate || '2027-12-31',
      });
    } finally {
      setSaving(false);
    }
  }

  return (
    <Card className="p-5 sm:p-6 space-y-4">
      <div className="flex items-start justify-between gap-3">
        <div>
          <h3 className="font-display font-bold text-xl text-white flex items-center gap-2">
            {sealed ? <Lock className="w-4 h-4 text-accent" /> : <Unlock className="w-4 h-4 text-white/60" />}
            {sealed ? 'Your letter is sealed' : 'Letter to future self'}
          </h3>
          <p className="text-xs text-white/45 mt-1">
            Opens on <strong className="text-white/80">31 December 2027</strong>.
          </p>
        </div>
      </div>

      {sealed ? (
        <div className="p-5 rounded-2xl bg-white/[0.03] border border-dashed border-accent/40 text-center space-y-3">
          <p className="text-xs text-white/60">
            Tucked safely away in your private workspace. Come back on New Year&apos;s Eve 2027 to read it.
          </p>
          <Button variant="secondary" size="sm" onClick={() => saveLetter(false)} disabled={saving}>
            <Unlock className="w-3.5 h-3.5" />
            Unseal to edit
          </Button>
        </div>
      ) : (
        <div className="space-y-3">
          <textarea
            value={content}
            onChange={(e) => setContent(e.target.value)}
            rows={4}
            placeholder="Dear future me, by December 31, 2027 I hope you remember how excited you felt..."
            className="w-full rounded-2xl bg-white/[0.04] border border-white/10 px-4 py-3 text-sm text-white placeholder:text-white/30 focus:outline-none focus:border-accent/60 resize-none"
          />
          <div className="flex justify-end gap-2">
            <Button variant="secondary" size="sm" onClick={() => saveLetter(false)} disabled={saving}>
              Save draft
            </Button>
            <Button size="sm" onClick={() => saveLetter(true)} disabled={saving || !content.trim()}>
              <Lock className="w-3.5 h-3.5" />
              Seal letter
            </Button>
          </div>
        </div>
      )}
    </Card>
  );
}
