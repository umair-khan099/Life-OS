import { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { getThemeById, SKY_THEMES } from '../constants/themes';
import { useAuth } from './AuthContext';
import { authService } from '../services/authService';

const ThemeContext = createContext(null);

function applyThemeVars(theme) {
  const root = document.documentElement;
  root.style.setProperty('--accent', theme.accent);
  root.style.setProperty('--accent-soft', theme.accentSoft);
  root.style.setProperty('--accent-ink', theme.accentInk);
  root.style.setProperty('--sky-top', theme.skyTop);
  root.style.setProperty('--sky-mid', theme.skyMid);
  root.style.setProperty('--sky-glow', theme.skyGlow);
  root.style.setProperty('--hill-1', theme.hill1);
  root.style.setProperty('--hill-2', theme.hill2);
  root.style.setProperty('--hill-3', theme.hill3);
  root.style.setProperty('--water-top', theme.waterTop);
  root.style.setProperty('--water-bottom', theme.waterBottom);
}

export function ThemeProvider({ children }) {
  const { user, updateUser } = useAuth();
  const [themeId, setThemeId] = useState('lime');

  useEffect(() => {
    const nextId = user?.theme || localStorage.getItem('lifeos_theme') || 'lime';
    setThemeId(nextId);
    applyThemeVars(getThemeById(nextId));
  }, [user?.theme]);

  const setTheme = useCallback(
    async (id) => {
      const theme = getThemeById(id);
      setThemeId(theme.id);
      applyThemeVars(theme);
      localStorage.setItem('lifeos_theme', theme.id);
      if (user) {
        try {
          const updated = await authService.updateProfile({ theme: theme.id });
          updateUser(updated);
        } catch {
          // Keep visual theme applied locally; caller can surface error if needed
        }
      }
    },
    [user, updateUser]
  );

  return (
    <ThemeContext.Provider
      value={{
        themeId,
        theme: getThemeById(themeId),
        themes: SKY_THEMES,
        setTheme,
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error('useTheme must be used within ThemeProvider');
  return ctx;
}
