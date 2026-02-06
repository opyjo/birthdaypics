'use client';

export function FloatingBalloons() {
  const balloons = [
    { color: 'var(--theme-primary)', delay: 0, left: '10%' },
    { color: 'var(--theme-secondary)', delay: 1, left: '25%' },
    { color: 'var(--theme-accent)', delay: 2, left: '75%' },
    { color: 'var(--theme-highlight)', delay: 0.5, left: '90%' },
  ];

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {balloons.map((balloon, index) => (
        <div
          key={index}
          className="absolute bottom-0 w-12 h-16 rounded-full animate-float"
          style={{
            backgroundColor: balloon.color,
            left: balloon.left,
            animationDelay: `${balloon.delay}s`,
            opacity: 0.7,
          }}
        >
          {/* Balloon string */}
          <div
            className="absolute top-full left-1/2 w-0.5 h-12 -translate-x-1/2"
            style={{ backgroundColor: balloon.color }}
          />
        </div>
      ))}
    </div>
  );
}
