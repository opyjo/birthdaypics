export interface ThemeColors {
  primary: string;
  secondary: string;
  accent: string;
  highlight: string;
  pop: string;
}

export interface ThemeConfig {
  id: string;
  label: string;
  colors: ThemeColors;
  gradient: {
    from: string;
    via: string;
    to: string;
  };
  confettiColors: string[];
  bgTint: string;
}

export const themes: ThemeConfig[] = [
  {
    id: 'pink-party',
    label: 'Pink Party',
    colors: {
      primary: '#FF6B9D',
      secondary: '#C44DFF',
      accent: '#FFD93D',
      highlight: '#4ECDC4',
      pop: '#FF6B6B',
    },
    gradient: {
      from: '#ec4899',
      via: '#a855f7',
      to: '#ec4899',
    },
    confettiColors: ['#FF6B9D', '#C44DFF', '#FFD93D', '#4ECDC4', '#FF6B6B'],
    bgTint: '#fdf2f8',
  },
  {
    id: 'ocean-breeze',
    label: 'Ocean Breeze',
    colors: {
      primary: '#3B82F6',
      secondary: '#06B6D4',
      accent: '#22D3EE',
      highlight: '#6366F1',
      pop: '#0EA5E9',
    },
    gradient: {
      from: '#3b82f6',
      via: '#06b6d4',
      to: '#6366f1',
    },
    confettiColors: ['#3B82F6', '#06B6D4', '#22D3EE', '#6366F1', '#0EA5E9'],
    bgTint: '#eff6ff',
  },
  {
    id: 'golden-glow',
    label: 'Golden Glow',
    colors: {
      primary: '#F59E0B',
      secondary: '#F97316',
      accent: '#FB7185',
      highlight: '#FACC15',
      pop: '#EF4444',
    },
    gradient: {
      from: '#f59e0b',
      via: '#f97316',
      to: '#ef4444',
    },
    confettiColors: ['#F59E0B', '#F97316', '#FB7185', '#FACC15', '#EF4444'],
    bgTint: '#fffbeb',
  },
  {
    id: 'pastel-dream',
    label: 'Pastel Dream',
    colors: {
      primary: '#A78BFA',
      secondary: '#6EE7B7',
      accent: '#FDBA74',
      highlight: '#7DD3FC',
      pop: '#FDA4AF',
    },
    gradient: {
      from: '#a78bfa',
      via: '#6ee7b7',
      to: '#7dd3fc',
    },
    confettiColors: ['#A78BFA', '#6EE7B7', '#FDBA74', '#7DD3FC', '#FDA4AF'],
    bgTint: '#faf5ff',
  },
];

export const DEFAULT_THEME = themes[0];

export function getThemeById(id: string): ThemeConfig {
  return themes.find((t) => t.id === id) ?? DEFAULT_THEME;
}

export function getThemeCSSVars(theme: ThemeConfig): Record<string, string> {
  return {
    '--theme-primary': theme.colors.primary,
    '--theme-secondary': theme.colors.secondary,
    '--theme-accent': theme.colors.accent,
    '--theme-highlight': theme.colors.highlight,
    '--theme-pop': theme.colors.pop,
    '--theme-gradient-from': theme.gradient.from,
    '--theme-gradient-via': theme.gradient.via,
    '--theme-gradient-to': theme.gradient.to,
    '--theme-bg-tint': theme.bgTint,
  };
}
