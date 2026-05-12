import { useMemo } from 'react';
import { createSeededRandom } from '../utils/random';

/**
 * Multi-layer star field with depth, color variation, and twinkling.
 * Uses seeded random so positions are deterministic.
 */
export default function StarField({ count = 350 }) {
  const { nearStars, midStars, farStars } = useMemo(() => {
    const rng = createSeededRandom(12345);

    // Far stars — tiny, dim, many
    const farStars = Array.from({ length: Math.floor(count * 0.6) }, (_, i) => ({
      id: `far-${i}`,
      x: rng() * 100,
      y: rng() * 100,
      r: rng() * 0.6 + 0.2,
      delay: rng() * 10,
      duration: rng() * 5 + 4,
      opacity: rng() * 0.4 + 0.15,
      color: 'white',
    }));

    // Mid stars — medium, varied color
    const starColors = ['white', '#bae6fd', '#e0e7ff', '#fde68a', '#fca5a5'];
    const midStars = Array.from({ length: Math.floor(count * 0.3) }, (_, i) => ({
      id: `mid-${i}`,
      x: rng() * 100,
      y: rng() * 100,
      r: rng() * 1.0 + 0.5,
      delay: rng() * 8,
      duration: rng() * 4 + 2,
      opacity: rng() * 0.5 + 0.3,
      color: starColors[Math.floor(rng() * starColors.length)],
    }));

    // Near stars — large, bright, glowing
    const nearStars = Array.from({ length: Math.floor(count * 0.1) }, (_, i) => ({
      id: `near-${i}`,
      x: rng() * 100,
      y: rng() * 100,
      r: rng() * 1.5 + 1.0,
      delay: rng() * 6,
      duration: rng() * 3 + 2,
      opacity: rng() * 0.4 + 0.6,
      color: rng() > 0.5 ? '#bae6fd' : '#e0e7ff',
      glow: true,
    }));

    return { nearStars, midStars, farStars };
  }, [count]);

  const allStars = [...farStars, ...midStars, ...nearStars];

  return (
    <div
      aria-hidden="true"
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 0,
        pointerEvents: 'none',
        overflow: 'hidden',
      }}
    >
      <svg
        width="100%"
        height="100%"
        xmlns="http://www.w3.org/2000/svg"
        style={{ position: 'absolute', inset: 0 }}
      >
        <defs>
          {/* Glow filter for bright stars */}
          <filter id="star-glow" x="-100%" y="-100%" width="300%" height="300%">
            <feGaussianBlur stdDeviation="1.5" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {allStars.map((s) => (
          <circle
            key={s.id}
            cx={`${s.x}%`}
            cy={`${s.y}%`}
            r={s.r}
            fill={s.color}
            filter={s.glow ? 'url(#star-glow)' : undefined}
            style={{
              opacity: s.opacity,
              animation: `twinkle ${s.duration}s ${s.delay}s ease-in-out infinite`,
            }}
          />
        ))}
      </svg>
    </div>
  );
}
