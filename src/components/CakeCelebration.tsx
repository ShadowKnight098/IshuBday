import React, { useMemo, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';
import type { Group, Mesh } from 'three';
import { Flame, RotateCcw, Sparkles, Wind } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import { playChime, playSparkleChord } from '../utils/sound';

interface CakeCelebrationProps {
  muted: boolean;
  volume: number;
  onAllBlown: () => void;
}

const CANDLE_COUNT = 5;

const CANDLE_POSITIONS: [number, number, number][] = [
  [0, 1.52, 0],
  [-0.58, 1.52, 0.36],
  [0.58, 1.52, 0.36],
  [-0.52, 1.52, -0.42],
  [0.52, 1.52, -0.42],
];

const CANDLE_COLORS = ['#f4a7c3', '#cbb6f2', '#f7d689', '#f7c1b3', '#b8dcf5'];

class WebGLErrorBoundary extends React.Component<
  { fallback: React.ReactNode; children: React.ReactNode },
  { hasError: boolean }
> {
  constructor(props: { fallback: React.ReactNode; children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  render() {
    if (this.state.hasError) return this.props.fallback;
    return this.props.children;
  }
}

const CandleFlameMesh: React.FC<{ lit: boolean; index: number }> = ({ lit, index }) => {
  const ref = useRef<Mesh>(null);
  useFrame(({ clock }) => {
    if (!ref.current || !lit) return;
    const t = clock.getElapsedTime() + index * 1.1;
    ref.current.scale.set(
      1 + Math.sin(t * 7.2) * 0.08,
      1 + Math.cos(t * 9.5) * 0.14,
      1 + Math.sin(t * 6.4) * 0.08
    );
    ref.current.rotation.z = Math.sin(t * 5.2) * 0.12;
  });

  if (!lit) return null;
  return (
    <group position={[0, 0.44, 0]}>
      <mesh ref={ref}>
        <coneGeometry args={[0.075, 0.24, 12]} />
        <meshStandardMaterial
          color="#ffd166"
          emissive="#ff9f43"
          emissiveIntensity={2.1}
          roughness={0.2}
        />
      </mesh>
    </group>
  );
};

const CakeScene3D: React.FC<{
  lit: boolean[];
  onBlowCandle: (idx: number) => void;
}> = ({ lit, onBlowCandle }) => {
  const groupRef = useRef<Group>(null);

  const sprinkles = useMemo(
    () =>
      Array.from({ length: 24 }, (_, i) => {
        const angle = (i / 24) * Math.PI * 2;
        const r = 1.05 + (i % 3) * 0.12;
        return {
          x: Math.cos(angle) * r,
          z: Math.sin(angle) * r,
          color: CANDLE_COLORS[i % CANDLE_COLORS.length],
          rot: i * 0.7,
        };
      }),
    []
  );

  const dollops = useMemo(
    () =>
      Array.from({ length: 14 }, (_, i) => {
        const angle = (i / 14) * Math.PI * 2;
        return {
          x: Math.cos(angle) * 1.38,
          z: Math.sin(angle) * 1.38,
        };
      }),
    []
  );

  const topDollops = useMemo(
    () =>
      Array.from({ length: 10 }, (_, i) => {
        const angle = (i / 10) * Math.PI * 2;
        return {
          x: Math.cos(angle) * 0.96,
          z: Math.sin(angle) * 0.96,
        };
      }),
    []
  );

  useFrame(({ clock }) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = Math.sin(clock.getElapsedTime() * 0.35) * 0.42;
    }
  });

  const anyLit = lit.some(Boolean);

  return (
    <>
      <ambientLight intensity={0.82} color="#fff6fa" />
      <directionalLight position={[4, 6, 4]} intensity={1.15} color="#fff4e6" />
      <directionalLight position={[-4, 3, -3]} intensity={0.48} color="#e2d4fa" />
      {anyLit && <pointLight position={[0, 2.2, 0]} color="#ffcf80" intensity={1.8} distance={5} decay={2} />}

      <group ref={groupRef} position={[0, -0.55, 0]}>
        {/* Porcelain Cake Plate */}
        <mesh position={[0, -0.14, 0]}>
          <cylinderGeometry args={[2.02, 1.85, 0.16, 32]} />
          <meshStandardMaterial color="#fffbf7" roughness={0.28} metalness={0.05} />
        </mesh>
        <mesh position={[0, -0.05, 0]}>
          <cylinderGeometry args={[2.06, 2.02, 0.04, 32]} />
          <meshStandardMaterial color="#e6c37f" roughness={0.32} metalness={0.55} />
        </mesh>

        {/* Bottom Tier (Soft Strawberry Blush) */}
        <mesh position={[0, 0.36, 0]}>
          <cylinderGeometry args={[1.55, 1.58, 0.85, 32]} />
          <meshStandardMaterial color="#f6c1d3" roughness={0.55} />
        </mesh>
        {/* Bottom Tier Cream Drip Ring */}
        <mesh position={[0, 0.78, 0]}>
          <cylinderGeometry args={[1.58, 1.56, 0.12, 32]} />
          <meshStandardMaterial color="#fffaf6" roughness={0.4} />
        </mesh>
        {dollops.map((d, i) => (
          <mesh key={i} position={[d.x, 0.84, d.z]}>
            <sphereGeometry args={[0.14, 10, 10]} />
            <meshStandardMaterial color="#fff8f4" roughness={0.38} />
          </mesh>
        ))}

        {/* Top Tier (Dreamy Pastel Lavender) */}
        <mesh position={[0, 1.16, 0]}>
          <cylinderGeometry args={[1.1, 1.13, 0.72, 32]} />
          <meshStandardMaterial color="#dfd1f7" roughness={0.52} />
        </mesh>
        {/* Top Frosting Glaze */}
        <mesh position={[0, 1.52, 0]}>
          <cylinderGeometry args={[1.12, 1.1, 0.08, 32]} />
          <meshStandardMaterial color="#fffaf6" roughness={0.35} />
        </mesh>
        {topDollops.map((d, i) => (
          <mesh key={i} position={[d.x, 1.56, d.z]}>
            <sphereGeometry args={[0.11, 10, 10]} />
            <meshStandardMaterial color="#f9d2e1" roughness={0.4} />
          </mesh>
        ))}

        {/* Sprinkles */}
        {sprinkles.map((sp, i) => (
          <mesh key={i} position={[sp.x * 0.75, 1.58, sp.z * 0.75]} rotation={[0, sp.rot, Math.PI / 2]}>
            <capsuleGeometry args={[0.02, 0.07, 6, 8]} />
            <meshStandardMaterial color={sp.color} roughness={0.35} />
          </mesh>
        ))}

        {/* Clickable Candles */}
        {CANDLE_POSITIONS.map((pos, idx) => (
          <group
            key={idx}
            position={pos}
            onClick={(e) => {
              e.stopPropagation();
              onBlowCandle(idx);
            }}
          >
            <mesh position={[0, 0.2, 0]}>
              <cylinderGeometry args={[0.055, 0.06, 0.4, 20]} />
              <meshStandardMaterial color={CANDLE_COLORS[idx]} roughness={0.45} />
            </mesh>
            <mesh position={[0, 0.42, 0]}>
              <cylinderGeometry args={[0.008, 0.008, 0.06, 8]} />
              <meshStandardMaterial color="#3c2a36" />
            </mesh>
            <CandleFlameMesh lit={lit[idx]} index={idx} />
          </group>
        ))}
      </group>
    </>
  );
};

/* Graceful illustrated SVG cake fallback if WebGL is disabled */
const IllustratedCakeFallback: React.FC<{
  lit: boolean[];
  onBlowCandle: (idx: number) => void;
}> = ({ lit, onBlowCandle }) => (
  <div className="flex items-center justify-center h-full">
    <svg viewBox="0 0 360 280" className="w-full max-w-[340px]" aria-label="Interactive birthday cake illustration">
      <ellipse cx="180" cy="242" rx="145" ry="18" fill="#e9dbe3" />
      <rect x="64" y="168" width="232" height="72" rx="18" fill="#f7c4d6" />
      <path d="M64 185c18 16 32-4 50 10s34-6 52 10 34-6 52 10 34-6 52 10 26-4 26-4v-16H64z" fill="#fffaf6" />
      <rect x="102" y="114" width="156" height="58" rx="16" fill="#dfd1f7" />
      <path d="M102 128c16 14 28-4 44 8s28-4 44 8 28-4 44 8 24-4 24-4v-14H102z" fill="#fffaf6" />

      {[124, 152, 180, 208, 236].map((x, idx) => (
        <g
          key={x}
          className="cursor-pointer"
          onClick={() => onBlowCandle(idx)}
          role="button"
          aria-label={`Candle ${idx + 1} (${lit[idx] ? 'lit, click to blow out' : 'extinguished'})`}
        >
          <rect x={x - 6} y={76} width="12" height="40" rx="4" fill={CANDLE_COLORS[idx]} />
          <rect x={x - 1} y={69} width="2" height="8" fill="#463242" />
          {lit[idx] && (
            <path
              className="anim-flame"
              d={`M${x} 45c7 11 9 18 0 25-9-7-7-14 0-25z`}
              fill="#ffb657"
            />
          )}
        </g>
      ))}
    </svg>
  </div>
);

export const CakeCelebration: React.FC<CakeCelebrationProps> = ({
  muted,
  volume,
  onAllBlown,
}) => {
  const [lit, setLit] = useState<boolean[]>(Array(CANDLE_COUNT).fill(true));
  const [hearts, setHearts] = useState<number[]>([]);
  const [smokeBurst, setSmokeBurst] = useState(0);

  const litCount = lit.filter(Boolean).length;
  const allOut = litCount === 0;

  const triggerGrandCelebration = () => {
    onAllBlown();
    setHearts((h) => [...h, ...Array.from({ length: 14 }, (_, i) => Date.now() + i)]);
    playSparkleChord(muted, volume);

    const end = Date.now() + 1400;
    const frame = () => {
      confetti({
        particleCount: 6,
        angle: 60,
        spread: 60,
        origin: { x: 0.1, y: 0.65 },
        colors: ['#f7a8c4', '#cbb6f2', '#f7d689', '#fff4f7'],
      });
      confetti({
        particleCount: 6,
        angle: 120,
        spread: 60,
        origin: { x: 0.9, y: 0.65 },
        colors: ['#f7a8c4', '#cbb6f2', '#f7d689', '#fff4f7'],
      });
      if (Date.now() < end) requestAnimationFrame(frame);
    };
    frame();
  };

  const handleBlowCandle = (idx: number) => {
    if (!lit[idx]) return;
    const next = lit.map((v, i) => (i === idx ? false : v));
    setLit(next);
    setSmokeBurst((s) => s + 1);
    if (!muted && volume > 0) playChime(587.33 + idx * 55, volume * 0.12);

    if (next.every((v) => !v)) {
      triggerGrandCelebration();
    }
  };

  const handleBlowAll = () => {
    if (allOut) return;
    setLit(Array(CANDLE_COUNT).fill(false));
    setSmokeBurst((s) => s + 1);
    triggerGrandCelebration();
  };

  const handleRelight = () => {
    setLit(Array(CANDLE_COUNT).fill(true));
    setHearts([]);
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 pt-8 pb-20 relative">
      <div className="text-center max-w-2xl mx-auto mb-6">
        <p className="text-xs uppercase tracking-[0.22em] font-semibold text-gold-500">
          Birthday Celebration
        </p>
        <h1 className="font-serif-display text-4xl sm:text-5xl font-medium text-plum-900 mt-1">
          Make a Birthday Wish, {siteConfig.recipientName}
        </h1>
        <p className="mt-2 text-sm sm:text-base text-plum-700/80">
          {allOut
            ? 'Every single candle is out — your wish is officially on its way to the stars ♡'
            : `Click any glowing candle directly on the 3D cake (or press the button below) to blow them out. ${litCount} left lit!`}
        </p>
      </div>

      {/* 3D Cake Stage */}
      <div
        className="relative rounded-[36px] overflow-hidden border border-blush-200/60 shadow-[0_28px_60px_-24px_rgba(40,18,54,0.42)] h-[360px] sm:h-[430px]"
        style={{
          background: allOut
            ? 'radial-gradient(circle at 50% 30%, #4d356e 0%, #241738 65%, #160e24 100%)'
            : 'radial-gradient(circle at 50% 32%, #4a2d5e 0%, #2a1a40 62%, #181028 100%)',
        }}
      >
        <WebGLErrorBoundary
          fallback={<IllustratedCakeFallback lit={lit} onBlowCandle={handleBlowCandle} />}
        >
          <Canvas
            camera={{ position: [0, 2.35, 5.1], fov: 38 }}
            dpr={[1, 1.5]}
            gl={{ antialias: true, powerPreference: 'high-performance' }}
          >
            <CakeScene3D lit={lit} onBlowCandle={handleBlowCandle} />
          </Canvas>
        </WebGLErrorBoundary>

        {/* Rising smoke wisps */}
        {smokeBurst > 0 && (
          <div key={smokeBurst} className="pointer-events-none absolute inset-x-0 top-[28%] flex justify-center gap-6" aria-hidden="true">
            {[0, 1, 2].map((s) => (
              <span
                key={s}
                className="w-7 h-7 rounded-full bg-white/45 blur-md"
                style={{ animation: `smoke-puff 1.4s ease-out ${s * 0.12}s forwards` }}
              />
            ))}
          </div>
        )}

        {/* Floating Hearts Celebration */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
          {hearts.map((id, i) => (
            <span
              key={id}
              className="absolute bottom-6 text-2xl sm:text-3xl"
              style={{
                left: `${10 + ((i * 6.4) % 80)}%`,
                animation: `heart-rise ${2.6 + (i % 4) * 0.5}s ease-out ${(i % 5) * 0.14}s forwards`,
              }}
            >
              {i % 3 === 0 ? '💗' : i % 3 === 1 ? '💜' : '✨'}
            </span>
          ))}
        </div>

        {/* Accessible candle buttons overlay at top corners for keyboard users */}
        <div className="absolute bottom-4 inset-x-4 flex flex-wrap items-center justify-center gap-2 z-20">
          {!allOut ? (
            <>
              <button
                type="button"
                onClick={handleBlowAll}
                className="inline-flex items-center gap-2 rounded-full px-6 py-2.5 text-sm font-semibold text-white shadow-lg cursor-pointer hover:scale-105 transition-transform"
                style={{ background: 'linear-gradient(135deg, #d86592 0%, #9b70cf 100%)' }}
              >
                <Wind className="w-4 h-4" />
                Blow out candles & make a wish
              </button>
              <div className="hidden sm:flex items-center gap-1 bg-white/15 backdrop-blur-md rounded-full px-2 py-1 border border-white/20">
                {lit.map((isLit, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => handleBlowCandle(idx)}
                    disabled={!isLit}
                    aria-label={isLit ? `Blow out candle ${idx + 1}` : `Candle ${idx + 1} is out`}
                    className={`w-7 h-7 rounded-full flex items-center justify-center transition-all cursor-pointer disabled:opacity-35 ${
                      isLit ? 'bg-amber-200/30 text-amber-200 hover:bg-amber-200/50' : 'text-white/40'
                    }`}
                  >
                    <Flame className="w-3.5 h-3.5" />
                  </button>
                ))}
              </div>
            </>
          ) : (
            <button
              type="button"
              onClick={handleRelight}
              className="inline-flex items-center gap-2 rounded-full px-5 py-2 text-xs font-semibold text-cream bg-white/15 hover:bg-white/25 border border-white/25 backdrop-blur-md cursor-pointer transition-colors"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Relight candles
            </button>
          )}
        </div>
      </div>

      {/* Final Birthday Message Reveal */}
      <AnimatePresence>
        {allOut && (
          <motion.section
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="mt-8 paper-lined paper-card rounded-[34px] p-8 sm:p-11 text-center max-w-3xl mx-auto"
          >
            <Sparkles className="w-8 h-8 text-gold-400 mx-auto mb-3" />
            <h2 className="font-serif-display italic text-3xl sm:text-4xl font-semibold text-plum-900">
              {siteConfig.finalBirthdayTitle}
            </h2>
            <p className="mt-4 text-sm sm:text-base text-plum-800 leading-[1.85] max-w-2xl mx-auto">
              {siteConfig.finalBirthdayMessage}
            </p>
            <p className="mt-5 font-hand text-3xl text-blush-600">
              Happy Birthday, {siteConfig.recipientName}! ♡
            </p>
          </motion.section>
        )}
      </AnimatePresence>
    </div>
  );
};
