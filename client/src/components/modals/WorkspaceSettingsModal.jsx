import { useEffect, useState } from 'react';
import { Modal } from '../common/Modal';
import { Input, Textarea } from '../common/Input';
import { Button } from '../common/Button';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';
import { workspaceService } from '../../services/workspaceService';
import { Download, Sparkles } from 'lucide-react';

export function WorkspaceSettingsModal({ open, onClose, onSaved }) {
  const { user, updateUser } = useAuth();
  const toast = useToast();

  const [name, setName] = useState('');
  const [wordForYear, setWordForYear] = useState('');
  const [yearLine, setYearLine] = useState('');
  const [lifeAreasText, setLifeAreasText] = useState('');
  const [habitsText, setHabitsText] = useState('');
  const [waterGlasses, setWaterGlasses] = useState(8);
  const [sleepHours, setSleepHours] = useState(8);
  const [readingPages, setReadingPages] = useState(20);
  const [saving, setSaving] = useState(false);
  const [togglingSample, setTogglingSample] = useState(false);
  const [exporting, setExporting] = useState(false);

  useEffect(() => {
    if (open && user) {
      setName(user.name || '');
      setWordForYear(user.wordForYear || 'RISE');
      setYearLine(user.yearLine || '2027 is my year');
      setLifeAreasText((user.lifeAreas || []).join('\n'));
      setHabitsText('');
      setWaterGlasses(user.targets?.waterGlasses ?? 8);
      setSleepHours(user.targets?.sleepHours ?? 8);
      setReadingPages(user.targets?.readingPages ?? 20);
    }
  }, [open, user]);

  async function handleSave(e) {
    e.preventDefault();
    setSaving(true);
    try {
      const res = await workspaceService.quickSetup({
        name: name.trim(),
        wordForYear: wordForYear.trim().toUpperCase(),
        yearLine: yearLine.trim(),
        lifeAreasText,
        habitsText: habitsText.trim() ? habitsText : undefined,
        targets: {
          waterGlasses: Number(waterGlasses) || 8,
          sleepHours: Number(sleepHours) || 8,
          readingPages: Number(readingPages) || 20,
        },
      });
      updateUser(res.user);
      toast.success('Workspace settings saved.');
      onSaved?.();
      onClose();
    } catch (err) {
      toast.error(err.message);
    } finally {
      setSaving(false);
    }
  }

  async function handleToggleSample() {
    setTogglingSample(true);
    try {
      const next = !user?.sampleDataEnabled;
      const res = await workspaceService.toggleSample(next);
      updateUser(res.user);
      toast.success(res.message);
      onSaved?.();
    } catch (err) {
      toast.error(err.message);
    } finally {
      setTogglingSample(false);
    }
  }

  async function handleExport() {
    setExporting(true);
    try {
      const backup = await workspaceService.exportBackup();
      const blob = new Blob([JSON.stringify(backup, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `life-os-2027-backup-${new Date().toISOString().slice(0, 10)}.json`;
      a.click();
      URL.revokeObjectURL(url);
      toast.success('Backup JSON downloaded.');
    } catch (err) {
      toast.error(err.message);
    } finally {
      setExporting(false);
    }
  }

  return (
    <Modal
      open={open}
      onClose={onClose}
      title="Set up your year"
      subtitle="Personalize your workspace, daily targets, and life areas."
      maxWidth="max-w-lg"
    >
      <form onSubmit={handleSave} className="space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <Input
            label="Your name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Alex"
            required
          />
          <Input
            label="Word for 2027"
            value={wordForYear}
            onChange={(e) => setWordForYear(e.target.value)}
            placeholder="RISE"
            maxLength={30}
          />
        </div>

        <Input
          label="Your line for the year"
          value={yearLine}
          onChange={(e) => setYearLine(e.target.value)}
          placeholder="2027 is my year"
          maxLength={120}
        />

        <Textarea
          label="Quick-add daily habits (one per line)"
          value={habitsText}
          onChange={(e) => setHabitsText(e.target.value)}
          placeholder={'Train for 45 minutes\nTwo hours of deep work\nRead 20 pages'}
          rows={3}
        />

        <Textarea
          label="Life areas, one per line (up to 8)"
          value={lifeAreasText}
          onChange={(e) => setLifeAreasText(e.target.value)}
          rows={3}
        />

        <div className="grid grid-cols-3 gap-3">
          <Input
            label="Water (glasses)"
            type="number"
            min={1}
            max={24}
            value={waterGlasses}
            onChange={(e) => setWaterGlasses(e.target.value)}
          />
          <Input
            label="Sleep (hours)"
            type="number"
            min={4}
            max={14}
            step={0.5}
            value={sleepHours}
            onChange={(e) => setSleepHours(e.target.value)}
          />
          <Input
            label="Pages / day"
            type="number"
            min={1}
            max={200}
            value={readingPages}
            onChange={(e) => setReadingPages(e.target.value)}
          />
        </div>

        {/* Sample Year + Backup */}
        <div className="pt-2 border-t border-white/10 space-y-3">
          <div className="flex items-center justify-between gap-3 p-3.5 rounded-2xl bg-white/[0.04] border border-white/10">
            <div>
              <p className="text-xs font-semibold text-white flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-accent" />
                Sample 2027 year
              </p>
              <p className="text-[11px] text-white/50 mt-0.5">
                {user?.sampleDataEnabled
                  ? 'Demo records active. Turn off anytime to keep only your own data.'
                  : 'Preview LIFE OS 2027 filled with goals, habits, blocks & plans.'}
              </p>
            </div>
            <button
              type="button"
              disabled={togglingSample}
              onClick={handleToggleSample}
              className={`relative w-12 h-7 rounded-full transition-colors shrink-0 ${
                user?.sampleDataEnabled ? 'bg-accent' : 'bg-white/15'
              }`}
              aria-label="Toggle sample year"
            >
              <span
                className={`absolute top-1 left-1 w-5 h-5 rounded-full bg-[#0B0D0C] shadow transition-transform ${
                  user?.sampleDataEnabled ? 'translate-x-5' : 'translate-x-0 bg-white'
                }`}
              />
            </button>
          </div>

          <button
            type="button"
            onClick={handleExport}
            disabled={exporting}
            className="w-full flex items-center justify-center gap-2 py-2.5 rounded-2xl bg-white/[0.04] hover:bg-white/[0.08] border border-white/10 text-xs font-medium text-white/80 transition"
          >
            <Download className="w-3.5 h-3.5" />
            {exporting ? 'Preparing backup...' : 'Download JSON backup'}
          </button>
        </div>

        <div className="flex items-center justify-end gap-2 pt-2">
          <Button variant="ghost" onClick={onClose}>
            Cancel
          </Button>
          <Button type="submit" disabled={saving}>
            {saving ? 'Saving...' : 'Save'}
          </Button>
        </div>
      </form>
    </Modal>
  );
}
