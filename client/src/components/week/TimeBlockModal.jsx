import { useEffect, useState } from 'react';
import { Modal } from '../common/Modal';
import { Input, Select, Textarea } from '../common/Input';
import { Button } from '../common/Button';
import { WEEK_CATEGORIES } from '../../constants/categories';
import { Trash2 } from 'lucide-react';

const START_OPTIONS = [];
for (let m = 300; m <= 1350; m += 30) {
  const h = Math.floor(m / 60);
  const min = m % 60;
  const suffix = h >= 12 ? 'PM' : 'AM';
  const h12 = h % 12 === 0 ? 12 : h % 12;
  START_OPTIONS.push({
    value: m,
    label: `${h12}:${String(min).padStart(2, '0')} ${suffix}`,
  });
}

const DURATION_OPTIONS = [
  { value: 30, label: '30 min' },
  { value: 60, label: '1 hour' },
  { value: 90, label: '1.5 hours' },
  { value: 120, label: '2 hours' },
  { value: 150, label: '2.5 hours' },
  { value: 180, label: '3 hours' },
  { value: 240, label: '4 hours' },
];

export function TimeBlockModal({ open, onClose, initial, weekDates, onSave, onDelete }) {
  const [title, setTitle] = useState('');
  const [date, setDate] = useState('');
  const [startMinutes, setStartMinutes] = useState(540);
  const [durationMinutes, setDurationMinutes] = useState(60);
  const [category, setCategory] = useState('Work');
  const [notes, setNotes] = useState('');
  const [saving, setSaving] = useState(false);

  const isEdit = Boolean(initial?._id);

  useEffect(() => {
    if (open) {
      setTitle(initial?.title || '');
      setDate(initial?.date || weekDates?.[0] || '');
      setStartMinutes(initial?.startMinutes ?? 540);
      setDurationMinutes(initial?.durationMinutes ?? 60);
      setCategory(initial?.category || 'Work');
      setNotes(initial?.notes || '');
    }
  }, [open, initial, weekDates]);

  async function handleSubmit(e) {
    e.preventDefault();
    if (!title.trim()) return;
    setSaving(true);
    try {
      await onSave({
        title: title.trim(),
        date,
        startMinutes: Number(startMinutes),
        durationMinutes: Number(durationMinutes),
        category,
        notes: notes.trim(),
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
      title={isEdit ? 'Edit time block' : 'Add time block'}
      subtitle="Give every hour a job. Drag blocks anytime to reschedule."
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        <Input
          label="Block title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Deep work: product sprint"
          required
          autoFocus
        />

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <Input
            label="Day"
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            required
          />
          <Select
            label="Start time"
            value={startMinutes}
            onChange={(e) => setStartMinutes(Number(e.target.value))}
          >
            {START_OPTIONS.map((o) => (
              <option key={o.value} value={o.value}>
                {o.label}
              </option>
            ))}
          </Select>
          <Select
            label="Duration"
            value={durationMinutes}
            onChange={(e) => setDurationMinutes(Number(e.target.value))}
          >
            {DURATION_OPTIONS.map((o) => (
              <option key={o.value} value={o.value}>
                {o.label}
              </option>
            ))}
          </Select>
        </div>

        <div>
          <span className="text-xs font-medium text-white/60 block mb-2">Category</span>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            {WEEK_CATEGORIES.map((c) => {
              const active = category === c.id;
              return (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => setCategory(c.id)}
                  className={`flex items-center justify-center gap-2 py-2.5 px-3 rounded-2xl text-xs font-semibold border transition ${
                    active
                      ? 'border-white text-[#0B0D0C]'
                      : 'bg-white/[0.04] border-white/10 text-white/75 hover:border-white/25'
                  }`}
                  style={active ? { backgroundColor: c.color } : undefined}
                >
                  {!active && (
                    <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: c.color }} />
                  )}
                  {c.label}
                </button>
              );
            })}
          </div>
        </div>

        <Textarea
          label="Notes (optional)"
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          rows={2}
          placeholder="Outcome you want by the end of this block..."
        />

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
          <div className="flex items-center gap-2">
            <Button variant="ghost" onClick={onClose}>
              Cancel
            </Button>
            <Button type="submit" disabled={saving}>
              {saving ? 'Saving...' : isEdit ? 'Save changes' : 'Add block'}
            </Button>
          </div>
        </div>
      </form>
    </Modal>
  );
}
