import React, { Suspense, useCallback, useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import confetti from 'canvas-confetti';
import { Sparkles, Heart, Award, Code2 } from 'lucide-react';
import { siteConfig } from './config/siteConfig';
import { getUnlockedReasonDay } from './utils/dateUtils';
import { readStorage, STORAGE_KEYS, writeStorage } from './utils/storage';
import { playSparkleChord } from './utils/sound';
import { AmbientSky } from './components/AmbientSky';
import { OpeningSequence } from './components/OpeningSequence';
import { NavigationBar, type ViewKey } from './components/NavigationBar';
import { MusicPlayer } from './components/MusicPlayer';
import { Dashboard } from './components/Dashboard';
import { CountdownLock } from './components/CountdownLock';
import { UniverseDialog } from './components/UniverseDialog';
import { TulipMark } from './components/Illustrations';

// Code-split secondary views so initial load stays ultra fast (especially Three.js Cake!)
const MemoryGarden = React.lazy(() =>
  import('./components/MemoryGarden').then((m) => ({ default: m.MemoryGarden }))
);
const ReasonsSection = React.lazy(() =>
  import('./components/ReasonsSection').then((m) => ({ default: m.ReasonsSection }))
);
const LettersSection = React.lazy(() =>
  import('./components/LettersSection').then((m) => ({ default: m.LettersSection }))
);
const GamesHub = React.lazy(() =>
  import('./components/GamesHub').then((m) => ({ default: m.GamesHub }))
);
const CakeCelebration = React.lazy(() =>
  import('./components/CakeCelebration').then((m) => ({ default: m.CakeCelebration }))
);
const AsciiView = React.lazy(() =>
  import('./components/AsciiView').then((m) => ({ default: m.AsciiView }))
);

const ViewFallback: React.FC = () => (
  <div className="min-h-[55vh] flex flex-col items-center justify-center gap-3 text-plum-700/70">
    <TulipMark className="w-8 h-8 anim-float" />
    <p className="font-hand text-xl">Sprinkling stardust…</p>
  </div>
);

const EASTER_EGG_MESSAGES: Record<string, { title: string; message: string; badge: string }> = {
  'egg-star-intro': {
    badge: 'Secret Star #1',
    title: 'You noticed the wishing star!',
    message:
      'Sharp eyes, Isha! Most people scroll right past the sky — you looked up and found a secret. May every quiet wish you make this year arrive softly.',
  },
  'egg-star-sky-1': {
    badge: 'Secret Star #2',
    title: 'Pocketful of Starlight',
    message:
      'Fun fact: this tiny glowing star was hidden purely to remind you that curiosity looks wonderful on you. Keep checking the corners of the universe!',
  },
  'egg-star-sky-2': {
    badge: 'Secret Star #3',
    title: 'Overachiever Energy',
    message:
      'Wait — you found this one too?! Okay official best-friend detective certification unlocked. Bonus compliment: your laugh fixes bad Tuesdays.',
  },
  'egg-star-dashboard': {
    badge: 'Secret Tulip',
    title: 'The Secret Tulip Society',
    message:
      'Welcome to the very exclusive 1-member club. Membership benefits include: unlimited appreciation, bad puns, and someone who will always hype you up.',
  },
};

const VIEW_TITLES: Record<ViewKey, string> = {
  home: 'A Little Universe for Isha 🌷',
  memories: 'Memory Garden | A Little Universe for Isha',
  games: 'Sky Hop | A Little Universe for Isha',
  ascii: 'ASCII Portrait | A Little Universe for Isha',
  reasons: '365 Reasons to Smile | A Little Universe for Isha',
  letters: 'Letters for You | A Little Universe for Isha',
  cake: 'Birthday Cake | A Little Universe for Isha',
};

export function App() {
  const [isLocked, setIsLocked] = useState<boolean>(() => {
    if (!siteConfig.unlockAt) return false;
    return Date.now() < new Date(siteConfig.unlockAt).getTime();
  });
  const [showIntro, setShowIntro] = useState<boolean>(
    () => !readStorage<boolean>(STORAGE_KEYS.openingSeen, false)
  );
  const [activeView, setActiveView] = useState<ViewKey>('home');

  // Persistent user state
  const [favorites, setFavorites] = useState<number[]>(() =>
    readStorage<number[]>(STORAGE_KEYS.favoriteReasons, [])
  );
  const [bonusPreviewDays, setBonusPreviewDays] = useState<number>(() =>
    readStorage<number>(STORAGE_KEYS.bonusPreviewDays, 0)
  );
  const [openedLetters, setOpenedLetters] = useState<string[]>(() =>
    readStorage<string[]>(STORAGE_KEYS.openedLetters, [])
  );
  const [skyHopBest, setSkyHopBest] = useState<number>(() =>
    readStorage<number>(STORAGE_KEYS.skyHopBest, 0)
  );
  const [foundEggs, setFoundEggs] = useState<string[]>(() =>
    readStorage<string[]>(STORAGE_KEYS.easterEggsFound, [])
  );
  const [volume, setVolume] = useState<number>(() =>
    readStorage<number>(STORAGE_KEYS.musicVolume, 0.45)
  );
  const [muted, setMuted] = useState<boolean>(() =>
    readStorage<boolean>(STORAGE_KEYS.musicMuted, false)
  );
  const [motionPaused, setMotionPaused] = useState<boolean>(() =>
    readStorage<boolean>(STORAGE_KEYS.motionPaused, false)
  );

  // Secret dialogs & toast
  const [toast, setToast] = useState<{ title: string; body: string } | null>(null);
  const [eggModal, setEggModal] = useState<{ badge: string; title: string; message: string } | null>(
    null
  );
  const [showVipModal, setShowVipModal] = useState(false);
  const [showDevSignature, setShowDevSignature] = useState(false);

  const unlockedDay = getUnlockedReasonDay(siteConfig.reasonsStartDate, bonusPreviewDays);

  // Update document title on section change (accessibility best practice)
  useEffect(() => {
    if (isLocked) {
      document.title = 'Wait karoo Ishu... ♡ | A Little Universe for Isha';
      return;
    }
    document.title = showIntro ? siteConfig.title : VIEW_TITLES[activeView];
  }, [activeView, showIntro, isLocked]);

  // Auto-dismiss transient toast
  useEffect(() => {
    if (!toast) return;
    const t = window.setTimeout(() => setToast(null), 4600);
    return () => window.clearTimeout(t);
  }, [toast]);

  const handleEnterUniverse = () => {
    setShowIntro(false);
    writeStorage(STORAGE_KEYS.openingSeen, true);
    confetti({
      particleCount: 60,
      spread: 75,
      origin: { y: 0.55 },
      colors: ['#f7a8c4', '#cbb6f2', '#f7d689', '#fff4f7'],
    });
  };

  const handleNavigate = useCallback((view: ViewKey) => {
    setActiveView(view);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleSecretStarClick = useCallback(
    (eggId: string) => {
      const info = EASTER_EGG_MESSAGES[eggId];
      if (!info) return;
      setFoundEggs((prev) => {
        if (prev.includes(eggId)) return prev;
        const next = [...prev, eggId];
        writeStorage(STORAGE_KEYS.easterEggsFound, next);
        playSparkleChord(muted, volume);
        confetti({
          particleCount: 40,
          spread: 55,
          origin: { y: 0.4 },
          colors: ['#f7d689', '#f7a8c4', '#cbb6f2'],
        });
        return next;
      });
      setEggModal(info);
    },
    [muted, volume]
  );

  const handleButterflyDoubleClick = useCallback(() => {
    playSparkleChord(muted, volume);
    setToast({
      title: '🦋 You caught the daydream butterfly!',
      body: 'Official verdict: you still owe zero rent for living in everyone’s favorite memories.',
    });
  }, [muted, volume]);

  const handleToggleFavorite = (day: number) => {
    const next = favorites.includes(day)
      ? favorites.filter((d) => d !== day)
      : [...favorites, day];
    setFavorites(next);
    writeStorage(STORAGE_KEYS.favoriteReasons, next);
  };

  const handleAddPreviewDay = () => {
    const next = bonusPreviewDays + 1;
    if (unlockedDay >= 365) return;
    setBonusPreviewDays(next);
    writeStorage(STORAGE_KEYS.bonusPreviewDays, next);
    playSparkleChord(muted, volume);
  };

  const handleResetPreviewDays = () => {
    setBonusPreviewDays(0);
    writeStorage(STORAGE_KEYS.bonusPreviewDays, 0);
  };

  const handleOpenLetter = (id: string) => {
    if (openedLetters.includes(id)) return;
    const next = [...openedLetters, id];
    setOpenedLetters(next);
    writeStorage(STORAGE_KEYS.openedLetters, next);
  };

  const handleSkyHopScore = (score: number) => {
    if (score > skyHopBest) {
      setSkyHopBest(score);
      writeStorage(STORAGE_KEYS.skyHopBest, score);
    }
  };

  const handleVolumeChange = (v: number) => {
    setVolume(v);
    writeStorage(STORAGE_KEYS.musicVolume, v);
    if (v > 0 && muted) {
      setMuted(false);
      writeStorage(STORAGE_KEYS.musicMuted, false);
    }
  };

  const handleToggleMute = () => {
    const next = !muted;
    setMuted(next);
    writeStorage(STORAGE_KEYS.musicMuted, next);
  };

  const handleToggleMotion = () => {
    const next = !motionPaused;
    setMotionPaused(next);
    writeStorage(STORAGE_KEYS.motionPaused, next);
  };

  const handleUnlock = useCallback(() => {
    setIsLocked(false);
    setShowIntro(true);
    confetti({
      particleCount: 90,
      spread: 85,
      origin: { y: 0.55 },
      colors: ['#f7a8c4', '#cbb6f2', '#f7d689', '#fff4f7'],
    });
  }, []);

  if (isLocked && siteConfig.unlockAt) {
    return <CountdownLock unlockAt={siteConfig.unlockAt} onUnlock={handleUnlock} />;
  }

  return (
    <div className={`min-h-screen relative flex flex-col ${motionPaused ? 'anim-paused' : ''}`}>
      {/* Full-screen Cinematic Opening Sequence */}
      {showIntro && (
        <OpeningSequence
          onEnter={handleEnterUniverse}
          onSecretStarClick={handleSecretStarClick}
          foundEggs={foundEggs}
        />
      )}

      {/* Persistent Pastel Ambient Sky (paused behind full-screen ASCII/Sky Hop so 0 background lag!) */}
      {!showIntro && activeView !== 'ascii' && (
        <AmbientSky
          paused={motionPaused || activeView === 'games'}
          onButterflyDoubleClick={handleButterflyDoubleClick}
          onSecretStarClick={handleSecretStarClick}
          foundEggs={foundEggs}
        />
      )}

      {/* Skip Link for Keyboard Users */}
      {!showIntro && (
        <a
          href="#main-content"
          className="visually-hidden fixed top-3 left-3 z-50 rounded-full bg-plum-900 px-4 py-2 text-xs font-semibold text-white"
        >
          Skip to main content
        </a>
      )}

      {/* Top Navigation */}
      {!showIntro && (
        <NavigationBar
          activeView={activeView}
          onNavigate={(view) => handleNavigate(view)}
          onReplayIntro={() => setShowIntro(true)}
          motionPaused={motionPaused}
          onToggleMotion={handleToggleMotion}
          foundEggsCount={foundEggs.length}
        />
      )}

      {/* Full-screen separate dark-mode ASCII Portrait environment */}
      {!showIntro && activeView === 'ascii' && (
        <Suspense fallback={<div className="fixed inset-0 z-50 bg-[#0b0f14]" />}>
          <AsciiView onBack={() => handleNavigate('home')} />
        </Suspense>
      )}

      {/* Main Routed Content with Reliable Smooth Transitions */}
      {!showIntro && activeView !== 'ascii' && (
        <main id="main-content" tabIndex={-1} className="relative z-10 flex-1 pb-6">
          <Suspense fallback={<ViewFallback />}>
            <motion.div
              key={activeView}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            >
              {activeView === 'home' && (
                <Dashboard
                  onNavigate={handleNavigate}
                  unlockedDay={unlockedDay}
                  openedLettersCount={openedLetters.length}
                  skyHopBest={skyHopBest}
                  foundEggsCount={foundEggs.length}
                  onSecretStarClick={handleSecretStarClick}
                  foundEggs={foundEggs}
                />
              )}
              {activeView === 'memories' && <MemoryGarden />}
              {activeView === 'games' && (
                <GamesHub bestScore={skyHopBest} onNewScore={handleSkyHopScore} />
              )}
              {activeView === 'reasons' && (
                <ReasonsSection
                  unlockedDay={unlockedDay}
                  favorites={favorites}
                  onToggleFavorite={handleToggleFavorite}
                  bonusPreviewDays={bonusPreviewDays}
                  onAddPreviewDay={handleAddPreviewDay}
                  onResetPreviewDays={handleResetPreviewDays}
                  onCelebrateRead={() => playSparkleChord(muted, volume)}
                />
              )}
              {activeView === 'letters' && (
                <LettersSection openedLetters={openedLetters} onOpenLetter={handleOpenLetter} />
              )}
              {activeView === 'cake' && (
                <CakeCelebration
                  muted={muted}
                  volume={volume}
                  onAllBlown={() => writeStorage(STORAGE_KEYS.candlesBlown, true)}
                />
              )}
            </motion.div>
          </Suspense>
        </main>
      )}

      {/* Subtle Footer with Secret Surprise Button & Hidden Developer Signature */}
      {!showIntro && activeView !== 'ascii' && (
        <footer className="relative z-10 pb-20 sm:pb-12 pt-4 px-4">
          <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-plum-700/70 border-t border-blush-200/45 pt-5">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setShowDevSignature(true)}
                aria-label="Hidden developer signature"
                title="Click for a quiet note from the maker"
                className="inline-flex items-center gap-1.5 hover:text-blush-600 transition-colors cursor-pointer"
              >
                <Heart className="w-3.5 h-3.5 text-blush-400 fill-blush-300" />
                <span>Made with quiet care for {siteConfig.recipientName}</span>
              </button>
            </div>

            <div className="flex items-center gap-3">
              {/* Tiny secret button revealing a special VIP Bestie surprise */}
              <button
                type="button"
                onClick={() => {
                  setShowVipModal(true);
                  playSparkleChord(muted, volume);
                  confetti({
                    particleCount: 70,
                    spread: 65,
                    origin: { y: 0.7 },
                    colors: ['#f7a8c4', '#cbb6f2', '#f7d689'],
                  });
                }}
                aria-label="Open secret surprise button"
                title="Ooh... a secret button"
                className="inline-flex items-center gap-1 rounded-full bg-white/60 hover:bg-blush-100 border border-blush-200/50 px-2.5 py-1 text-[11px] text-plum-700/75 hover:text-blush-600 transition-all cursor-pointer"
              >
                <Sparkles className="w-3 h-3" />
                <span>psst…</span>
              </button>
              <span className="font-hand text-base text-plum-700/70">♡ 2026</span>
            </div>
          </div>
        </footer>
      )}

      {/* Optional Music Player (never autoplays!) */}
      <MusicPlayer
        volume={volume}
        muted={muted}
        onVolumeChange={handleVolumeChange}
        onToggleMute={handleToggleMute}
      />

      {/* Polite Toast Notification for Butterfly / Fun Easter Egg */}
      <div aria-live="polite" className="fixed bottom-20 left-1/2 -translate-x-1/2 z-50 px-4 w-full max-w-md pointer-events-none">
        <AnimatePresence>
          {toast && (
            <motion.div
              initial={{ opacity: 0, y: 18, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.95 }}
              className="pointer-events-auto glass-surface rounded-2xl px-5 py-3.5 text-center shadow-xl"
            >
              <p className="text-sm font-semibold text-plum-900">{toast.title}</p>
              <p className="text-xs text-plum-700/85 mt-0.5">{toast.body}</p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Secret Star / Tulip Easter Egg Dialog */}
      <UniverseDialog
        open={Boolean(eggModal)}
        onClose={() => setEggModal(null)}
        titleId="egg-dialog-title"
        maxWidthClass="max-w-md"
      >
        {eggModal && (
          <div className="p-8 text-center bg-ivory">
            <div className="w-12 h-12 mx-auto rounded-full bg-gold-200/50 border border-gold-300/70 flex items-center justify-center mb-3">
              <Sparkles className="w-6 h-6 text-gold-500" />
            </div>
            <p className="text-[11px] uppercase tracking-[0.2em] font-semibold text-gold-500">
              {eggModal.badge}
            </p>
            <h1 id="egg-dialog-title" className="font-serif-display text-3xl font-semibold text-plum-900 mt-1">
              {eggModal.title}
            </h1>
            <p className="mt-3 text-sm text-plum-700/85 leading-relaxed">
              {eggModal.message}
            </p>
          </div>
        )}
      </UniverseDialog>

      {/* Secret Surprise Button — VIP Bestie Certificate */}
      <UniverseDialog
        open={showVipModal}
        onClose={() => setShowVipModal(false)}
        titleId="vip-dialog-title"
        maxWidthClass="max-w-lg"
      >
        <div
          className="p-8 sm:p-10 text-center"
          style={{
            background: 'linear-gradient(155deg, #fffdf9 0%, #fcebf1 52%, #eee7fb 100%)',
          }}
        >
          <div className="w-14 h-14 mx-auto rounded-full bg-white/90 border border-gold-300/80 flex items-center justify-center shadow-sm mb-3">
            <Award className="w-7 h-7 text-gold-500" />
          </div>
          <p className="text-[11px] uppercase tracking-[0.24em] font-semibold text-blush-600">
            Secret Surprise Unlocked
          </p>
          <h1 id="vip-dialog-title" className="font-serif-display italic text-3xl sm:text-4xl font-semibold text-plum-900 mt-2">
            Official Best Friend of the Decade
          </h1>
          <p className="mt-3 text-sm text-plum-800 leading-relaxed">
            Awarded unanimously to <strong>{siteConfig.recipientName}</strong> for unmatched rain-dance joy, iconic mountain poses, warm laughter, and making this entire universe noticeably brighter.
          </p>
          <div className="mt-5 pt-4 border-t border-blush-200/60 flex items-center justify-center gap-2 text-xs text-plum-700/80">
            <TulipMark className="w-5 h-5" />
            <span className="font-hand text-xl text-blush-600">Signed forever · No expiry date ♡</span>
          </div>
        </div>
      </UniverseDialog>

      {/* Hidden Developer Signature */}
      <UniverseDialog
        open={showDevSignature}
        onClose={() => setShowDevSignature(false)}
        titleId="dev-sig-title"
        maxWidthClass="max-w-md"
      >
        <div className="p-8 text-center bg-plum-950 text-cream">
          <div className="w-11 h-11 mx-auto rounded-full bg-white/10 flex items-center justify-center mb-3">
            <Code2 className="w-5 h-5 text-blush-200" />
          </div>
          <h1 id="dev-sig-title" className="font-serif-display italic text-3xl text-blush-100">
            {siteConfig.developerSignature.heading}
          </h1>
          <p className="mt-3 text-sm text-lavender-100/85 leading-relaxed">
            {siteConfig.developerSignature.note}
          </p>
          <p className="mt-5 font-hand text-2xl text-gold-200">
            {siteConfig.developerSignature.signoff}
          </p>
        </div>
      </UniverseDialog>
    </div>
  );
}

export default App;
