import React, { useMemo } from 'react';
import { ButterflyIcon, SoftCloudIcon } from './Illustrations';

interface AmbientSkyProps {
  paused: boolean;
  onButterflyDoubleClick: () => void;
  onSecretStarClick: (starId: string) => void;
  foundEggs: string[];
}

export const AmbientSky: React.FC<AmbientSkyProps> = React.memo(
  ({ paused, onButterflyDoubleClick, onSecretStarClick, foundEggs }) => {
    const petals = useMemo(
      () =>
        Array.from({ length: 10 }, (_, i) => ({
          id: i,
          left: `${(i * 9.8 + (i % 3) * 2.4) % 96}%`,
          delay: `${(i * 1.65) % 14}s`,
          duration: `${14 + (i % 4) * 3}s`,
          size: 10 + (i % 3) * 3,
          hue: i % 3 === 0 ? '#f8c3d6' : i % 3 === 1 ? '#fde2ec' : '#e6d8fa',
        })),
      []
    );

    const dust = useMemo(
      () =>
        Array.from({ length: 12 }, (_, i) => ({
          id: i,
          top: `${10 + ((i * 19) % 78)}%`,
          left: `${6 + ((i * 25) % 88)}%`,
          size: 3.5 + (i % 2) * 1.5,
          delay: `${(i * 0.85) % 4}s`,
        })),
      []
    );

    const skyStars = [
      { id: 'egg-star-sky-1', top: '14%', left: '8%', label: 'A tiny glowing star near the left corner' },
      { id: 'egg-star-sky-2', top: '22%', right: '7%', label: 'A sparkling star near the top right' },
    ];

    return (
      <div
        className={`fixed inset-0 pointer-events-none overflow-hidden z-0 ${paused ? 'anim-paused' : ''}`}
        style={{ contain: 'layout style paint' }}
        aria-hidden="false"
      >
        {/* Lightweight drifting soft clouds (GPU transform only) */}
        <div
          className="absolute top-[7%] text-white/55 will-change-transform"
          style={{
            animation: 'drift-cloud 68s linear infinite',
            animationPlayState: paused ? 'paused' : 'running',
          }}
        >
          <SoftCloudIcon className="w-44 h-24 opacity-65" />
        </div>
        <div
          className="absolute bottom-[14%] text-lavender-100/60 will-change-transform"
          style={{
            animation: 'drift-cloud 84s linear infinite',
            animationDelay: '-42s',
            animationPlayState: paused ? 'paused' : 'running',
          }}
        >
          <SoftCloudIcon className="w-48 h-24 opacity-50" />
        </div>

        {/* Gentle twinkling stardust (no costly box-shadow repaints) */}
        {dust.map((p) => (
          <span
            key={p.id}
            aria-hidden="true"
            className="absolute rounded-full bg-gold-300/80 anim-twinkle"
            style={{
              top: p.top,
              left: p.left,
              width: p.size,
              height: p.size,
              animationDelay: p.delay,
            }}
          />
        ))}

        {/* Falling cherry blossom petals (compositor translate3d + rotate only) */}
        {petals.map((p) => (
          <span
            key={p.id}
            aria-hidden="true"
            className="absolute top-0 rounded-tl-full rounded-br-full will-change-transform"
            style={{
              left: p.left,
              width: p.size,
              height: p.size * 0.72,
              background: p.hue,
              animation: `petal-fall ${p.duration} linear infinite`,
              animationDelay: p.delay,
              opacity: 0.75,
              animationPlayState: paused ? 'paused' : 'running',
            }}
          />
        ))}

        {/* Secret clickable floating stars (easter eggs) */}
        {skyStars.map((star) => {
          const discovered = foundEggs.includes(star.id);
          return (
            <button
              key={star.id}
              type="button"
              onClick={() => onSecretStarClick(star.id)}
              aria-label={discovered ? `${star.label} (already discovered)` : star.label}
              className="pointer-events-auto absolute z-10 w-8 h-8 flex items-center justify-center rounded-full transition-transform hover:scale-125 focus-visible:scale-125 cursor-pointer group"
              style={{ top: star.top, left: star.left, right: star.right }}
              title="Psst... shiny star"
            >
              <svg
                viewBox="0 0 32 32"
                className={`w-5 h-5 anim-twinkle ${discovered ? 'opacity-90' : 'opacity-65 group-hover:opacity-100'}`}
                aria-hidden="true"
              >
                <path
                  d="M16 2l3.4 10.6L30 16l-10.6 3.4L16 30l-3.4-10.6L2 16l10.6-3.4L16 2z"
                  fill={discovered ? '#f0be5b' : '#f4a9c4'}
                />
              </svg>
            </button>
          );
        })}

        {/* Floating decorative butterfly (double-click easter egg) */}
        <button
          type="button"
          onDoubleClick={onButterflyDoubleClick}
          onKeyDown={(e) => {
            if (e.key === 'Enter') onButterflyDoubleClick();
          }}
          aria-label="Decorative pastel butterfly (double-click for a secret giggle)"
          title="Double-click me!"
          className="pointer-events-auto fixed bottom-24 left-6 hidden md:flex items-center justify-center w-12 h-12 rounded-full anim-float cursor-pointer z-10 transition-transform hover:scale-110"
        >
          <ButterflyIcon className="w-10 h-8" />
        </button>
      </div>
    );
  }
);
