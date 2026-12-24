import React, { useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import { CrescentMoonIcon, SoftCloudIcon, TulipMark, WaxSeal } from './Illustrations';

interface OpeningSequenceProps {
  onEnter: () => void;
  onSecretStarClick: (id: string) => void;
  foundEggs: string[];
}

export const OpeningSequence: React.FC<OpeningSequenceProps> = ({
  onEnter,
  onSecretStarClick,
  foundEggs,
}) => {
  const [stage, setStage] = useState<'sealed' | 'opening' | 'revealed'>('sealed');
  const [exiting, setExiting] = useState(false);

  const rootRef = useRef<HTMLDivElement>(null);
  const flapRef = useRef<HTMLDivElement>(null);
  const sealRef = useRef<HTMLButtonElement>(null);
  const letterRef = useRef<HTMLDivElement>(null);

  const stars = useMemo(
    () =>
      Array.from({ length: 36 }, (_, i) => ({
        id: i,
        top: `${(i * 21.3 + (i % 7) * 5.2) % 94}%`,
        left: `${(i * 17.7 + (i % 5) * 4.8) % 97}%`,
        size: 2 + (i % 3) * 1.1,
        delay: `${(i * 0.55) % 4.5}s`,
        duration: `${2.8 + (i % 3) * 0.9}s`,
      })),
    []
  );

  const petals = useMemo(
    () =>
      Array.from({ length: 9 }, (_, i) => ({
        id: i,
        left: `${(i * 10.8) % 96}%`,
        delay: `${(i * 1.35) % 10}s`,
        duration: `${11 + (i % 4) * 2.5}s`,
        size: 8.5 + (i % 3) * 2.5,
      })),
    []
  );

  const handleOpenEnvelope = () => {
    if (stage !== 'sealed') return;
    setStage('opening');

    const tl = gsap.timeline({
      onComplete: () => setStage('revealed'),
    });

    tl.to(sealRef.current, {
      scale: 0.35,
      opacity: 0,
      rotation: -24,
      duration: 0.38,
      ease: 'power2.in',
    })
      .to(
        flapRef.current,
        {
          rotateX: 175,
          duration: 0.72,
          ease: 'power3.inOut',
        },
        '-=0.1'
      )
      .set(flapRef.current, { zIndex: 10 })
      .set(letterRef.current, { zIndex: 45 })
      .to(
        letterRef.current,
        {
          y: -96,
          scale: 1.03,
          duration: 0.85,
          ease: 'back.out(1.2)',
        },
        '-=0.22'
      );
  };

  const handleEnterUniverse = () => {
    setExiting(true);
    if (rootRef.current) {
      gsap.to(rootRef.current, {
        opacity: 0,
        scale: 1.04,
        duration: 0.72,
        ease: 'power2.inOut',
        onComplete: onEnter,
      });
    } else {
      onEnter();
    }
  };

  return (
    <div
      ref={rootRef}
      className="fixed inset-0 z-50 flex flex-col items-center justify-center overflow-hidden px-6"
      style={{
        background:
          'radial-gradient(ellipse at 50% 24%, #3c295c 0%, #24173a 48%, #150e24 100%)',
      }}
    >
      {/* Twinkling starfield */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        {stars.map((s) => (
          <span
            key={s.id}
            className="absolute rounded-full bg-gold-200 anim-twinkle"
            style={{
              top: s.top,
              left: s.left,
              width: s.size,
              height: s.size,
              animationDelay: s.delay,
              animationDuration: s.duration,
            }}
          />
        ))}
      </div>

      {/* Falling sakura petals against night sky */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden" aria-hidden="true">
        {petals.map((p) => (
          <span
            key={p.id}
            className="absolute top-0 rounded-tl-full rounded-br-full"
            style={{
              left: p.left,
              width: p.size,
              height: p.size * 0.72,
              background: 'rgba(247, 198, 218, 0.75)',
              animation: `petal-fall ${p.duration} linear infinite`,
              animationDelay: p.delay,
            }}
          />
        ))}
      </div>

      {/* Soft luminous clouds */}
      <div className="pointer-events-none absolute -bottom-10 left-0 right-0 flex justify-between opacity-15 text-lavender-200" aria-hidden="true">
        <SoftCloudIcon className="w-80 h-44 -ml-14" />
        <SoftCloudIcon className="w-96 h-48 -mr-20" />
      </div>

      {/* Crescent moon in upper right */}
      <div className="pointer-events-none absolute top-9 right-10 hidden sm:block anim-float opacity-90">
        <CrescentMoonIcon className="w-20 h-20 drop-shadow-[0_0_24px_rgba(245,213,138,0.45)]" />
      </div>

      {/* Hidden secret star on opening screen */}
      <button
        type="button"
        onClick={() => onSecretStarClick('egg-star-intro')}
        aria-label="A secret wishing star in the night sky"
        title="Make a secret wish"
        className="absolute top-14 left-12 w-9 h-9 flex items-center justify-center rounded-full cursor-pointer transition-transform hover:scale-125"
      >
        <svg viewBox="0 0 32 32" className="w-6 h-6 anim-twinkle" aria-hidden="true">
          <path
            d="M16 2l3.4 10.6L30 16l-10.6 3.4L16 30l-3.4-10.6L2 16l10.6-3.4L16 2z"
            fill={foundEggs.includes('egg-star-intro') ? '#f8cf76' : '#f7bfd6'}
          />
        </svg>
      </button>

      {/* Main Intro Content */}
      <div className="relative z-10 flex flex-col items-center text-center max-w-xl w-full">
        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: 'easeOut' }}
          className="text-xs sm:text-sm uppercase tracking-[0.28em] text-blush-200/85 mb-3"
        >
          December 25 · A Birthday Keepsake
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.15, delay: 0.15, ease: 'easeOut' }}
          className="font-serif-display text-4xl sm:text-6xl font-medium italic tracking-tight text-cream drop-shadow-[0_4px_24px_rgba(247,202,219,0.28)]"
        >
          A little something for you, {siteConfig.recipientName}...
        </motion.h1>

        {/* Interactive 3D Envelope */}
        <motion.div
          initial={{ opacity: 0, scale: 0.92, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.95, delay: 0.45, ease: 'easeOut' }}
          className={`relative mt-32 sm:mt-36 w-[310px] sm:w-[390px] h-[215px] sm:h-[250px] perspective-1000 transition-transform duration-500 ${
            stage === 'sealed' ? 'hover:scale-[1.03]' : ''
          }`}
        >
          {/* Envelope outer shadow glow */}
          <div
            className="absolute -inset-6 rounded-[40px] blur-3xl opacity-45 pointer-events-none"
            style={{
              background:
                'radial-gradient(circle, rgba(242,175,204,0.55) 0%, rgba(169,140,224,0.25) 55%, transparent 75%)',
            }}
          />

          {/* Envelope back interior */}
          <div
            className="absolute inset-0 rounded-2xl border border-blush-200/70"
            style={{
              background: 'linear-gradient(180deg, #e7d2dd 0%, #f5e6ed 100%)',
              boxShadow: '0 24px 60px -16px rgba(10, 5, 22, 0.72)',
            }}
          />

          {/* Sliding Birthday Greeting Card */}
          <div
            ref={letterRef}
            className="absolute left-4 right-4 top-4 bottom-4 rounded-xl bg-ivory border border-blush-200/80 shadow-2xl px-6 py-5 flex flex-col items-center justify-center text-center z-20"
            style={{
              background: 'linear-gradient(180deg, #fffdf9 0%, #fdf2f6 100%)',
            }}
          >
            <TulipMark className="w-9 h-9 mb-1.5" />
            <p className="font-hand text-2xl sm:text-3xl text-blush-500 leading-tight">
              Happy Birthday, {siteConfig.recipientName}!
            </p>
            <p className="mt-2 text-xs sm:text-sm text-plum-700/85 leading-relaxed max-w-[270px]">
              {stage === 'revealed'
                ? 'A little universe of memories, games, letters, and 365 reasons to smile — waiting just for you.'
                : 'Something warm is tucked inside...'}
            </p>
            {stage === 'revealed' && (
              <motion.button
                type="button"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.15 }}
                onClick={handleEnterUniverse}
                disabled={exiting}
                className="mt-4 inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium text-white shadow-lg transition-all hover:scale-105 cursor-pointer"
                style={{
                  background: 'linear-gradient(135deg, #cf628d 0%, #9b70cf 100%)',
                }}
              >
                <Sparkles className="w-4 h-4" />
                Enter your universe
              </motion.button>
            )}
          </div>

          {/* Envelope Front Left/Right/Bottom Flaps */}
          <svg
            viewBox="0 0 390 250"
            className="absolute inset-0 w-full h-full z-30 pointer-events-none rounded-2xl overflow-hidden"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <polygon points="0,0 195,140 0,250" fill="#f7e7ed" />
            <polygon points="390,0 195,140 390,250" fill="#f2dde6" />
            <polygon points="0,250 195,118 390,250" fill="#fcf1f5" stroke="#e9cad6" strokeWidth="1" />
          </svg>

          {/* Animated Top Flap */}
          <div
            ref={flapRef}
            className="absolute inset-x-0 top-0 h-[58%] z-40 origin-top pointer-events-none"
            style={{ transformStyle: 'preserve-3d' }}
          >
            <svg viewBox="0 0 390 145" className="w-full h-full drop-shadow-md" preserveAspectRatio="none" aria-hidden="true">
              <polygon points="0,0 390,0 195,142" fill="#f9e9ef" stroke="#e4bccd" strokeWidth="1.2" />
            </svg>
          </div>

          {/* Clickable Wax Seal */}
          <button
            ref={sealRef}
            type="button"
            onClick={handleOpenEnvelope}
            aria-label="Open sealed birthday envelope"
            className="absolute left-1/2 top-[49%] -translate-x-1/2 -translate-y-1/2 z-50 rounded-full cursor-pointer transition-transform hover:scale-110 active:scale-95 focus-visible:scale-110"
          >
            <WaxSeal color="#cf5c88" label="I" className="w-16 h-16 sm:w-20 sm:h-20" />
          </button>
        </motion.div>

        {/* Gentle helper text & quick skip */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.9 }}
          className="mt-9 flex flex-col items-center gap-3"
        >
          {stage === 'sealed' ? (
            <button
              type="button"
              onClick={handleOpenEnvelope}
              className="text-sm text-blush-200/90 hover:text-white transition-colors underline decoration-blush-200/40 underline-offset-4 cursor-pointer"
            >
              Tap the wax seal to open your letter ♡
            </button>
          ) : (
            <p className="text-xs tracking-wide text-lavender-200/80">
              {siteConfig.tagline}
            </p>
          )}
        </motion.div>
      </div>
    </div>
  );
};
