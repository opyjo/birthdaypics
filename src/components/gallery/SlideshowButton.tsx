'use client';

import { Play } from 'lucide-react';

interface SlideshowButtonProps {
  delay: number;
  onDelayChange: (delay: number) => void;
  onStart: () => void;
}

const speeds = [
  { label: '2s', value: 2000 },
  { label: '3s', value: 3000 },
  { label: '5s', value: 5000 },
];

export function SlideshowButton({ delay, onDelayChange, onStart }: SlideshowButtonProps) {
  return (
    <div className="flex items-center justify-center gap-3 mb-8">
      <button
        onClick={onStart}
        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-white font-medium shadow-md transition-opacity hover:opacity-90"
        style={{ backgroundColor: 'var(--theme-primary)' }}
      >
        <Play className="w-4 h-4" />
        Slideshow
      </button>
      <div className="flex gap-1">
        {speeds.map((speed) => (
          <button
            key={speed.value}
            onClick={() => onDelayChange(speed.value)}
            className={`px-3 py-1.5 rounded-full text-sm font-medium transition-colors ${
              delay === speed.value
                ? 'text-white shadow-sm'
                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}
            style={delay === speed.value ? { backgroundColor: 'var(--theme-secondary)' } : undefined}
          >
            {speed.label}
          </button>
        ))}
      </div>
    </div>
  );
}
