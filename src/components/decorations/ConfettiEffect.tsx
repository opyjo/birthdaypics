'use client';

import { useEffect } from 'react';
import confetti from 'canvas-confetti';

function getThemeConfettiColors(): string[] {
  const style = getComputedStyle(document.documentElement);
  const colors = [
    style.getPropertyValue('--theme-primary').trim(),
    style.getPropertyValue('--theme-secondary').trim(),
    style.getPropertyValue('--theme-accent').trim(),
    style.getPropertyValue('--theme-highlight').trim(),
    style.getPropertyValue('--theme-pop').trim(),
  ];
  // Fallback if CSS vars haven't loaded yet
  if (colors.every((c) => c === '')) {
    return ['#FF6B9D', '#C44DFF', '#FFD93D', '#4ECDC4', '#FF6B6B'];
  }
  return colors;
}

export function ConfettiEffect() {
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) {
      return;
    }

    const colors = getThemeConfettiColors();
    const duration = 3000;
    const end = Date.now() + duration;

    const frame = () => {
      confetti({
        particleCount: 3,
        angle: 60,
        spread: 55,
        origin: { x: 0, y: 0.6 },
        colors,
      });

      confetti({
        particleCount: 3,
        angle: 120,
        spread: 55,
        origin: { x: 1, y: 0.6 },
        colors,
      });

      if (Date.now() < end) {
        requestAnimationFrame(frame);
      }
    };

    frame();
  }, []);

  return null;
}
