import { useEffect, useState } from 'react';
import { Modal } from '../common/Modal';
import { Input, Select, Textarea } from '../common/Input';
import { Button } from '../common/Button';
import { GoalArtwork } from '../common/GoalArtwork';
import { GOAL_ARTWORKS, GOAL_CATEGORIES, QUARTERS } from '../../constants/categories';
import { Plus, Trash2, X } from 'lucide-react';

export function GoalModal({ open, onClose, initial, onSave, onDelete }) {
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('Work');
  const [quarter, setQuarter] = useState('Q1');
  const [artwork, setArtwork] = useState('rocket');
  const [description, setDescription] = useState('');
  const [doneDefinition, setDoneDefinition] = useState('');
  const [nextStep, setNextStep] = useState('');
  const [progress, setProgress] = useState(0);
  const [milestones, setMilestones] = useState([]);
  const [newMilestone, setNewMilestone] = useState('');
  const [saving, setSaving] = useState(false);

  const isEdit = Boolean(initial?._id);

  useEffect(() => {
    if (open) {
      setTitle(initial?.title || '');
      setCategory(initial?.category || 'Work');
      setQuarter(initial?.quarter || 'Q1');
      setArtwork(initial?.artwork || 'rocket');
      setDescription(initial?.description || '');
      setDoneDefinition(initial?.doneDefinition || '');
      setNextStep(initial?.nextStep || '');
      setProgress(initial?.progress ?? 0);
      setMilestones(initial?.milestones ? initial.milestones.map((m) => ({ ...m })) : []);
      setNewMilestone('');
    }
  }, [open, initial]);

  function addMilestone() {
    if (!newMilestone.trim()) return;
    setMilestones((prev) => [...prev, { title: newMilestone.trim(), completed: false }]);
    setNewMilestone('');
  }

  async function handleSubmit(e) {
    e.preventDefault();
    if (!title.trim()) return;
    setSaving(true);
    try {
      await onSave({
        title: title.trim(),
        category,
        quarter,
        artwork,
        description: description.trim(),
        doneDefinition: doneDefinition.trim(),
        nextStep: nextStep.trim(),
        milestones: milestones.filter((m) => m.title.trim()),
        ...(milestones.length === 0 ? { progress: Number(progress) } : {}),
      });
      onClose();
    } finally {
      setSaving(false);
    }
  }

  return (
    <Modal
      open={open}
      onClose={onClose}
      title={isEdit ? 'Edit goal' : 'Create 2027 goal'}
      subtitle='Write what "done" means, pick its artwork, and add actionable milestones.'
      maxWidth="max-w-xl"
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Live Poster Artwork Preview */}
        <div className="h-32 rounded-2xl overflow-hidden border border-white/10">
          <GoalArtwork type={artwork} />
        </div>

        <div className="flex gap-1.5 overflow-x-auto pb-1">
          {GOAL_ARTWORKS.map((a) => (
            <button
              key={a.id}
              type="button"
              onClick={() => setArtwork(a.id)}
              className={`px-3 py-1 rounded-full text-[11px] font-semibold shrink-0 border transition ${
                artwork === a.id
                  ? 'bg-accent text-[var(--accent-ink)] border-accent'
                  : 'bg-white/[0.04] border-white/10 text-white/60 hover:text-white'
              }`}
            >
              {a.label}
            </button>
          ))}
        </div>

        <Input
          label="Goal title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Launch my flagship product"
          required
        />

        <div className="grid grid-cols-2 gap-3">
          <Select label="Category" value={category} onChange={(e) => setCategory(e.target.value)}>
            {GOAL_CATEGORIES.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </Select>
          <Select label="Target quarter" value={quarter} onChange={(e) => setQuarter(e.target.value)}>
            {QUARTERS.map((q) => (
              <option key={q.id} value={q.id}>
                {q.id} — {q.label.slice(3)}
              </option>
            ))}
            <option value="ALL">All year (2027)</option>
          </Select>
        </div>

        <Input
          label="Actionable next step (shows on Today pull)"
          value={nextStep}
          onChange={(e) => setNextStep(e.target.value)}
          placeholder="Test onboarding with 20 beta users"
        />

        <Input
          label='What "done" means'
          value={doneDefinition}
          onChange={(e) => setDoneDefinition(e.target.value)}
          placeholder="100 paying customers by December"
        />

        <Textarea
          label="Description (optional)"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          rows={2}
          placeholder="Why this goal matters to you in 2027..."
        />

        {/* Milestones */}
        <div className="space-y-2">
          <span className="text-xs font-medium text-white/60 block">Milestones</span>
          {milestones.map((m, idx) => (
            <div key={m._id || idx} className="flex items-center gap-2">
              <input
                type="checkbox"
                checked={Boolean(m.completed)}
                onChange={() =>
                  setMilestones((prev) =>
                    prev.map((item, i) => (i === idx ? { ...item, completed: !item.completed } : item))
                  )
                }
                className="accent-[var(--accent)] w-4 h-4 rounded"
              />
              <input
                value={m.title}
                onChange={(e) =>
                  setMilestones((prev) =>
                    prev.map((item, i) => (i === idx ? { ...item, title: e.target.value } : item))
                  )
                }
                className="flex-1 rounded-xl bg-white/[0.04] border border-white/10 px-3 py-1.5 text-xs text-white focus:outline-none focus:border-accent"
              />
              <button
                type="button"
                onClick={() => setMilestones((prev) => prev.filter((_, i) => i !== idx))}
                className="p-1.5 text-white/40 hover:text-rose-400"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
          ))}
          <div className="flex gap-2">
            <input
              value={newMilestone}
              onChange={(e) => setNewMilestone(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  e.preventDefault();
                  addMilestone();
                }
              }}
              placeholder="Add a milestone..."
              className="flex-1 rounded-xl bg-white/[0.04] border border-white/10 px-3 py-2 text-xs text-white placeholder:text-white/30 focus:outline-none focus:border-accent"
            />
            <Button size="sm" variant="secondary" onClick={addMilestone}>
              <Plus className="w-3.5 h-3.5" />
              Add
            </Button>
          </div>
        </div>

        {milestones.length === 0 && (
          <div className="space-y-1.5">
            <div className="flex justify-between text-xs">
              <span className="text-white/60">Manual progress</span>
              <strong className="text-accent tabular-nums">{progress}%</strong>
            </div>
            <input
              type="range"
              min={0}
              max={100}
              value={progress}
              onChange={(e) => setProgress(Number(e.target.value))}
              className="lifeos-slider"
            />
          </div>
        )}

        <div className="flex items-center justify-between pt-2">
          {isEdit ? (
            <Button
              variant="danger"
              size="sm"
              onClick={async () => {
                await onDelete(initial._id);
                onClose();
              }}
            >
              <Trash2 className="w-3.5 h-3.5" />
              Delete
            </Button>
          ) : (
            <span />
          )}
          <div className="flex gap-2">
            <Button variant="ghost" onClick={onClose}>
              Cancel
            </Button>
            <Button type="submit" disabled={saving}>
              {saving ? 'Saving...' : isEdit ? 'Save goal' : 'Create goal'}
            </Button>
          </div>
        </div>
      </form>
    </Modal>
  );
}
