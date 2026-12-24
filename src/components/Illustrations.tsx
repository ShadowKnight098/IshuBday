import React from 'react';

interface IconProps {
  className?: string;
}

export const TulipMark: React.FC<IconProps> = ({ className = 'w-6 h-6' }) => (
  <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
    <path
      d="M32 58V35"
      stroke="#6d9c7a"
      strokeWidth="3.2"
      strokeLinecap="round"
    />
    <path
      d="M32 48c-8-1-15-6-17-14 7 1 13 5 17 11"
      fill="#8ab895"
    />
    <path
      d="M32 44c8-1 14-6 16-14-7 1-12 5-16 11"
      fill="#76a883"
    />
    <path
      d="M21 22c0-7 6-14 11-16 5 2 11 9 11 16 0 9-5 15-11 15s-11-6-11-15z"
      fill="#f4a8c2"
    />
    <path
      d="M16 19c1 11 7 18 16 18-3-8-4-14-16-18z"
      fill="#ea85a9"
    />
    <path
      d="M48 19c-1 11-7 18-16 18 3-8 4-14 16-18z"
      fill="#e37299"
    />
    <path
      d="M27 16c2 5 4 11 5 20 1-9 3-15 5-20"
      stroke="#fcd6e3"
      strokeWidth="2"
      strokeLinecap="round"
      opacity="0.7"
    />
  </svg>
);

export const CherryBlossomIcon: React.FC<IconProps> = ({ className = 'w-6 h-6' }) => (
  <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
    {[0, 72, 144, 216, 288].map((angle) => (
      <g key={angle} transform={`rotate(${angle} 32 32)`}>
        <path
          d="M32 31C24 26 20 16 25 9c2-2 5-1 7 3 2-4 5-5 7-3 5 7 1 17-7 22z"
          fill="#f9c6d8"
          stroke="#e597b4"
          strokeWidth="1.2"
        />
      </g>
    ))}
    <circle cx="32" cy="32" r="5" fill="#e984a8" />
    {[0, 60, 120, 180, 240, 300].map((a) => (
      <circle
        key={a}
        cx={32 + Math.cos((a * Math.PI) / 180) * 8}
        cy={32 + Math.sin((a * Math.PI) / 180) * 8}
        r="1.4"
        fill="#f7d689"
      />
    ))}
  </svg>
);

export const SparkleStarIcon: React.FC<IconProps> = ({ className = 'w-6 h-6' }) => (
  <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
    <path
      d="M32 6l6.2 19.8L58 32l-19.8 6.2L32 58l-6.2-19.8L6 32l19.8-6.2L32 6z"
      fill="#f5cf7d"
      stroke="#d6a043"
      strokeWidth="1.8"
      strokeLinejoin="round"
    />
    <path
      d="M32 16l3.2 12.8L48 32l-12.8 3.2L32 48l-3.2-12.8L16 32l12.8-3.2L32 16z"
      fill="#fff3cf"
    />
  </svg>
);

export const CrescentMoonIcon: React.FC<IconProps> = ({ className = 'w-6 h-6' }) => (
  <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
    <path
      d="M42.5 11.5A21 21 0 1 0 52 44.5 16.5 16.5 0 1 1 42.5 11.5z"
      fill="#eed295"
      stroke="#d1a652"
      strokeWidth="1.8"
      strokeLinejoin="round"
    />
    <path
      d="M46 18l1.6 4.4L52 24l-4.4 1.6L46 30l-1.6-4.4L40 24l4.4-1.6L46 18z"
      fill="#fff6dc"
    />
  </svg>
);

export const ButterflyIcon: React.FC<IconProps> = ({ className = 'w-10 h-10' }) => (
  <svg viewBox="0 0 80 64" fill="none" className={className} aria-hidden="true">
    <g className="anim-butterfly-wings">
      <path
        d="M39 32C28 12 8 10 8 24c0 10 14 14 31 10z"
        fill="#f5bad0"
        stroke="#d87b9e"
        strokeWidth="1.5"
      />
      <path
        d="M39 34c-11 4-24 12-18 20 5 6 16-2 18-16z"
        fill="#d7c4f5"
        stroke="#a382d6"
        strokeWidth="1.4"
      />
      <path
        d="M41 32c11-20 31-22 31-8 0 10-14 14-31 10z"
        fill="#f5bad0"
        stroke="#d87b9e"
        strokeWidth="1.5"
      />
      <path
        d="M41 34c11 4 24 12 18 20-5 6-16-2-18-16z"
        fill="#d7c4f5"
        stroke="#a382d6"
        strokeWidth="1.4"
      />
      <circle cx="22" cy="24" r="3" fill="#fff7fa" opacity="0.7" />
      <circle cx="58" cy="24" r="3" fill="#fff7fa" opacity="0.7" />
    </g>
    <rect x="38.2" y="21" width="3.6" height="24" rx="1.8" fill="#5e426c" />
    <path d="M39 22c-2-5-5-8-9-9M41 22c2-5 5-8 9-9" stroke="#5e426c" strokeWidth="1.5" strokeLinecap="round" />
  </svg>
);

export const EnvelopeStampIcon: React.FC<IconProps> = ({ className = 'w-6 h-6' }) => (
  <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
    <rect x="8" y="16" width="48" height="34" rx="6" fill="#fbe8ee" stroke="#c85882" strokeWidth="2.2" />
    <path d="M10 19l22 17 22-17" stroke="#c85882" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
    <circle cx="32" cy="36" r="7" fill="#d96990" />
    <path
      d="M32 39.2c-2.2-1.6-3.7-3-3.7-4.4 0-1 .8-1.8 1.8-1.8.8 0 1.5.4 1.9 1 .4-.6 1.1-1 1.9-1 1 0 1.8.8 1.8 1.8 0 1.4-1.5 2.8-3.7 4.4z"
      fill="#fff5f8"
    />
  </svg>
);

export const MemoryCameraIcon: React.FC<IconProps> = ({ className = 'w-6 h-6' }) => (
  <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
    <rect x="12" y="10" width="40" height="44" rx="4" fill="#fffaf5" stroke="#9b7dc9" strokeWidth="2.2" />
    <rect x="17" y="15" width="30" height="26" rx="2" fill="#e6dcf8" />
    <path d="M17 35l8-8 6 6 5-5 11 11v2H17v-6z" fill="#bfa6ea" />
    <circle cx="40" cy="22" r="3.5" fill="#f7d689" />
    <path d="M22 47h20" stroke="#c9a5bf" strokeWidth="2.4" strokeLinecap="round" />
  </svg>
);

export const CakeSmallIcon: React.FC<IconProps> = ({ className = 'w-6 h-6' }) => (
  <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
    <rect x="12" y="34" width="40" height="19" rx="5" fill="#f9d2df" stroke="#c85882" strokeWidth="2" />
    <path d="M12 40c4 4 8-2 12 2s8-2 12 2 8-2 12 2 4-2 4-2" stroke="#fffbf6" strokeWidth="4" strokeLinecap="round" />
    <rect x="19" y="23" width="26" height="12" rx="4" fill="#e8dcf9" stroke="#8d6cd1" strokeWidth="1.8" />
    <rect x="30" y="13" width="4" height="11" rx="2" fill="#f6c76d" />
    <path d="M32 6c2.2 2.4 2.8 4.4 0 6.5-2.8-2.1-2.2-4.1 0-6.5z" fill="#ff9f54" />
    <rect x="8" y="53" width="48" height="4" rx="2" fill="#e6d4de" />
  </svg>
);

export const JarReasonsIcon: React.FC<IconProps> = ({ className = 'w-6 h-6' }) => (
  <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
    <rect x="21" y="10" width="22" height="7" rx="3" fill="#e5b869" stroke="#b9872e" strokeWidth="1.8" />
    <rect x="16" y="17" width="32" height="39" rx="11" fill="#fff4f7" stroke="#c85882" strokeWidth="2" />
    <circle cx="26" cy="36" r="4" fill="#f7c0d3" />
    <circle cx="37" cy="40" r="4.5" fill="#d9c6f5" />
    <circle cx="30" cy="47" r="4" fill="#f8dfa0" />
    <path d="M22 25h8" stroke="#f0d2dc" strokeWidth="2.5" strokeLinecap="round" />
  </svg>
);

export const GiftBoxIcon: React.FC<IconProps> = ({ className = 'w-6 h-6' }) => (
  <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
    <rect x="12" y="26" width="40" height="28" rx="4" fill="#fbe4ec" stroke="#c85882" strokeWidth="2" />
    <rect x="9" y="19" width="46" height="9" rx="3" fill="#f4b7cd" stroke="#c85882" strokeWidth="2" />
    <rect x="29" y="19" width="6" height="35" fill="#d49a45" opacity="0.85" />
    <path d="M32 19c-4-9-15-9-13-2 1 3 8 3 13 2zM32 19c4-9 15-9 13-2-1 3-8 3-13 2z" fill="#e9bc6e" stroke="#b9842c" strokeWidth="1.5" />
  </svg>
);

export const ControllerIcon: React.FC<IconProps> = ({ className = 'w-6 h-6' }) => (
  <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
    <rect x="8" y="19" width="48" height="28" rx="14" fill="#ebe4fa" stroke="#7f5fc3" strokeWidth="2.2" />
    <path d="M22 27v12M16 33h12" stroke="#7f5fc3" strokeWidth="2.8" strokeLinecap="round" />
    <circle cx="42" cy="30" r="2.6" fill="#e07a9f" />
    <circle cx="48" cy="35" r="2.6" fill="#d8a750" />
    <circle cx="38" cy="36" r="2.2" fill="#8ab895" />
  </svg>
);

export const TeacupIcon: React.FC<IconProps> = ({ className = 'w-6 h-6' }) => (
  <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
    <path d="M14 26h28v13c0 8-6 14-14 14s-14-6-14-14V26z" fill="#fff3e6" stroke="#c7836e" strokeWidth="2.2" />
    <path d="M42 29h4c5 0 8 3 8 7s-3 7-8 7h-4" stroke="#c7836e" strokeWidth="2.2" strokeLinecap="round" />
    <path d="M22 19c0-4 3-5 3-8M31 19c0-4 3-5 3-8" stroke="#e4a9b9" strokeWidth="2" strokeLinecap="round" />
    <rect x="10" y="53" width="38" height="4" rx="2" fill="#e6cfcb" />
  </svg>
);

export const SoftCloudIcon: React.FC<IconProps> = ({ className = 'w-12 h-8' }) => (
  <svg viewBox="0 0 120 70" fill="none" className={className} aria-hidden="true">
    <path
      d="M28 56h68c11 0 18-7 18-16 0-8-6-14-14-15-2-11-12-19-24-19-9 0-17 4-21 11-3-1-6-2-9-2-9 0-16 7-17 15-8 1-14 7-14 14 0 7 6 12 13 12z"
      fill="currentColor"
    />
  </svg>
);

export const BlossomBranch: React.FC<IconProps> = ({ className = 'w-72 h-44' }) => (
  <svg viewBox="0 0 320 180" fill="none" className={className} aria-hidden="true">
    <path
      d="M-8 12C54 46 118 52 192 40c40-6 78-18 118-12"
      stroke="#7c5b63"
      strokeWidth="6"
      strokeLinecap="round"
    />
    <path
      d="M84 44c18 22 44 36 74 44M172 42c16 20 34 32 58 38"
      stroke="#8d6a72"
      strokeWidth="3.5"
      strokeLinecap="round"
    />
    {[
      [48, 30, 1.05],
      [92, 46, 0.9],
      [126, 68, 0.85],
      [162, 44, 1.1],
      [204, 38, 0.95],
      [226, 76, 0.8],
      [266, 30, 1.0],
      [152, 86, 0.72],
    ].map(([cx, cy, s], i) => (
      <g key={i} transform={`translate(${cx} ${cy}) scale(${s})`}>
        {[0, 72, 144, 216, 288].map((a) => (
          <ellipse
            key={a}
            cx="0"
            cy="-9"
            rx="6"
            ry="9"
            fill={i % 2 === 0 ? '#f8c3d5' : '#fde0ea'}
            transform={`rotate(${a})`}
          />
        ))}
        <circle cx="0" cy="0" r="3.6" fill="#df7a9f" />
      </g>
    ))}
  </svg>
);

export const WaxSeal: React.FC<{ color?: string; label?: string; className?: string }> = ({
  color = '#d96990',
  label = 'I',
  className = 'w-14 h-14',
}) => (
  <svg viewBox="0 0 80 80" className={className} aria-hidden="true">
    <path
      d="M40 5c6 0 11 4 17 4s11 6 14 11 4 11 4 17-3 12-6 18-8 9-14 12-12 6-18 5-12-4-17-7-10-8-13-14-4-12-2-19 5-12 10-16 10-7 15-8 6-3 10-3z"
      fill={color}
      filter="drop-shadow(0 6px 10px rgba(72, 32, 52, 0.28))"
    />
    <circle cx="40" cy="40" r="24" fill="none" stroke="rgba(255,245,240,0.45)" strokeWidth="2" />
    <text
      x="40"
      y="47"
      textAnchor="middle"
      fill="#fff7f0"
      fontFamily="Cormorant Garamond, Georgia, serif"
      fontSize="26"
      fontStyle="italic"
      fontWeight="700"
    >
      {label}
    </text>
  </svg>
);

export const MemoryEmblem: React.FC<{ symbol: string; className?: string }> = ({
  symbol,
  className = 'w-11 h-11',
}) => {
  switch (symbol) {
    case 'tulip':
      return <TulipMark className={className} />;
    case 'blossom':
      return <CherryBlossomIcon className={className} />;
    case 'star':
      return <SparkleStarIcon className={className} />;
    case 'moon':
      return <CrescentMoonIcon className={className} />;
    case 'butterfly':
      return <ButterflyIcon className={className} />;
    case 'heart':
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          <path
            d="M32 54C18 44 8 34 8 23c0-7.5 6-13 13-13 4.8 0 8.5 2.4 11 6 2.5-3.6 6.2-6 11-6 7 0 13 5.5 13 13 0 11-10 21-24 31z"
            fill="#ef8db0"
            stroke="#c85882"
            strokeWidth="2"
          />
          <path d="M18 22c0-3.5 2.5-6 6-6" stroke="#fff3f7" strokeWidth="2.8" strokeLinecap="round" opacity="0.7" />
        </svg>
      );
    case 'teacup':
      return <TeacupIcon className={className} />;
    default:
      return <SoftCloudIcon className={className} />;
  }
};
