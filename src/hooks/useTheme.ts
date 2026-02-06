'use client';

import { useState, useEffect, useCallback } from 'react';
import { ThemeConfig, DEFAULT_THEME, getThemeById, getThemeCSSVars } from '@/lib/themes';

const STORAGE_KEY = 'birthday-theme';

function applyThemeVars(theme: ThemeConfig) {
  const vars = getThemeCSSVars(theme);
  const root = document.documentElement;
  for (const [key, value] of Object.entries(vars)) {
    root.style.setProperty(key, value);
  }
}

export function useTheme() {
  const [theme, setThemeState] = useState<ThemeConfig>(DEFAULT_THEME);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    const initial = stored ? getThemeById(stored) : DEFAULT_THEME;
    setThemeState(initial);
    applyThemeVars(initial);
    setMounted(true);
  }, []);

  const setTheme = useCallback((newTheme: ThemeConfig) => {
    setThemeState(newTheme);
    localStorage.setItem(STORAGE_KEY, newTheme.id);
    applyThemeVars(newTheme);
  }, []);

  return { theme, setTheme, config: theme, mounted };
}
