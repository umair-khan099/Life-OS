import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Download, LogOut, ShieldCheck, Sparkles, User } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import { useToast } from '../context/ToastContext';
import { authService } from '../services/authService';
import { workspaceService } from '../services/workspaceService';
import { Card } from '../components/common/Card';
import { Input, Select } from '../components/common/Input';
import { Button } from '../components/common/Button';
import { SkyBanner } from '../components/common/SkyBanner';

export function ProfilePage() {
  const { user, updateUser, logout } = useAuth();
  const { themes, themeId, setTheme } = useTheme();
  const toast = useToast();
  const navigate = useNavigate();

  const [name, setName] = useState('');
  const [wordForYear, setWordForYear] = useState('');
  const [yearLine, setYearLine] = useState('');
  const [currency, setCurrency] = useState('USD');
  const [waterGlasses, setWaterGlasses] = useState(8);
  const [sleepHours, setSleepHours] = useState(8);
  const [readingPages, setReadingPages] = useState(20);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (user) {
      setName(user.name || '');
      setWordForYear(user.wordForYear || 'RISE');
      setYearLine(user.yearLine || '2027 is my year');
      setCurrency(user.currency || 'USD');
      setWaterGlasses(user.targets?.waterGlasses ?? 8);
      setSleepHours(user.targets?.sleepHours ?? 8);
      setReadingPages(user.targets?.readingPages ?? 20);
    }
  }, [user]);

  async function handleSave(e) {
    e.preventDefault();
    setSaving(true);
    try {
      const updated = await authService.updateProfile({
        name: name.trim(),
        wordForYear: wordForYear.trim().toUpperCase(),
        yearLine: yearLine.trim(),
        currency,
        targets: {
          waterGlasses: Number(waterGlasses) || 8,
          sleepHours: Number(sleepHours) || 8,
          readingPages: Number(readingPages) || 20,
        },
      });
      updateUser(updated);
      toast.success('Profile updated.');
    } catch (err) {
      toast.error(err.message);
    } finally {
      setSaving(false);
    }
  }

  async function handleExport() {
    try {
      const backup = await workspaceService.exportBackup();
      const blob = new Blob([JSON.stringify(backup, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `life-os-2027-backup-${new Date().toISOString().slice(0, 10)}.json`;
      a.click();
      URL.revokeObjectURL(url);
      toast.success('Workspace backup downloaded.');
    } catch (err) {
      toast.error(err.message);
    }
  }

  async function handleLogout() {
    await logout();
    navigate('/login');
  }

  const initials = (user?.name || 'U')
    .split(' ')
    .map((s) => s[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  return (
    <div className="space-y-6 animate-fade-in max-w-3xl">
      <div>
        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-accent">Account</p>
        <h1 className="font-display font-bold text-3xl sm:text-4xl text-white tracking-tight mt-0.5">
          Profile & Workspace
        </h1>
      </div>

      {/* Identity Banner */}
      <SkyBanner className="rounded-3xl border border-white/10 overflow-hidden" compact sunProgress={0.8}>
        <div className="p-6 bg-gradient-to-r from-black/75 via-black/45 to-transparent flex items-center gap-4">
          <div className="w-16 h-16 rounded-full bg-accent text-[var(--accent-ink)] font-display font-bold text-xl flex items-center justify-center shrink-0">
            {initials}
          </div>
          <div className="min-w-0">
            <h2 className="font-display font-bold text-2xl text-white truncate">{user?.name}</h2>
            <p className="text-xs text-white/65 truncate">{user?.email}</p>
            <span className="inline-flex items-center gap-1 mt-1.5 text-[11px] font-semibold text-accent">
              <ShieldCheck className="w-3.5 h-3.5" />
              Private SaaS workspace · HTTP-only JWT secured
            </span>
          </div>
        </div>
      </SkyBanner>

      {/* Profile Settings Form */}
      <Card className="p-6">
        <h3 className="font-display font-bold text-lg text-white mb-4 flex items-center gap-2">
          <User className="w-4 h-4 text-accent" />
          Personal preferences
        </h3>
        <form onSubmit={handleSave} className="space-y-4">
          <div className="grid sm:grid-cols-2 gap-3">
            <Input label="Display name" value={name} onChange={(e) => setName(e.target.value)} required />
            <Input
              label="Word for 2027"
              value={wordForYear}
              onChange={(e) => setWordForYear(e.target.value)}
              maxLength={30}
            />
          </div>

          <div className="grid sm:grid-cols-[1fr_140px] gap-3">
            <Input
              label="Your headline for 2027"
              value={yearLine}
              onChange={(e) => setYearLine(e.target.value)}
              maxLength={120}
            />
            <Select label="Currency" value={currency} onChange={(e) => setCurrency(e.target.value)}>
              <option value="USD">USD ($)</option>
              <option value="INR">INR (₹)</option>
              <option value="EUR">EUR (€)</option>
              <option value="GBP">GBP (£)</option>
              <option value="CAD">CAD ($)</option>
            </Select>
          </div>

          <div className="grid grid-cols-3 gap-3">
            <Input
              label="Water target"
              type="number"
              min={1}
              max={24}
              value={waterGlasses}
              onChange={(e) => setWaterGlasses(e.target.value)}
            />
            <Input
              label="Sleep target (h)"
              type="number"
              min={4}
              max={14}
              step={0.5}
              value={sleepHours}
              onChange={(e) => setSleepHours(e.target.value)}
            />
            <Input
              label="Reading (pages)"
              type="number"
              min={1}
              max={200}
              value={readingPages}
              onChange={(e) => setReadingPages(e.target.value)}
            />
          </div>

          <div className="flex justify-end pt-2">
            <Button type="submit" disabled={saving}>
              {saving ? 'Saving...' : 'Save changes'}
            </Button>
          </div>
        </form>
      </Card>

      {/* Theme quick selector */}
      <Card className="p-6 space-y-4">
        <h3 className="font-display font-bold text-lg text-white flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-accent" />
          Sky mood
        </h3>
        <div className="flex flex-wrap gap-2">
          {themes.map((t) => (
            <button
              key={t.id}
              onClick={() => setTheme(t.id)}
              className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-full text-xs font-semibold border transition ${
                themeId === t.id
                  ? 'border-accent bg-accent-soft text-accent'
                  : 'border-white/10 bg-white/[0.04] text-white/70 hover:text-white'
              }`}
            >
              <span className="w-3 h-3 rounded-full" style={{ backgroundColor: t.accent }} />
              {t.name}
            </button>
          ))}
        </div>
      </Card>

      {/* Backup & Sign out */}
      <Card className="p-6 flex flex-wrap items-center justify-between gap-3">
        <Button variant="secondary" onClick={handleExport}>
          <Download className="w-4 h-4" />
          Export JSON backup
        </Button>
        <Button variant="danger" onClick={handleLogout}>
          <LogOut className="w-4 h-4" />
          Sign out
        </Button>
      </Card>
    </div>
  );
}
