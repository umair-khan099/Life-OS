import { useState } from 'react';
import { Card } from '../common/Card';
import { Button } from '../common/Button';

export function ManifestWordsCard({ selected = [], customWords = [], wordPool = [], onUpdate }) {
  const [showMore, setShowMore] = useState(false);
  const [customInput, setCustomInput] = useState('');

  const allWords = Array.from(new Set([...(wordPool || []), ...(customWords || [])]));
  const visible = showMore ? allWords : allWords.slice(0, 12);

  async function toggleWord(word) {
    const exists = selected.includes(word);
    const next = exists ? selected.filter((w) => w !== word) : [...selected, word];
    await onUpdate({ manifestWords: next, customWords });
  }

  async function handleAddCustom(e) {
    e.preventDefault();
    const cleaned = customInput.trim().toUpperCase();
    if (!cleaned) return;
    const nextCustom = customWords.includes(cleaned) ? customWords : [...customWords, cleaned];
    const nextSelected = selected.includes(cleaned) ? selected : [...selected, cleaned];
    await onUpdate({ manifestWords: nextSelected, customWords: nextCustom });
    setCustomInput('');
    setShowMore(true);
  }

  const tickerText = (selected.length ? selected : ['RISE', 'FOCUS', '2027']).slice(0, 5).join('   ·   ');

  return (
    <Card className="overflow-hidden">
      {/* Bold Lime Ticker Banner (inspired by Page 10 of Focus 2027 PDF) */}
      <div className="bg-accent text-[#0B0D0C] py-2 px-4 overflow-hidden whitespace-nowrap font-display font-bold text-xs uppercase tracking-[0.18em]">
        {tickerText} · {tickerText}
      </div>

      <div className="p-5 sm:p-6 space-y-5">
        <div className="text-center">
          <h3 className="font-display font-bold text-2xl text-white">Manifesting 2027</h3>
          <p className="text-xs text-white/50 mt-1">
            <strong className="text-accent">{selected.length}</strong>{' '}
            {selected.length === 1 ? 'word is' : 'words are'} yours. One greets you on Today each day.
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-2">
          {visible.map((word) => {
            const active = selected.includes(word);
            return (
              <button
                key={word}
                onClick={() => toggleWord(word)}
                className={`px-4 py-1.5 rounded-full text-xs font-display font-bold tracking-wide transition-all active:scale-95 ${
                  active
                    ? 'bg-accent text-[var(--accent-ink)] shadow-[0_0_16px_-4px_var(--accent)]'
                    : 'bg-white/[0.04] border border-white/10 text-white/60 hover:text-white hover:border-white/25'
                }`}
              >
                {word}
              </button>
            );
          })}
        </div>

        <div className="flex justify-center">
          <button
            onClick={() => setShowMore((v) => !v)}
            className="px-4 py-1.5 rounded-full bg-white/[0.07] hover:bg-white/[0.12] text-xs font-semibold text-white/80 transition"
          >
            {showMore ? 'Show fewer words' : `More words (+${Math.max(0, allWords.length - 12)})`}
          </button>
        </div>

        <form onSubmit={handleAddCustom} className="flex gap-2 max-w-md mx-auto">
          <input
            value={customInput}
            onChange={(e) => setCustomInput(e.target.value)}
            placeholder="Add your own word..."
            maxLength={24}
            className="flex-1 rounded-full bg-white/[0.05] border border-white/10 px-4 py-2 text-xs text-white placeholder:text-white/35 focus:outline-none focus:border-accent/60"
          />
          <Button type="submit" size="sm" disabled={!customInput.trim()}>
            Add
          </Button>
        </form>
      </div>
    </Card>
  );
}
