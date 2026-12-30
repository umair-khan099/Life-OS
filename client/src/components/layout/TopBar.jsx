import { Palette, SlidersHorizontal, Sparkles } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { NavLink } from 'react-router-dom';

const TABS = [
  { to: '/today', label: 'Today' },
  { to: '/week', label: 'Week' },
  { to: '/vision', label: 'Vision' },
  { to: '/year', label: 'Year' },
];

export function TopBar({ onOpenThemes, onOpenSettings, onToggleSample, togglingSample }) {
  const { user } = useAuth();

  return (
    <header className="sticky top-0 z-20 backdrop-blur-xl bg-obsidian/80 border-b border-white/[0.06]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        <div className="flex items-center gap-3 min-w-0">
          <div className="lg:hidden w-8 h-8 rounded-xl bg-accent text-[#0B0D0C] flex items-center justify-center font-display font-bold text-xs shrink-0">
            27
          </div>
          <div className="min-w-0">
            <p className="text-sm font-display font-bold text-white truncate">
              {user?.name ? `${user.name.split(' ')[0]}'s 2027` : 'LIFE OS 2027'}
            </p>
            <p className="text-[11px] text-white/45 hidden sm:block truncate">
              {user?.yearLine || '2027 is my year'}
            </p>
          </div>
        </div>

        {/* Center pill tab switcher (matches Focus 2027 PDF signature top switcher) */}
        <div className="hidden md:flex items-center bg-[#141715] border border-white/[0.08] rounded-full p-1">
          {TABS.map((t) => (
            <NavLink
              key={t.to}
              to={t.to}
              className={({ isActive }) =>
                `px-4 py-1.5 rounded-full text-xs font-semibold transition-all ${
                  isActive
                    ? 'bg-accent text-[var(--accent-ink)]'
                    : 'text-white/60 hover:text-white'
                }`
              }
            >
              {t.label}
            </NavLink>
          ))}
        </div>

        {/* Right icon controls */}
        <div className="flex items-center gap-2">
          <button
            onClick={onToggleSample}
            disabled={togglingSample}
            title={user?.sampleDataEnabled ? 'Disable sample year' : 'Load sample 2027 year'}
            className={`hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border text-[11px] font-semibold transition ${
              user?.sampleDataEnabled
                ? 'bg-accent-soft border-accent/50 text-accent'
                : 'bg-white/[0.05] border-white/10 text-white/60 hover:text-white'
            }`}
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>{user?.sampleDataEnabled ? 'Sample on' : 'Try sample'}</span>
          </button>

          <button
            onClick={onOpenThemes}
            aria-label="Pick sky theme"
            className="w-9 h-9 rounded-full bg-white/[0.05] hover:bg-white/[0.1] border border-white/10 flex items-center justify-center text-white/80 hover:text-white transition"
          >
            <Palette className="w-4 h-4" />
          </button>
          <button
            onClick={onOpenSettings}
            aria-label="Workspace settings"
            className="w-9 h-9 rounded-full bg-white/[0.05] hover:bg-white/[0.1] border border-white/10 flex items-center justify-center text-white/80 hover:text-white transition"
          >
            <SlidersHorizontal className="w-4 h-4" />
          </button>
        </div>
      </div>
    </header>
  );
}
