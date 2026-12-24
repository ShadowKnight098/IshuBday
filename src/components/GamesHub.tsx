import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Maximize2, Minimize2, RotateCcw, Trophy, Volume2, Pause } from 'lucide-react';
import { SmartImage } from './SmartImage';

interface GamesHubProps {
  bestScore: number;
  onNewScore: (score: number) => void;
}

const GAME_POSES = [
  { id: 'g1', img: './game-art/g1.png', label: 'Ready & Pause', note: 'g1' },
  { id: 'g2', img: './game-art/g2.png', label: 'Soaring High', note: 'g2' },
  { id: 'g3', img: './game-art/g3.png', label: 'Oopsie Crash', note: 'g3' },
] as const;

export const GamesHub: React.FC<GamesHubProps> = ({ bestScore, onNewScore }) => {
  const [reloadKey, setReloadKey] = useState(0);
  const [lastScore, setLastScore] = useState<number | null>(null);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const frameWrapRef = useRef<HTMLDivElement>(null);
  const iframeRef = useRef<HTMLIFrameElement>(null);

  // Listen for high-score events posted from game.html
  useEffect(() => {
    const handleMessage = (event: MessageEvent) => {
      if (event.data?.type === 'skyhop:gameover' && typeof event.data.score === 'number') {
        setLastScore(event.data.score);
        onNewScore(event.data.score);
      }
    };
    window.addEventListener('message', handleMessage);
    return () => window.removeEventListener('message', handleMessage);
  }, [onNewScore]);

  useEffect(() => {
    const onFsChange = () => setIsFullscreen(Boolean(document.fullscreenElement));
    document.addEventListener('fullscreenchange', onFsChange);
    return () => document.removeEventListener('fullscreenchange', onFsChange);
  }, []);

  const handleToggleFullscreen = async () => {
    if (!frameWrapRef.current) return;
    try {
      if (!document.fullscreenElement) {
        await frameWrapRef.current.requestFullscreen();
      } else {
        await document.exitFullscreen();
      }
    } catch {
      // Gracefully ignore if browser blocks fullscreen
    }
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 pt-8 pb-20">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-7">
        <div>
          <p className="text-xs uppercase tracking-[0.22em] font-semibold text-lavender-500">
            Custom Mini-Game
          </p>
          <h1 className="font-serif-display text-4xl sm:text-5xl font-medium text-plum-900 mt-1">
            Sky Hop
          </h1>
          <p className="mt-2 text-sm sm:text-base text-plum-700/80 max-w-xl">
            Tap inside the sky or press <kbd className="px-1.5 py-0.5 rounded bg-white/85 border border-blush-200 text-xs font-semibold">Space</kbd> / <kbd className="px-1.5 py-0.5 rounded bg-white/85 border border-blush-200 text-xs font-semibold">↑</kbd> to fly Isha through the pastel clouds!
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 self-start">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-gold-200/50 border border-gold-300/70 px-3.5 py-1.5 text-xs font-semibold text-gold-500">
            <Trophy className="w-3.5 h-3.5" />
            Best: {bestScore}
          </span>
          {lastScore !== null && (
            <span className="rounded-full bg-blush-100/90 border border-blush-200/70 px-3 py-1.5 text-xs font-medium text-blush-600">
              Last: {lastScore}
            </span>
          )}
        </div>
      </div>

      {/* Main Embedded Sky Hop Game Frame */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="lg:col-span-8 paper-card rounded-[32px] p-4 sm:p-5"
        >
          <div className="flex items-center justify-between gap-2 mb-3 px-1">
            <div className="flex flex-wrap items-center gap-2 text-[11px] font-medium text-plum-700/80">
              <span className="inline-flex items-center gap-1 rounded-full bg-lavender-50 border border-lavender-200/70 px-2.5 py-1">
                <Pause className="w-3 h-3" /> P / Esc pause
              </span>
              <span className="inline-flex items-center gap-1 rounded-full bg-blush-50 border border-blush-200/70 px-2.5 py-1">
                <Volume2 className="w-3 h-3" /> M mute
              </span>
            </div>

            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => setReloadKey((k) => k + 1)}
                className="inline-flex items-center gap-1 rounded-full bg-white/85 hover:bg-blush-50 border border-blush-200/70 px-3 py-1.5 text-xs font-medium text-plum-800 cursor-pointer transition-colors"
                title="Restart Sky Hop"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                Restart
              </button>
              <button
                type="button"
                onClick={handleToggleFullscreen}
                aria-label={isFullscreen ? 'Exit fullscreen' : 'Play fullscreen'}
                className="w-8 h-8 rounded-full flex items-center justify-center bg-white/85 hover:bg-lavender-50 border border-lavender-200/70 text-plum-800 cursor-pointer transition-colors"
                title={isFullscreen ? 'Exit fullscreen' : 'Fullscreen'}
              >
                {isFullscreen ? (
                  <Minimize2 className="w-3.5 h-3.5" />
                ) : (
                  <Maximize2 className="w-3.5 h-3.5" />
                )}
              </button>
            </div>
          </div>

          <div
            ref={frameWrapRef}
            className="relative mx-auto w-full rounded-[24px] overflow-hidden border border-lavender-200/80 shadow-inner flex items-center justify-center"
            style={{ background: '#8f9cf0' }}
          >
            <iframe
              key={reloadKey}
              ref={iframeRef}
              src="./game.html"
              title="Sky Hop Game"
              allow="autoplay; fullscreen"
              className={`w-full block border-0 ${
                isFullscreen ? 'h-screen' : 'h-[560px] sm:h-[620px]'
              }`}
              onLoad={() => iframeRef.current?.focus()}
            />
          </div>
        </motion.div>

        {/* Cute Character Art Showcase (g1, g2, g3) */}
        <aside className="lg:col-span-4 space-y-4">
          <div className="paper-card rounded-[28px] p-5">
            <p className="text-[11px] uppercase tracking-[0.2em] font-semibold text-blush-600 mb-1">
              Starring Isha
            </p>
            <h2 className="font-serif-display text-2xl font-semibold text-plum-900 mb-4">
              The Sky Hop Trio
            </h2>

            <div className="grid grid-cols-3 lg:grid-cols-1 gap-3">
              {GAME_POSES.map((pose) => (
                <div
                  key={pose.id}
                  className="rounded-2xl bg-gradient-to-br from-blush-50/90 via-ivory to-lavender-50/90 border border-blush-200/55 p-3 flex flex-col lg:flex-row items-center gap-3 text-center lg:text-left"
                >
                  <SmartImage
                    src={pose.img}
                    alt={`${pose.label} illustration`}
                    wrapperClassName="w-16 h-16 lg:w-20 lg:h-20 rounded-xl bg-white/85 border border-blush-100 flex items-center justify-center p-1.5 shrink-0 shadow-sm"
                    className="w-full h-full object-contain"
                  />
                  <div className="min-w-0">
                    <span className="inline-block text-[10px] font-bold uppercase tracking-wider text-lavender-500 bg-lavender-100/80 rounded-full px-2 py-0.5">
                      {pose.note}
                    </span>
                    <p className="mt-1 font-hand text-xl text-plum-900 leading-tight">
                      {pose.label}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="glass-surface rounded-[24px] p-4 text-xs text-plum-700/80 leading-relaxed">
            <p className="font-semibold text-plum-900 mb-1">Quick Tip</p>
            Click once on the game sky so keyboard shortcuts (<kbd className="font-semibold">Space</kbd>, <kbd className="font-semibold">P</kbd>, <kbd className="font-semibold">M</kbd>) go straight to Sky Hop!
          </div>
        </aside>
      </div>
    </div>
  );
};
