import React, { useEffect, useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Clock, Heart, Lock, Sparkles, Search, Gift } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import {
  REASONS_365,
  REASON_CATEGORY_META,
  type ReasonCategory,
  type ReasonItem,
} from '../data/reasons365';
import {
  addDaysToPlainDate,
  formatPlainDate,
  formatShortPlainDate,
  getCountdownToMidnight,
  parsePlainDate,
} from '../utils/dateUtils';
import { JarReasonsIcon } from './Illustrations';

interface ReasonsSectionProps {
  unlockedDay: number;
  favorites: number[];
  onToggleFavorite: (day: number) => void;
  bonusPreviewDays: number;
  onAddPreviewDay: () => void;
  onResetPreviewDays: () => void;
  onCelebrateRead: () => void;
}

const pad = (n: number) => String(n).padStart(2, '0');

const CountdownLabel: React.FC<{ unlockedDay: number }> = React.memo(({ unlockedDay }) => {
  const [countdown, setCountdown] = useState(getCountdownToMidnight);

  useEffect(() => {
    if (unlockedDay >= 365) return;
    const id = window.setInterval(() => setCountdown(getCountdownToMidnight()), 1000);
    return () => window.clearInterval(id);
  }, [unlockedDay]);

  return (
    <>
      {unlockedDay < 365
        ? `Next note in ${pad(countdown.hours)}:${pad(countdown.minutes)}:${pad(countdown.seconds)}`
        : 'Whole year unlocked! ♡'}
    </>
  );
});

export const ReasonsSection: React.FC<ReasonsSectionProps> = ({
  unlockedDay,
  favorites,
  onToggleFavorite,
  bonusPreviewDays,
  onAddPreviewDay,
  onResetPreviewDays,
  onCelebrateRead,
}) => {
  const [selectedDay, setSelectedDay] = useState<number>(unlockedDay);
  const [jarOpen, setJarOpen] = useState(true);
  const [filter, setFilter] = useState<'all' | 'favorites' | ReasonCategory>('all');
  const [query, setQuery] = useState('');

  useEffect(() => {
    setSelectedDay(unlockedDay);
  }, [unlockedDay]);

  const startDate = useMemo(() => parsePlainDate(siteConfig.reasonsStartDate), []);
  const activeReason: ReasonItem = REASONS_365[Math.max(0, Math.min(364, selectedDay - 1))];
  const activeMeta = REASON_CATEGORY_META[activeReason.category];
  const activeDate = addDaysToPlainDate(startDate, activeReason.day - 1);
  const isFav = favorites.includes(activeReason.day);

  const unlockedReasons = useMemo(
    () => REASONS_365.slice(0, unlockedDay),
    [unlockedDay]
  );

  const filteredReasons = useMemo(() => {
    const q = query.trim().toLowerCase();
    return unlockedReasons.filter((r) => {
      if (filter === 'favorites' && !favorites.includes(r.day)) return false;
      if (filter !== 'all' && filter !== 'favorites' && r.category !== filter) return false;
      if (q && !r.text.toLowerCase().includes(q) && !String(r.day).includes(q)) return false;
      return true;
    });
  }, [unlockedReasons, filter, favorites, query]);

  const progressPct = Math.round((unlockedDay / 365) * 100);

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-8 pb-20">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
        <div>
          <p className="text-xs uppercase tracking-[0.22em] font-semibold text-blush-600">
            The Daily Keepsake
          </p>
          <h1 className="font-serif-display text-4xl sm:text-5xl font-medium text-plum-900 mt-1">
            365 Little Reasons to Smile
          </h1>
          <p className="mt-2 text-sm sm:text-base text-plum-700/80 max-w-xl">
            One new note unlocks each local calendar day, so you can visit throughout the whole year whenever you need a small lift.
          </p>
        </div>

        {/* Countdown + Progress Ring */}
        <div className="glass-surface rounded-3xl px-5 py-3.5 flex items-center gap-4 self-start">
          <div className="relative w-12 h-12 shrink-0 flex items-center justify-center">
            <svg viewBox="0 0 48 48" className="w-12 h-12 -rotate-90" aria-hidden="true">
              <circle cx="24" cy="24" r="20" fill="none" stroke="rgba(200,88,130,0.16)" strokeWidth="4" />
              <circle
                cx="24"
                cy="24"
                r="20"
                fill="none"
                stroke="#c85882"
                strokeWidth="4"
                strokeLinecap="round"
                strokeDasharray={`${(progressPct / 100) * 125.6} 125.6`}
              />
            </svg>
            <span className="absolute text-[11px] font-bold text-plum-900 tabular-nums">
              {unlockedDay}
            </span>
          </div>
          <div>
            <p className="text-xs font-semibold text-plum-900">
              {unlockedDay} / 365 unlocked
            </p>
            <p className="text-[11px] text-plum-700/75 inline-flex items-center gap-1 tabular-nums mt-0.5">
              <Clock className="w-3 h-3" />
              <CountdownLabel unlockedDay={unlockedDay} />
            </p>
          </div>
        </div>
      </div>

      {/* Main Feature Note Card + Interactive Jar */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-10">
        {/* Jar visual trigger */}
        <div className="lg:col-span-4 paper-card rounded-[32px] p-6 flex flex-col items-center justify-center text-center">
          <button
            type="button"
            onClick={() => {
              setJarOpen(false);
              window.setTimeout(() => {
                setSelectedDay(unlockedDay);
                setJarOpen(true);
                onCelebrateRead();
              }, 160);
            }}
            className="group flex flex-col items-center cursor-pointer"
          >
            <div className="relative p-4 rounded-full bg-blush-50/80 border border-blush-200/60 transition-transform duration-300 group-hover:scale-105 group-hover:-rotate-3">
              <JarReasonsIcon className="w-28 h-28" />
            </div>
            <span className="mt-4 inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold text-white shadow-md transition-transform group-hover:scale-105" style={{ background: 'linear-gradient(135deg, #d1628c 0%, #9b70cf 100%)' }}>
              <Sparkles className="w-3.5 h-3.5" />
              Draw today’s note (#{unlockedDay})
            </span>
          </button>

          <p className="mt-3 text-xs text-plum-700/70">
            Click to revisit Day {unlockedDay} with a sparkle chime.
          </p>

          {/* Discreet preview toggle for testing/gifting */}
          <div className="mt-5 pt-4 border-t border-blush-100 w-full flex flex-col items-center gap-1.5">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={onAddPreviewDay}
                disabled={unlockedDay >= 365}
                className="text-[11px] font-medium text-lavender-500 hover:text-blush-600 underline decoration-dotted underline-offset-2 cursor-pointer disabled:opacity-40"
              >
                Peek next note (+1 day preview)
              </button>
              {bonusPreviewDays > 0 && (
                <button
                  type="button"
                  onClick={onResetPreviewDays}
                  className="text-[11px] text-plum-700/60 hover:text-plum-900 cursor-pointer"
                >
                  Reset
                </button>
              )}
            </div>
            {bonusPreviewDays > 0 && (
              <span className="text-[10px] text-plum-700/55">
                Previewing +{bonusPreviewDays} ahead of today’s calendar date
              </span>
            )}
          </div>
        </div>

        {/* Active Folded Note Display */}
        <div className="lg:col-span-8 flex">
          <AnimatePresence mode="wait">
            {jarOpen && (
              <motion.article
                key={activeReason.day}
                initial={{ opacity: 0, y: 18, scale: 0.97 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -12, scale: 0.97 }}
                transition={{ duration: 0.36, ease: [0.22, 1, 0.36, 1] }}
                className="w-full paper-lined paper-card rounded-[32px] p-7 sm:p-10 flex flex-col justify-between relative overflow-hidden"
              >
                <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
                  <div className="flex items-center gap-2.5">
                    <span className="font-hand text-2xl sm:text-3xl text-blush-600 font-semibold">
                      Reason #{activeReason.day}
                    </span>
                    <span
                      className="rounded-full px-3 py-1 text-[11px] font-semibold"
                      style={{
                        background: activeMeta.badgeBg,
                        color: activeMeta.badgeText,
                      }}
                    >
                      {activeMeta.label}
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={() => onToggleFavorite(activeReason.day)}
                    aria-pressed={isFav}
                    aria-label={isFav ? 'Remove from favorites' : 'Save to favorites'}
                    className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-medium border transition-all cursor-pointer ${
                      isFav
                        ? 'bg-blush-500 border-blush-500 text-white'
                        : 'bg-white/80 border-blush-200/80 text-plum-800 hover:bg-blush-50'
                    }`}
                  >
                    <Heart className={`w-3.5 h-3.5 ${isFav ? 'fill-white' : ''}`} />
                    {isFav ? 'Saved' : 'Keep close'}
                  </button>
                </div>

                <p className="font-serif-display italic text-2xl sm:text-4xl text-plum-900 leading-[1.28] my-4">
                  “{activeReason.text}”
                </p>

                <div className="mt-6 pt-4 border-t border-blush-200/45 flex flex-wrap items-center justify-between gap-2 text-xs text-plum-700/70">
                  <span>{formatPlainDate(activeDate)}</span>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      disabled={selectedDay <= 1}
                      onClick={() => setSelectedDay((d) => Math.max(1, d - 1))}
                      className="rounded-full px-3 py-1 bg-white/80 border border-blush-200/60 hover:bg-blush-50 disabled:opacity-40 cursor-pointer"
                    >
                      ← Prev
                    </button>
                    <button
                      type="button"
                      disabled={selectedDay >= unlockedDay}
                      onClick={() => setSelectedDay((d) => Math.min(unlockedDay, d + 1))}
                      className="rounded-full px-3 py-1 bg-white/80 border border-blush-200/60 hover:bg-blush-50 disabled:opacity-40 cursor-pointer"
                    >
                      Next →
                    </button>
                  </div>
                </div>
              </motion.article>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Filter & Search Bar for Unlocked Archive */}
      <div className="glass-surface rounded-[28px] p-5 sm:p-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-5">
          <div>
            <h2 className="font-serif-display text-2xl font-semibold text-plum-900">
              Your Unlocked Collection
            </h2>
            <p className="text-xs text-plum-700/75">
              Revisit every reason unlocked so far ({unlockedDay} open · {365 - unlockedDay} waiting patiently).
            </p>
          </div>

          <div className="relative w-full md:w-64">
            <label htmlFor="reasons-search" className="visually-hidden">
              Search unlocked reasons
            </label>
            <Search className="w-4 h-4 text-plum-700/50 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              id="reasons-search"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search number or word..."
              className="w-full rounded-full bg-white/80 border border-blush-200/70 pl-9 pr-4 py-2 text-xs text-plum-900 placeholder:text-plum-700/45"
            />
          </div>
        </div>

        {/* Category Filter Pills */}
        <div className="flex flex-wrap gap-1.5 mb-5">
          <button
            type="button"
            onClick={() => setFilter('all')}
            aria-pressed={filter === 'all'}
            className={`px-3 py-1.5 rounded-full text-xs font-medium cursor-pointer transition-colors ${
              filter === 'all' ? 'bg-plum-800 text-white' : 'bg-white/75 text-plum-800 hover:bg-blush-50'
            }`}
          >
            All ({unlockedReasons.length})
          </button>
          <button
            type="button"
            onClick={() => setFilter('favorites')}
            aria-pressed={filter === 'favorites'}
            className={`px-3 py-1.5 rounded-full text-xs font-medium inline-flex items-center gap-1 cursor-pointer transition-colors ${
              filter === 'favorites' ? 'bg-blush-500 text-white' : 'bg-white/75 text-plum-800 hover:bg-blush-50'
            }`}
          >
            <Heart className="w-3 h-3" />
            Favorites ({favorites.length})
          </button>
          {(Object.keys(REASON_CATEGORY_META) as ReasonCategory[]).map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setFilter(cat)}
              aria-pressed={filter === cat}
              className={`px-3 py-1.5 rounded-full text-xs font-medium cursor-pointer transition-colors ${
                filter === cat
                  ? 'bg-lavender-500 text-white'
                  : 'bg-white/75 text-plum-800 hover:bg-lavender-50'
              }`}
            >
              {REASON_CATEGORY_META[cat].label}
            </button>
          ))}
        </div>

        {/* Unlocked cards grid */}
        {filteredReasons.length === 0 ? (
          <div className="py-10 text-center text-sm text-plum-700/75">
            No unlocked notes match that filter yet — try clicking &ldquo;All&rdquo; or hearting your favorite notes!
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5 max-h-[420px] overflow-y-auto pr-1">
            {filteredReasons.map((r) => {
              const meta = REASON_CATEGORY_META[r.category];
              const fav = favorites.includes(r.day);
              const isSelected = r.day === selectedDay;
              return (
                <button
                  key={r.day}
                  type="button"
                  onClick={() => setSelectedDay(r.day)}
                  className={`text-left rounded-2xl p-4 border transition-all cursor-pointer ${
                    isSelected
                      ? 'bg-blush-50/95 border-blush-400 shadow-sm'
                      : 'bg-white/80 border-blush-100 hover:border-blush-300'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 mb-1.5">
                    <span className="text-xs font-bold text-blush-600 tabular-nums">
                      #{r.day} · {formatShortPlainDate(addDaysToPlainDate(startDate, r.day - 1))}
                    </span>
                    <div className="flex items-center gap-1.5">
                      <span
                        className="w-2 h-2 rounded-full"
                        style={{ background: meta.dot }}
                        title={meta.label}
                      />
                      {fav && <Heart className="w-3 h-3 text-blush-500 fill-blush-500" />}
                    </div>
                  </div>
                  <p className="text-xs text-plum-800 line-clamp-3 leading-relaxed">
                    {r.text}
                  </p>
                </button>
              );
            })}
          </div>
        )}

        {/* Upcoming locked sneak peek */}
        {unlockedDay < 365 && (
          <div className="mt-6 pt-5 border-t border-blush-100 flex flex-wrap items-center gap-2.5">
            <span className="text-xs font-medium text-plum-700/75 inline-flex items-center gap-1.5">
              <Gift className="w-3.5 h-3.5 text-lavender-500" />
              Coming up next:
            </span>
            {[unlockedDay + 1, unlockedDay + 2, unlockedDay + 3]
              .filter((d) => d <= 365)
              .map((d) => (
                <span
                  key={d}
                  className="inline-flex items-center gap-1.5 rounded-full bg-lavender-50/90 border border-lavender-200/70 px-3 py-1 text-[11px] font-medium text-plum-700/75"
                >
                  <Lock className="w-3 h-3" />
                  Day {d} · {formatShortPlainDate(addDaysToPlainDate(startDate, d - 1))}
                </span>
              ))}
          </div>
        )}
      </div>
    </div>
  );
};
