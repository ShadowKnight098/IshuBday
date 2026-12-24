import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Check, Sparkles } from 'lucide-react';
import { LETTERS, type LetterItem } from '../data/letters';
import { TulipMark, WaxSeal } from './Illustrations';
import { UniverseDialog } from './UniverseDialog';

interface LettersSectionProps {
  openedLetters: string[];
  onOpenLetter: (id: string) => void;
}

export const LettersSection: React.FC<LettersSectionProps> = ({
  openedLetters,
  onOpenLetter,
}) => {
  const [animatingId, setAnimatingId] = useState<string | null>(null);
  const [activeLetter, setActiveLetter] = useState<LetterItem | null>(null);

  const handleSelectEnvelope = (letter: LetterItem) => {
    setAnimatingId(letter.id);
    window.setTimeout(() => {
      onOpenLetter(letter.id);
      setActiveLetter(letter);
      setAnimatingId(null);
    }, 520);
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-8 pb-20">
      <div className="max-w-2xl mb-10">
        <p className="text-xs uppercase tracking-[0.22em] font-semibold text-blush-600">
          Keepsake Correspondence
        </p>
        <h1 className="font-serif-display text-4xl sm:text-5xl font-medium text-plum-900 mt-1">
          Letters for You
        </h1>
        <p className="mt-2 text-sm sm:text-base text-plum-700/80">
          Six envelopes tucked away for every season of the heart. Present ek hai usse se kush ho ja yr .  Tap any wax seal to unfold the letter inside
        </p>
        <p className="mt-2 text-xs font-medium text-plum-700/65">
          {openedLetters.length} of {LETTERS.length} envelopes opened · Saved just for you ♡
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
        {LETTERS.map((letter, idx) => {
          const isOpenAnim = animatingId === letter.id;
          const isRead = openedLetters.includes(letter.id);

          return (
            <motion.button
              key={letter.id}
              type="button"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.06, duration: 0.45 }}
              whileHover={{ y: -6, transition: { duration: 0.24 } }}
              onClick={() => handleSelectEnvelope(letter)}
              className="group text-left cursor-pointer focus-visible:rounded-3xl"
              aria-label={`${letter.label}: ${letter.title}`}
            >
              {/* Tactile Illustrated Envelope */}
              <div
                className="relative h-52 rounded-2xl border border-blush-200/75 shadow-[0_18px_38px_-20px_rgba(72,38,78,0.34)] overflow-hidden perspective-1000"
                style={{ background: letter.envelopeTint }}
              >
                {/* Ribbon stripe */}
                <div
                  aria-hidden="true"
                  className="absolute inset-x-0 top-1/2 -translate-y-1/2 h-3.5 opacity-45"
                  style={{ background: letter.ribbonColor }}
                />

                {/* Top flap with 3D open animation */}
                <motion.div
                  animate={{ rotateX: isOpenAnim ? 165 : 0 }}
                  transition={{ duration: 0.48, ease: [0.4, 0, 0.2, 1] }}
                  className="absolute inset-x-0 top-0 h-[58%] origin-top z-20"
                  style={{ transformStyle: 'preserve-3d' }}
                >
                  <svg viewBox="0 0 360 120" className="w-full h-full drop-shadow-sm" preserveAspectRatio="none" aria-hidden="true">
                    <polygon
                      points="0,0 360,0 180,116"
                      fill="rgba(255,252,248,0.88)"
                      stroke="rgba(212,175,195,0.55)"
                      strokeWidth="1.5"
                    />
                  </svg>
                </motion.div>

                {/* Bottom crease lines */}
                <svg
                  viewBox="0 0 360 210"
                  className="absolute inset-0 w-full h-full z-10 pointer-events-none"
                  preserveAspectRatio="none"
                  aria-hidden="true"
                >
                  <polygon points="0,210 180,98 360,210" fill="rgba(255,252,249,0.55)" stroke="rgba(212,175,195,0.45)" strokeWidth="1" />
                </svg>

                {/* Read badge */}
                {isRead && (
                  <span className="absolute top-3 right-3 z-30 inline-flex items-center gap-1 rounded-full bg-white/90 border border-gold-300/70 px-2.5 py-0.5 text-[10px] font-semibold text-gold-500 shadow-sm">
                    <Check className="w-3 h-3" /> Read
                  </span>
                )}

                {/* Wax seal button visual */}
                <motion.div
                  animate={{
                    scale: isOpenAnim ? 0.5 : 1,
                    opacity: isOpenAnim ? 0 : 1,
                  }}
                  transition={{ duration: 0.25 }}
                  className="absolute left-1/2 top-[52%] -translate-x-1/2 -translate-y-1/2 z-30 transition-transform duration-300 group-hover:scale-110"
                >
                  <WaxSeal color={letter.sealColor} label="♡" className="w-14 h-14" />
                </motion.div>

                {/* Bottom label stamped on envelope */}
                <div className="absolute inset-x-4 bottom-3.5 z-30 text-center">
                  <span className="font-hand text-xl text-plum-900">
                    {letter.label}
                  </span>
                </div>
              </div>

              <div className="px-1.5 mt-3">
                <h2 className="font-serif-display text-2xl font-semibold text-plum-900 group-hover:text-blush-600 transition-colors">
                  {letter.title}
                </h2>
                <p className="text-xs text-plum-700/75 mt-0.5">{letter.subtitle}</p>
              </div>
            </motion.button>
          );
        })}
      </div>

      {/* Letter Stationery Modal */}
      <UniverseDialog
        open={Boolean(activeLetter)}
        onClose={() => setActiveLetter(null)}
        titleId="letter-dialog-title"
        maxWidthClass="max-w-2xl"
      >
        {activeLetter && (
          <article className="paper-lined p-7 sm:p-10 text-plum-900 relative">
            <div className="flex items-center justify-between gap-3 mb-6">
              <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-blush-600">
                <Sparkles className="w-3.5 h-3.5" />
                <span>{activeLetter.dateTag}</span>
              </div>
              <TulipMark className="w-7 h-7" />
            </div>

            <h1
              id="letter-dialog-title"
              className="font-serif-display text-3xl sm:text-4xl font-semibold text-plum-900"
            >
              {activeLetter.title}
            </h1>
            <p className="font-hand text-2xl text-blush-600 mt-4">
              {activeLetter.salutation}
            </p>

            <div className="mt-4 space-y-4 text-sm sm:text-base text-plum-800 leading-[1.85]">
              {activeLetter.paragraphs.map((para, i) => (
                <p key={i}>{para}</p>
              ))}
            </div>

            <div className="mt-7 pt-5 border-t border-blush-200/50">
              <p className="font-hand text-2xl text-plum-900">{activeLetter.signoff}</p>
              <p className="font-serif-display italic text-lg text-blush-600 mt-0.5">
                Your Best Friend ♡
              </p>
              <p className="mt-3 text-xs italic text-plum-700/80 bg-white/70 border border-blush-100 rounded-xl px-3.5 py-2.5">
                {activeLetter.postscript}
              </p>
            </div>
          </article>
        )}
      </UniverseDialog>
    </div>
  );
};
