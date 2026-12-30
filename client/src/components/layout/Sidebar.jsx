import { NavLink } from 'react-router-dom';
import { Sun, CalendarDays, Compass, LayoutGrid, User, Palette, SlidersHorizontal, LogOut } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

const NAV_ITEMS = [
  { to: '/today', label: 'Today', icon: Sun },
  { to: '/week', label: 'Week', icon: CalendarDays },
  { to: '/vision', label: 'Vision', icon: Compass },
  { to: '/year', label: 'Year', icon: LayoutGrid },
];

export function Sidebar({ onOpenThemes, onOpenSettings }) {
  const { user, logout } = useAuth();
  const initials = (user?.name || 'U')
    .split(' ')
    .map((p) => p[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  return (
    <aside className="hidden lg:flex lg:flex-col lg:w-64 lg:fixed lg:inset-y-0 lg:left-0 bg-[#0D100E] border-r border-white/[0.07] px-4 py-6 z-30">
      {/* Brand */}
      <div className="flex items-center gap-3 px-2 mb-8">
        <div className="w-9 h-9 rounded-2xl bg-accent text-[#0B0D0C] flex items-center justify-center font-display font-bold text-sm shadow-[0_0_24px_-6px_var(--accent)]">
          27
        </div>
        <div className="min-w-0">
          <p className="font-display font-bold text-white text-base tracking-tight leading-none">
            LIFE OS <span className="text-accent">2027</span>
          </p>
          <p className="text-[11px] text-white/45 truncate mt-1">
            {user?.name ? `${user.name.split(' ')[0]}'s workspace` : 'Personal workspace'}
          </p>
        </div>
      </div>

      {/* Main Navigation */}
      <nav className="flex-1 space-y-1.5">
        <p className="px-3 mb-2 text-[10px] font-semibold uppercase tracking-[0.14em] text-white/35">
          Workspace
        </p>
        {NAV_ITEMS.map(({ to, label, icon: Icon }) => (
          <NavLink
            key={to}
            to={to}
            className={({ isActive }) =>
              `flex items-center gap-3 px-3.5 py-2.5 rounded-2xl text-sm font-medium transition-all ${
                isActive
                  ? 'bg-accent text-[var(--accent-ink)] font-semibold shadow-[0_0_20px_-10px_var(--accent)]'
                  : 'text-white/65 hover:text-white hover:bg-white/[0.06]'
              }`
            }
          >
            <Icon className="w-4 h-4 shrink-0" />
            <span>{label}</span>
          </NavLink>
        ))}

        <div className="pt-5 mt-5 border-t border-white/[0.07] space-y-1.5">
          <p className="px-3 mb-2 text-[10px] font-semibold uppercase tracking-[0.14em] text-white/35">
            Personalize
          </p>
          <button
            onClick={onOpenThemes}
            className="w-full flex items-center gap-3 px-3.5 py-2.5 rounded-2xl text-sm font-medium text-white/65 hover:text-white hover:bg-white/[0.06] transition"
          >
            <Palette className="w-4 h-4 shrink-0" />
            <span>Sky mood</span>
          </button>
          <button
            onClick={onOpenSettings}
            className="w-full flex items-center gap-3 px-3.5 py-2.5 rounded-2xl text-sm font-medium text-white/65 hover:text-white hover:bg-white/[0.06] transition"
          >
            <SlidersHorizontal className="w-4 h-4 shrink-0" />
            <span>Year setup</span>
          </button>
          <NavLink
            to="/profile"
            className={({ isActive }) =>
              `flex items-center gap-3 px-3.5 py-2.5 rounded-2xl text-sm font-medium transition ${
                isActive
                  ? 'bg-white/[0.12] text-white'
                  : 'text-white/65 hover:text-white hover:bg-white/[0.06]'
              }`
            }
          >
            <User className="w-4 h-4 shrink-0" />
            <span>Profile</span>
          </NavLink>
        </div>
      </nav>

      {/* Bottom User Card */}
      <div className="mt-4 pt-4 border-t border-white/[0.07]">
        <div className="flex items-center gap-3 px-2 py-2 rounded-2xl bg-white/[0.03] border border-white/[0.06]">
          <div className="w-9 h-9 rounded-full bg-accent-soft border border-accent/40 text-accent flex items-center justify-center text-xs font-bold shrink-0">
            {initials}
          </div>
          <div className="min-w-0 flex-1">
            <p className="text-xs font-semibold text-white truncate">{user?.name}</p>
            <p className="text-[10px] text-white/45 truncate">Word: {user?.wordForYear || 'RISE'}</p>
          </div>
          <button
            onClick={logout}
            title="Sign out"
            className="p-2 rounded-xl text-white/45 hover:text-rose-300 hover:bg-rose-500/10 transition"
          >
            <LogOut className="w-4 h-4" />
          </button>
        </div>
      </div>
    </aside>
  );
}
