'use client';

import { useState } from 'react';
import { Palette } from 'lucide-react';
import { useTheme } from '@/hooks/useTheme';
import { themes, ThemeConfig } from '@/lib/themes';

export function ThemeToggle() {
  const { theme, setTheme, mounted } = useTheme();
  const [open, setOpen] = useState(false);

  if (!mounted) return null;

  return (
    <div className="fixed bottom-8 left-8 z-50">
      {open && (
        <div className="absolute bottom-14 left-0 bg-white rounded-xl shadow-2xl p-3 min-w-[180px] border border-gray-100">
          {themes.map((t: ThemeConfig) => (
            <button
              key={t.id}
              onClick={() => {
                setTheme(t);
                setOpen(false);
              }}
              className={`flex items-center gap-3 w-full px-3 py-2 rounded-lg text-sm transition-colors ${
                theme.id === t.id ? 'bg-gray-100 font-semibold' : 'hover:bg-gray-50'
              }`}
            >
              <div className="flex gap-1">
                {Object.values(t.colors).slice(0, 3).map((color, i) => (
                  <span
                    key={i}
                    className="w-4 h-4 rounded-full border border-white shadow-sm"
                    style={{ backgroundColor: color }}
                  />
                ))}
              </div>
              <span className="text-gray-700">{t.label}</span>
            </button>
          ))}
        </div>
      )}
      <button
        onClick={() => setOpen(!open)}
        className="w-12 h-12 rounded-full shadow-lg flex items-center justify-center transition-colors text-white"
        style={{ backgroundColor: theme.colors.primary }}
        aria-label="Change theme"
      >
        <Palette className="w-5 h-5" />
      </button>
    </div>
  );
}
