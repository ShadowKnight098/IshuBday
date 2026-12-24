import React, { useEffect, useMemo, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Lock, Sparkles } from 'lucide-react';
import { BlossomBranch, TulipMark } from './Illustrations';
import { SmartImage } from './SmartImage';

interface CountdownLockProps {
  unlockAt: string;
  onUnlock: () => void;
}

interface TimeParts {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  remainingMs: number;
}

function getTimeRemaining(targetMs: number): TimeParts {
  const remainingMs = Math.max(0, targetMs - Date.now());
  const totalSeconds = Math.floor(remainingMs / 1000);
  return {
    days: Math.floor(totalSeconds / 86_400),
    hours: Math.floor((totalSeconds % 86_400) / 3600),
    minutes: Math.floor((totalSeconds % 3600) / 60),
    seconds: totalSeconds % 60,
    remainingMs,
  };
}

const pad = (n: number) => String(n).padStart(2, '0');

export const CountdownLock: React.FC<CountdownLockProps> = ({ unlockAt, onUnlock }) => {
  const targetMs = useMemo(() => new Date(unlockAt).getTime(), [unlockAt]);
  const [time, setTime] = useState<TimeParts>(() => getTimeRemaining(targetMs));
  const tapCountRef = useRef(0);
  const tapResetRef = useRef<number | null>(null);

  const petals = useMemo(
    () =>
      Array.from({ length: 10 }, (_, i) => ({
        id: i,
        left: `${(i * 9.8 + (i % 3) * 2.2) % 96}%`,
        delay: `${(i * 1.4) % 12}s`,
        duration: `${13 + (i % 4) * 2.6}s`,
        size: 10 + (i % 3) * 3,
        hue: i % 3 === 0 ? '#f8c3d6' : i % 3 === 1 ? '#fde2ec' : '#e6d8fa',
      })),
    []
  );

  const sparkles = useMemo(
    () =>
      Array.from({ length: 14 }, (_, i) => ({
        id: i,
        top: `${8 + ((i * 17) % 82)}%`,
        left: `${5 + ((i * 23) % 90)}%`,
        size: 3.5 + (i % 2) * 1.8,
        delay: `${(i * 0.7) % 4}s`,
      })),
    []
  );

  useEffect(() => {
    const tick = () => {
      const next = getTimeRemaining(targetMs);
      setTime(next);
      if (next.remainingMs <= 0) {
        onUnlock();
      }
    };
    tick();
    const id = window.setInterval(tick, 1000);
    return () => {
      window.clearInterval(id);
      if (tapResetRef.current) window.clearTimeout(tapResetRef.current);
    };
  }, [targetMs, onUnlock]);

  // Secret shortcut: click/tap Isha's illustration 3 times within 1.5s to bypass timer
  const handleSecretTap = () => {
    tapCountRef.current += 1;
    if (tapResetRef.current) window.clearTimeout(tapResetRef.current);
    if (tapCountRef.current >= 3) {
      tapCountRef.current = 0;
      onUnlock();
      return;
    }
    tapResetRef.current = window.setTimeout(() => {
      tapCountRef.current = 0;
    }, 1500);
  };

  const units =
    time.days > 0
      ? [
          { label: 'Days', value: pad(time.days) },
          { label: 'Hours', value: pad(time.hours) },
          { label: 'Minutes', value: pad(time.minutes) },
          { label: 'Seconds', value: pad(time.seconds) },
        ]
      : [
          { label: 'Hours', value: pad(time.hours) },
          { label: 'Minutes', value: pad(time.minutes) },
          { label: 'Seconds', value: pad(time.seconds) },
        ];

  return (
    <div
      className="fixed inset-0 z-50 flex flex-col items-center justify-center overflow-y-auto px-4 py-8 sm:py-10"
      style={{
        background:
          'radial-gradient(circle at 18% 15%, #fde4ee 0%, transparent 45%), radial-gradient(circle at 84% 20%, #e7defb 0%, transparent 48%), radial-gradient(circle at 50% 92%, #feefe0 0%, transparent 56%), linear-gradient(165deg, #fffaf6 0%, #fcf0f6 48%, #f2ecfc 100%)',
      }}
    >
      {/* Subtle decorative cherry blossom branch */}
      <div className="pointer-events-none hidden md:block fixed top-0 right-0 opacity-75">
        <BlossomBranch className="w-72 h-44" />
      </div>

      {/* Lightweight ambient petals & twinkling dots */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden" aria-hidden="true">
        {sparkles.map((s) => (
          <span
            key={s.id}
            className="absolute rounded-full bg-gold-300/80 anim-twinkle"
            style={{
              top: s.top,
              left: s.left,
              width: s.size,
              height: s.size,
              animationDelay: s.delay,
            }}
          />
        ))}
        {petals.map((p) => (
          <span
            key={p.id}
            className="absolute top-0 rounded-tl-full rounded-br-full will-change-transform"
            style={{
              left: p.left,
              width: p.size,
              height: p.size * 0.72,
              background: p.hue,
              opacity: 0.72,
              animation: `petal-fall ${p.duration} linear infinite`,
              animationDelay: p.delay,
            }}
          />
        ))}
      </div>

      {/* Main Centered Stack: Isha seated right on the top ledge of the countdown box */}
      <div className="relative z-10 flex flex-col items-center w-full max-w-lg">
        {/* Clickable anime illustration seated naturally on the box edge (3 taps = secret bypass!) */}
        <motion.div
          initial={{ opacity: 0, y: 18, scale: 0.94 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          className="relative z-20 -mb-[92px] sm:-mb-[106px] select-none"
        >
          <button
            type="button"
            onClick={handleSecretTap}
            aria-label="Isha smiling in a pink floral dress waiting for her birthday surprise"
            className="block cursor-default bg-transparent border-0 p-0 focus-visible:outline-none active:scale-[0.985] transition-transform"
          >
            <SmartImage
              src="./wait-isha.png"
              alt=""
              eager
              priority="high"
              draggable={false}
              shimmerClassName="opacity-0"
              className="w-[260px] sm:w-[300px] h-auto object-contain drop-shadow-[0_14px_20px_rgba(125,58,92,0.18)]"
            />
          </button>
          {/* Grounded contact shadow right on the box top rim beneath her skirt & palm */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 -translate-x-1/2 bottom-[88px] sm:bottom-[102px] w-44 h-3.5 rounded-full blur-md opacity-25"
            style={{ background: 'radial-gradient(ellipse, #6e3554 0%, transparent 72%)' }}
          />
        </motion.div>

        {/* Theme-matched Countdown Box */}
        <motion.section
          initial={{ opacity: 0, y: 20, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
          aria-label="Birthday countdown lock"
          className="relative z-10 w-full rounded-[34px] px-6 sm:px-9 pt-[108px] sm:pt-[122px] pb-8 text-center border border-blush-200/80 shadow-[0_26px_64px_-24px_rgba(120,56,92,0.28),0_6px_20px_-8px_rgba(140,104,194,0.18)]"
          style={{
            background:
              'linear-gradient(155deg, rgba(255, 252, 248, 0.95) 0%, rgba(253, 236, 243, 0.93) 52%, rgba(241, 233, 253, 0.93) 100%)',
            backdropFilter: 'blur(10px)',
            WebkitBackdropFilter: 'blur(10px)',
          }}
        >
          {/* Lock badge */}
          <div className="inline-flex items-center gap-1.5 rounded-full bg-white/85 border border-blush-200/80 px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-blush-600 shadow-sm mb-3">
            <Lock className="w-3 h-3" />
            <span>Unlocks Dec 25 · 12:00 AM</span>
          </div>

          <h1 className="font-serif-display italic text-4xl sm:text-5xl font-semibold text-plum-900 leading-tight">
            Wait karoo Ishu...{' '}
            <span className="text-blush-500 not-italic">♡</span>
          </h1>

          <p className="mt-2.5 text-sm sm:text-base text-plum-700/85 max-w-sm mx-auto leading-relaxed">
            No peeking yet! Your little birthday universe unlocks automatically right at midnight.
          </p>

          {/* Countdown Tiles */}
          <div
            className={`mt-6 grid gap-3 sm:gap-4 ${
              units.length === 4 ? 'grid-cols-4' : 'grid-cols-3'
            }`}
            aria-live="off"
          >
            {units.map((u) => (
              <div
                key={u.label}
                className="rounded-2xl bg-white/82 border border-blush-200/75 px-2 py-3.5 sm:py-4 shadow-[0_8px_22px_-14px_rgba(120,56,92,0.3)] flex flex-col items-center justify-center"
              >
                <span className="font-serif-display text-3xl sm:text-4xl font-bold tabular-nums text-plum-900 leading-none">
                  {u.value}
                </span>
                <span className="mt-1.5 text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.16em] text-blush-500">
                  {u.label}
                </span>
              </div>
            ))}
          </div>

          {/* Gentle playful footer note */}
          <div className="mt-6 flex items-center justify-center gap-2 text-xs text-plum-700/75">
            <TulipMark className="w-4 h-4 shrink-0" />
            <span className="font-hand text-xl text-blush-600">
              Thoda sabr, bahut saara magic aane wala hai
            </span>
            <Sparkles className="w-3.5 h-3.5 text-gold-400 shrink-0" />
          </div>
        </motion.section>
      </div>
    </div>
  );
};
