import { useState } from 'react';
import { Globe2, MapPin, Plus, Trash2 } from 'lucide-react';
import { Card } from '../common/Card';
import { Button } from '../common/Button';
import { EmptyState } from '../common/EmptyState';

const STATUS_META = {
  dreaming: { label: 'Dreaming', next: 'planned', cls: 'bg-white/10 text-white/75' },
  planned: { label: 'Going', next: 'visited', cls: 'bg-accent text-[var(--accent-ink)]' },
  visited: { label: 'Been', next: 'dreaming', cls: 'bg-emerald-400/20 text-emerald-300 border border-emerald-400/30' },
};

export function TravelBucketCard({ places = [], onCreate, onCycleStatus, onDelete }) {
  const [name, setName] = useState('');
  const [country, setCountry] = useState('');
  const [targetSeason, setTargetSeason] = useState('');

  const visited = places.filter((p) => p.status === 'visited').length;
  const planned = places.filter((p) => p.status === 'planned').length;

  async function handleAdd(e) {
    e.preventDefault();
    if (!name.trim()) return;
    await onCreate({
      name: name.trim(),
      country: country.trim(),
      targetSeason: targetSeason.trim(),
      status: 'dreaming',
    });
    setName('');
    setCountry('');
    setTargetSeason('');
  }

  return (
    <Card className="p-5 sm:p-6 space-y-4">
      <div className="flex items-start justify-between gap-2">
        <div>
          <h3 className="font-display font-bold text-xl text-white flex items-center gap-2">
            <Globe2 className="w-5 h-5 text-accent" />
            Places
          </h3>
          <p className="text-xs text-white/45 mt-1">
            {visited} been · {planned} planned · {places.length - visited - planned} dreaming
          </p>
        </div>
      </div>

      <form onSubmit={handleAdd} className="grid sm:grid-cols-[1.2fr_1fr_1fr_auto] gap-2">
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="City or place..."
          className="rounded-2xl bg-white/[0.04] border border-white/10 px-3.5 py-2 text-xs text-white placeholder:text-white/35 focus:outline-none focus:border-accent/60"
        />
        <input
          value={country}
          onChange={(e) => setCountry(e.target.value)}
          placeholder="Country"
          className="rounded-2xl bg-white/[0.04] border border-white/10 px-3.5 py-2 text-xs text-white placeholder:text-white/35 focus:outline-none focus:border-accent/60"
        />
        <input
          value={targetSeason}
          onChange={(e) => setTargetSeason(e.target.value)}
          placeholder="When? (e.g. Oct 2027)"
          className="rounded-2xl bg-white/[0.04] border border-white/10 px-3.5 py-2 text-xs text-white placeholder:text-white/35 focus:outline-none focus:border-accent/60"
        />
        <Button type="submit" size="sm" disabled={!name.trim()}>
          <Plus className="w-3.5 h-3.5" />
          Add
        </Button>
      </form>

      {places.length === 0 ? (
        <EmptyState
          icon={MapPin}
          title="Where to next?"
          description="Add dream destinations and tap the status badge to mark Been, Going, or Dreaming."
        />
      ) : (
        <ul className="space-y-2">
          {places.map((p) => {
            const meta = STATUS_META[p.status] || STATUS_META.dreaming;
            return (
              <li
                key={p._id}
                className="flex items-center gap-3 p-3 rounded-2xl bg-white/[0.03] border border-white/[0.07]"
              >
                <MapPin className="w-4 h-4 text-accent shrink-0" />
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-white truncate">
                    {p.name}
                    {p.country && <span className="text-white/45 font-normal">, {p.country}</span>}
                  </p>
                  {p.targetSeason && <p className="text-[11px] text-white/40">{p.targetSeason}</p>}
                </div>
                <button
                  onClick={() => onCycleStatus(p._id, meta.next)}
                  className={`px-3 py-1 rounded-full text-[11px] font-bold transition ${meta.cls}`}
                  title="Tap to change status"
                >
                  {meta.label}
                </button>
                <button
                  onClick={() => onDelete(p._id)}
                  className="p-1.5 rounded-xl text-white/35 hover:text-rose-400 transition"
                  aria-label="Remove place"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </Card>
  );
}
