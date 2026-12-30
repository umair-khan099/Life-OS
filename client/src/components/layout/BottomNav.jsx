import { NavLink } from 'react-router-dom';
import { Sun, CalendarDays, Compass, LayoutGrid, User } from 'lucide-react';

const ITEMS = [
  { to: '/today', label: 'Today', icon: Sun },
  { to: '/week', label: 'Week', icon: CalendarDays },
  { to: '/vision', label: 'Vision', icon: Compass },
  { to: '/year', label: 'Year', icon: LayoutGrid },
  { to: '/profile', label: 'Profile', icon: User },
];

export function BottomNav() {
  return (
    <nav className="lg:hidden fixed bottom-0 inset-x-0 z-40 px-3 pb-3 pt-1 pointer-events-none">
      <div className="pointer-events-auto mx-auto max-w-md flex items-center justify-between bg-[#141715]/95 backdrop-blur-xl border border-white/10 rounded-full p-1.5 shadow-2xl">
        {ITEMS.map(({ to, label, icon: Icon }) => (
          <NavLink
            key={to}
            to={to}
            className={({ isActive }) =>
              `flex-1 flex flex-col items-center justify-center gap-0.5 py-2 px-1 rounded-full text-[10px] font-semibold transition-all ${
                isActive
                  ? 'bg-accent text-[var(--accent-ink)]'
                  : 'text-white/55 hover:text-white'
              }`
            }
          >
            <Icon className="w-4 h-4" />
            <span>{label}</span>
          </NavLink>
        ))}
      </div>
    </nav>
  );
}
