import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Heart, Sparkles } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import { REASONS_365 } from '../data/reasons365';
import { LETTERS } from '../data/letters';
import { getDaysUntilNextBirthday } from '../utils/dateUtils';
import { SmartImage } from './SmartImage';
import {
  BlossomBranch,
  CakeSmallIcon,
  ControllerIcon,
  EnvelopeStampIcon,
  JarReasonsIcon,
  MemoryCameraIcon,
  TulipMark,
} from './Illustrations';
import type { ViewKey } from './NavigationBar';

interface DashboardProps {
  onNavigate: (view: ViewKey) => void;
  unlockedDay: number;
  openedLettersCount: number;
  skyHopBest: number;
  foundEggsCount: number;
  onSecretStarClick: (id: string) => void;
  foundEggs: string[];
}

const cardVariants = {
  hidden: { opacity: 0, y: 18 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: 0.08 * i, duration: 0.55, ease: [0.22, 1, 0.36, 1] },
  }),
};

export const Dashboard: React.FC<DashboardProps> = ({
  onNavigate,
  unlockedDay,
  openedLettersCount,
  skyHopBest,
  foundEggsCount,
  onSecretStarClick,
  foundEggs,
}) => {
  const daysUntilBday = getDaysUntilNextBirthday(siteConfig.birthdayMonth, siteConfig.birthdayDay);
  const todaysReason = REASONS_365[Math.max(0, Math.min(364, unlockedDay - 1))];

  return (
    <div className="relative max-w-6xl mx-auto px-4 sm:px-6 pt-8 sm:pt-12 pb-20">
      {/* Decorative Blossom Branch in top right */}
      <div className="pointer-events-none hidden lg:block absolute -top-2 right-0 opacity-85">
        <BlossomBranch className="w-80 h-48" />
      </div>

      {/* Hero Editorial Welcome */}
      <motion.section
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.65, ease: 'easeOut' }}
        className="relative max-w-3xl mb-12"
      >
        <div className="inline-flex items-center gap-2 rounded-full bg-white/75 border border-blush-200/75 px-3.5 py-1.5 text-xs font-medium text-blush-600 shadow-sm mb-5">
          <Sparkles className="w-3.5 h-3.5" />
          <span>
            {daysUntilBday === 0
              ? 'Happy Birthday, Isha! Today is all yours ♡'
              : `${daysUntilBday} day${daysUntilBday === 1 ? '' : 's'} until your next birthday`}
          </span>
        </div>

        <h1 className="font-serif-display text-5xl sm:text-6xl lg:text-7xl font-medium tracking-tight text-plum-900 leading-[1.04]">
          Welcome to your little universe,{' '}
          <span className="italic text-blush-500">{siteConfig.recipientName}</span>
        </h1>

        <p className="mt-5 text-base sm:text-lg text-plum-700/85 leading-relaxed max-w-2xl">
          {siteConfig.openingNote}
        </p>

        {/* Quiet progress whispers */}
        <div className="mt-6 flex flex-wrap items-center gap-2.5 text-xs font-medium text-plum-700/80">
          <span className="rounded-full bg-white/65 border border-blush-200/60 px-3 py-1.5">
            Reason #{unlockedDay} of 365 unlocked
          </span>
          <span className="rounded-full bg-white/65 border border-lavender-200/70 px-3 py-1.5">
            {openedLettersCount}/{LETTERS.length} {LETTERS.length === 1 ? 'letter' : 'letters'} read
          </span>
          <span className="rounded-full bg-white/65 border border-gold-300/60 px-3 py-1.5">
            Sky Hop best: {skyHopBest}
          </span>
          <span className="rounded-full bg-white/65 border border-blush-200/60 px-3 py-1.5 inline-flex items-center gap-1">
            <Heart className="w-3 h-3 text-blush-500 fill-blush-400" />
            {foundEggsCount}/4 secret surprises
          </span>
        </div>
      </motion.section>

      {/* Featured Editorial Bento Hub */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
        {/* HERO FEATURE: 365 Little Reasons to Smile */}
        <motion.button
          type="button"
          custom={0}
          variants={cardVariants}
          initial="hidden"
          animate="visible"
          onClick={() => onNavigate('reasons')}
          className="md:col-span-7 text-left group relative overflow-hidden rounded-[32px] p-7 sm:p-8 paper-card cursor-pointer transition-transform duration-300 hover:-translate-y-1"
          style={{
            background:
              'linear-gradient(145deg, rgba(255, 250, 246, 0.96) 0%, rgba(252, 232, 240, 0.92) 55%, rgba(238, 229, 252, 0.92) 100%)',
          }}
        >
          <div className="flex items-start justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-2xl bg-white/85 border border-blush-200/70 flex items-center justify-center shadow-sm">
                <JarReasonsIcon className="w-8 h-8" />
              </div>
              <div>
                <p className="text-[11px] uppercase tracking-[0.2em] font-semibold text-blush-600">
                  Daily Keepsake
                </p>
                <h2 className="font-serif-display text-2xl sm:text-3xl font-semibold text-plum-900">
                  365 Little Reasons to Smile
                </h2>
              </div>
            </div>
            <span className="font-hand text-xl text-blush-500 shrink-0">Day {unlockedDay}</span>
          </div>

          <div className="mt-6 rounded-2xl bg-white/72 border border-blush-200/60 p-5 relative">
            <p className="font-serif-display italic text-xl sm:text-2xl text-plum-900 leading-snug">
              “{todaysReason.text}”
            </p>
            <p className="mt-2.5 text-xs text-plum-700/70">
              One brand-new note opens every local morning · Revisit your favorites anytime
            </p>
          </div>

          <div className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-blush-600 group-hover:gap-3 transition-all">
            Open your smile jar <ArrowRight className="w-4 h-4" />
          </div>
        </motion.button>

        {/* Birthday Celebration Cake */}
        <motion.button
          type="button"
          custom={1}
          variants={cardVariants}
          initial="hidden"
          animate="visible"
          onClick={() => onNavigate('cake')}
          className="md:col-span-5 text-left group relative overflow-hidden rounded-[32px] p-7 sm:p-8 paper-card cursor-pointer transition-transform duration-300 hover:-translate-y-1 flex flex-col justify-between"
          style={{
            background:
              'linear-gradient(150deg, #fffaf2 0%, #f9e6ee 52%, #eadffa 100%)',
          }}
        >
          <div>
            <div className="w-14 h-14 rounded-2xl bg-white/85 border border-gold-200/80 flex items-center justify-center shadow-sm mb-5 transition-transform group-hover:scale-105">
              <CakeSmallIcon className="w-10 h-10" />
            </div>
            <p className="text-[11px] uppercase tracking-[0.2em] font-semibold text-gold-500">
              Birthday Celebration
            </p>
            <h2 className="font-serif-display text-3xl font-semibold text-plum-900 mt-1">
              Make a Wish
            </h2>
            <p className="mt-2.5 text-sm text-plum-700/80 leading-relaxed">
              Spin your interactive 3D birthday cake, click the glowing candles to blow them out, and watch the celebration unfold.
            </p>
          </div>

          <div className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-plum-900 group-hover:text-blush-600 group-hover:gap-3 transition-all">
            Light the candles <ArrowRight className="w-4 h-4" />
          </div>
        </motion.button>

        {/* Memory Garden */}
        <motion.button
          type="button"
          custom={2}
          variants={cardVariants}
          initial="hidden"
          animate="visible"
          onClick={() => onNavigate('memories')}
          className="md:col-span-6 text-left group relative overflow-hidden rounded-[32px] p-7 paper-card cursor-pointer transition-transform duration-300 hover:-translate-y-1"
        >
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 rounded-2xl bg-lavender-50 border border-lavender-200/70 flex items-center justify-center">
              <MemoryCameraIcon className="w-8 h-8" />
            </div>
            <div>
              <p className="text-[11px] uppercase tracking-[0.2em] font-semibold text-lavender-500">
                Scrapbook
              </p>
              <h2 className="font-serif-display text-2xl sm:text-3xl font-semibold text-plum-900">
                Explore Memories
              </h2>
            </div>
          </div>

          {/* Mini Polaroid stack preview using real photos */}
          <div className="relative h-32 my-3 flex items-center justify-center overflow-hidden rounded-2xl bg-blush-50/45">
            <SmartImage
              src="./memories/02.jpeg"
              alt="Misty mountain lake memory preview"
              wrapperClassName="w-20 h-24 rounded-md bg-white p-1 pb-3 shadow-md -rotate-12 -translate-x-8 transition-transform duration-300 group-hover:-rotate-[16deg] group-hover:-translate-x-10"
              className="w-full h-full object-cover rounded-[2px]"
            />
            <SmartImage
              src="./memories/08.jpeg"
              alt="Evening rain street memory preview"
              wrapperClassName="w-20 h-24 rounded-md bg-white p-1 pb-3 shadow-lg rotate-2 z-10 transition-transform duration-300 group-hover:scale-105"
              className="w-full h-full object-cover rounded-[2px]"
            />
            <SmartImage
              src="./memories/10.jpeg"
              alt="Red ribbon hilltop memory preview"
              wrapperClassName="w-20 h-24 rounded-md bg-white p-1 pb-3 shadow-md rotate-12 translate-x-8 transition-transform duration-300 group-hover:rotate-[16deg] group-hover:translate-x-10"
              className="w-full h-full object-cover rounded-[2px]"
            />
          </div>

          <p className="text-sm text-plum-700/80">
            9 draggable Polaroids, handwritten notes, and a timeline of favorite moments.
          </p>
          <div className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-lavender-500 group-hover:gap-3 transition-all">
            Enter Memory Garden <ArrowRight className="w-4 h-4" />
          </div>
        </motion.button>

        {/* Sky Hop Custom Game Card */}
        <motion.button
          type="button"
          custom={3}
          variants={cardVariants}
          initial="hidden"
          animate="visible"
          onClick={() => onNavigate('games')}
          className="md:col-span-6 text-left group relative overflow-hidden rounded-[32px] p-7 paper-card cursor-pointer transition-transform duration-300 hover:-translate-y-1 flex flex-col justify-between"
          style={{
            background: 'linear-gradient(150deg, #f3f0fd 0%, #fdeaf1 58%, #fff8ec 100%)',
          }}
        >
          <div className="flex items-start justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-2xl bg-white/85 border border-lavender-200/70 flex items-center justify-center">
                <ControllerIcon className="w-8 h-8" />
              </div>
              <div>
                <p className="text-[11px] uppercase tracking-[0.2em] font-semibold text-lavender-500">
                  Playtime
                </p>
                <h2 className="font-serif-display text-2xl sm:text-3xl font-semibold text-plum-900">
                  Sky Hop
                </h2>
              </div>
            </div>
            <span className="rounded-full bg-white/85 border border-gold-300/70 px-3 py-1 text-xs font-semibold text-gold-500 shrink-0">
              Best: {skyHopBest}
            </span>
          </div>

          <div className="relative h-32 my-3 flex items-center justify-center gap-3 rounded-2xl bg-white/55 border border-lavender-200/50 px-4">
            <SmartImage
              src="./game-art/g1.png"
              alt="Sky Hop idle pose"
              wrapperClassName="h-24 w-20 flex items-center justify-center transition-transform duration-300 group-hover:-rotate-6"
              className="h-full w-full object-contain"
              shimmerClassName="rounded-xl"
            />
            <SmartImage
              src="./game-art/g2.png"
              alt="Sky Hop flying pose"
              wrapperClassName="h-24 w-24 flex items-center justify-center transition-transform duration-300 group-hover:-translate-y-2 group-hover:scale-105"
              className="h-full w-full object-contain"
              shimmerClassName="rounded-xl"
            />
            <SmartImage
              src="./game-art/g3.png"
              alt="Sky Hop crash pose"
              wrapperClassName="h-20 w-20 flex items-center justify-center transition-transform duration-300 group-hover:rotate-6"
              className="h-full w-full object-contain"
              shimmerClassName="rounded-xl"
            />
          </div>

          <p className="text-sm text-plum-700/80">
            Tap or press Space to guide Isha soaring across the dreamy twilight sky!
          </p>
          <div className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-blush-600 group-hover:gap-3 transition-all">
            Play Sky Hop <ArrowRight className="w-4 h-4" />
          </div>
        </motion.button>

        {/* Letters for You */}
        <motion.button
          type="button"
          custom={4}
          variants={cardVariants}
          initial="hidden"
          animate="visible"
          onClick={() => onNavigate('letters')}
          className="md:col-span-7 text-left group relative overflow-hidden rounded-[32px] p-7 sm:p-8 paper-card cursor-pointer transition-transform duration-300 hover:-translate-y-1 flex flex-col justify-between gap-4"
        >
          <div className="flex items-start gap-4">
            <div className="w-14 h-14 rounded-2xl bg-blush-50 border border-blush-200/70 flex items-center justify-center shrink-0 transition-transform group-hover:-rotate-6">
              <EnvelopeStampIcon className="w-9 h-9" />
            </div>
            <div>
              <p className="text-[11px] uppercase tracking-[0.2em] font-semibold text-blush-600">
                Handwritten Note
              </p>
              <h2 className="font-serif-display text-2xl sm:text-3xl font-semibold text-plum-900">
                Letters for You
              </h2>
              <p className="text-sm text-plum-700/80 mt-1">
                A personal wax-sealed letter written straight from the heart — tap to unfold it.
              </p>
            </div>
          </div>

          <div className="inline-flex items-center gap-2 self-start rounded-full bg-blush-100/90 border border-blush-200/75 px-5 py-2.5 text-sm font-semibold text-blush-600 shrink-0 group-hover:bg-blush-500 group-hover:text-white transition-colors">
            Read letter <ArrowRight className="w-4 h-4" />
          </div>
        </motion.button>

        {/* Separate Dark Environment: ASCII Portrait */}
        <motion.button
          type="button"
          custom={5}
          variants={cardVariants}
          initial="hidden"
          animate="visible"
          onClick={() => onNavigate('ascii')}
          className="md:col-span-5 text-left group relative overflow-hidden rounded-[32px] p-7 sm:p-8 cursor-pointer transition-transform duration-300 hover:-translate-y-1 flex flex-col justify-between border border-white/15 shadow-[0_22px_50px_-20px_rgba(11,15,20,0.62)]"
          style={{
            background:
              'radial-gradient(circle at 80% 20%, rgba(255, 179, 107, 0.22) 0%, transparent 50%), linear-gradient(155deg, #0b0f14 0%, #151b24 100%)',
          }}
        >
          <div>
            <p className="text-[11px] uppercase tracking-[0.22em] font-semibold text-[#ffb36b]">
              Midnight Room · Separate View
            </p>
            <h2 className="font-serif-display italic text-3xl font-medium text-[#fdf8f2] mt-1">
              ASCII Portrait
            </h2>
            <p className="mt-2.5 text-sm text-[#f5efe6]/75 leading-relaxed">
              Step into a quiet black-screen gallery where characters shimmer and your cursor reveals the portrait beneath.
            </p>
          </div>
          <div className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-[#fff1a8] group-hover:gap-3 transition-all">
            Enter dark room <ArrowRight className="w-4 h-4" />
          </div>
        </motion.button>
      </div>

      {/* Tiny hidden wishing star on dashboard */}
      <div className="mt-10 flex items-center justify-center gap-2 text-xs text-plum-700/60">
        <button
          type="button"
          onClick={() => onSecretStarClick('egg-star-dashboard')}
          aria-label="Tiny decorative tulip star"
          title="Hmm... does this tulip hide a secret?"
          className="hover:scale-125 transition-transform cursor-pointer"
        >
          <TulipMark className={`w-5 h-5 ${foundEggs.includes('egg-star-dashboard') ? 'opacity-100' : 'opacity-65'}`} />
        </button>
        <span className="font-hand text-base text-plum-700/75">
          {siteConfig.tagline}
        </span>
      </div>
    </div>
  );
};
