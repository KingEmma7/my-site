'use client';

import {
  createContext,
  useContext,
  useEffect,
  useSyncExternalStore,
  useCallback,
  type ReactNode,
} from 'react';

/**
 * Theme System
 * 
 * Three-layer theming:
 * 1. Color mode: light | dark | system
 * 2. Accent color: violet | emerald | amber | rose | cyan
 * 
 * Performance notes:
 * - Theme stored in localStorage to prevent flash
 * - Script injection in layout.tsx handles initial theme
 * - No hydration mismatch via suppressHydrationWarning
 */

type Theme = 'light' | 'dark' | 'system';
type Accent = 'violet' | 'emerald' | 'amber' | 'rose' | 'cyan';

interface ThemeContextValue {
  theme: Theme;
  accent: Accent;
  resolvedTheme: 'light' | 'dark';
  setTheme: (theme: Theme) => void;
  setAccent: (accent: Accent) => void;
}

const ThemeContext = createContext<ThemeContextValue | null>(null);

const THEME_KEY = 'portfolio-theme';
const ACCENT_KEY = 'portfolio-accent';

function getSystemTheme(): 'light' | 'dark' {
  if (typeof window === 'undefined') return 'light';
  return window.matchMedia('(prefers-color-scheme: dark)').matches
    ? 'dark'
    : 'light';
}

function subscribe(callback: () => void) {
  const media = window.matchMedia('(prefers-color-scheme: dark)');
  media.addEventListener('change', callback);
  window.addEventListener('storage', callback);
  window.addEventListener('portfolio-preference', callback);
  return () => {
    media.removeEventListener('change', callback);
    window.removeEventListener('storage', callback);
    window.removeEventListener('portfolio-preference', callback);
  };
}

// Blocked browser storage should still allow changes for this visit.
const memory = new Map<string, string>();
function read(key: string) {
  try {
    return memory.get(key) ?? localStorage.getItem(key);
  } catch {
    return memory.get(key);
  }
}
function save(key: string, value: string) {
  try {
    localStorage.setItem(key, value);
  } catch {
    memory.set(key, value);
  }
  window.dispatchEvent(new Event('portfolio-preference'));
}

export function ThemeProvider({ children }: { children: ReactNode }) {
  const storedTheme = useSyncExternalStore(subscribe, () => read(THEME_KEY), () => null);
  const storedAccent = useSyncExternalStore(subscribe, () => read(ACCENT_KEY), () => null);
  const system = useSyncExternalStore(subscribe, getSystemTheme, () => 'light' as const);
  const theme: Theme = storedTheme === 'light' || storedTheme === 'dark' ? storedTheme : 'system';
  const accent: Accent = storedAccent === 'amber' || storedAccent === 'emerald' ||
    storedAccent === 'cyan' || storedAccent === 'rose' ? storedAccent : 'violet';
  const resolvedTheme = theme === 'system' ? system : theme;

  useEffect(() => {
    const root = document.documentElement;
    root.dataset.theme = resolvedTheme;
    root.classList.remove('light', 'dark');
    root.classList.add(resolvedTheme);
    root.dataset.accent = accent;
  }, [accent, resolvedTheme]);

  const setTheme = useCallback((value: Theme) => save(THEME_KEY, value), []);
  const setAccent = useCallback((value: Accent) => save(ACCENT_KEY, value), []);

  return (
    <ThemeContext.Provider
      value={{ theme, accent, resolvedTheme, setTheme, setAccent }}
    >
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme(): ThemeContextValue {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
}
