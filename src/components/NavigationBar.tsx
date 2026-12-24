import React from 'react';
import { motion } from 'framer-motion';
import { Pause, Play, Sparkles, Menu, X } from 'lucide-react';
import { TulipMark } from './Illustrations';

export type ViewKey = 'home' | 'memories' | 'games' | 'reasons' | 'letters' | 'cake' | 'ascii';

interface NavigationBarProps {
  activeView: ViewKey;
  onNavigate: (view: ViewKey) => void;
  onReplayIntro: () => void;
  motionPaused: boolean;
  onToggleMotion: () => void;
  foundEggsCount: number;
}

const NAV_ITEMS: { key: ViewKey; label: string }[] = [
  { key: 'home', label: 'Universe' },
  { key: 'memories', label: 'Memories' },
  { key: 'games', label: 'Sky Hop' },
  { key: 'ascii', label: 'ASCII' },
  { key: 'reasons', label: '365 Reasons' },
  { key: 'letters', label: 'Letters' },
  { key: 'cake', label: 'Cake' },
];

export const NavigationBar: React.FC<NavigationBarProps> = ({
  activeView,
  onNavigate,
  onReplayIntro,
  motionPaused,
  onToggleMotion,
  foundEggsCount,
}) => {
  const [mobileOpen, setMobileOpen] = React.useState(false);

  return (
    <header className="sticky top-0 z-40 px-4 pt-3 sm:pt-4">
      <div className="max-w-6xl mx-auto glass-surface rounded-full px-4 sm:px-5 py-2.5 flex items-center justify-between gap-3">
        {/* Brand mark */}
        <button
          type="button"
          onClick={() => onNavigate('home')}
          className="flex items-center gap-2 text-left cursor-pointer group shrink-0"
        >
          <TulipMark className="w-7 h-7 transition-transform group-hover:rotate-6" />
          <span className="font-serif-display text-lg sm:text-xl font-semibold tracking-tight text-plum-900">
            For Isha
          </span>
        </button>

        {/* Desktop nav */}
        <nav aria-label="Primary" className="hidden lg:flex items-center gap-1">
          {NAV_ITEMS.map((item) => {
            const active = activeView === item.key;
            return (
              <button
                key={item.key}
                type="button"
                onClick={() => onNavigate(item.key)}
                aria-current={active ? 'page' : undefined}
                className={`relative px-3.5 py-1.5 rounded-full text-sm font-medium whitespace-nowrap transition-colors cursor-pointer ${
                  active ? 'text-blush-600' : 'text-plum-700/85 hover:text-plum-900'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="nav-pill"
                    transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                    className="absolute inset-0 rounded-full bg-blush-100/90 border border-blush-200/80 -z-10"
                  />
                )}
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Controls */}
        <div className="flex items-center gap-1.5 shrink-0">
          {foundEggsCount > 0 && (
            <span
              className="hidden sm:inline-flex items-center gap-1 rounded-full bg-gold-200/45 border border-gold-300/60 px-2.5 py-1 text-xs font-medium text-gold-500 whitespace-nowrap"
              title="Hidden surprises discovered"
            >
              <Sparkles className="w-3.5 h-3.5" />
              {foundEggsCount}/4
            </span>
          )}

          <button
            type="button"
            onClick={onToggleMotion}
            aria-label={motionPaused ? 'Play ambient petals and stars' : 'Pause ambient petals and stars'}
            className="w-8 h-8 rounded-full flex items-center justify-center text-plum-700 hover:bg-blush-100/70 transition-colors cursor-pointer"
            title={motionPaused ? 'Resume floating effects' : 'Pause floating effects'}
          >
            {motionPaused ? <Play className="w-3.5 h-3.5" /> : <Pause className="w-3.5 h-3.5" />}
          </button>

          <button
            type="button"
            onClick={onReplayIntro}
            className="hidden sm:inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium whitespace-nowrap text-plum-700 bg-white/60 hover:bg-blush-50 border border-blush-200/60 transition-colors cursor-pointer"
          >
            Replay Intro
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="lg:hidden w-8 h-8 rounded-full flex items-center justify-center text-plum-800 hover:bg-blush-100/80 cursor-pointer"
          >
            {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Mobile / Tablet Dropdown */}
      {mobileOpen && (
        <nav
          aria-label="Mobile"
          className="lg:hidden max-w-6xl mx-auto mt-2 glass-surface rounded-3xl p-3 flex flex-wrap gap-2 justify-center"
        >
          {NAV_ITEMS.map((item) => (
            <button
              key={item.key}
              type="button"
              onClick={() => {
                onNavigate(item.key);
                setMobileOpen(false);
              }}
              aria-current={activeView === item.key ? 'page' : undefined}
              className={`px-4 py-2 rounded-full text-sm font-medium cursor-pointer ${
                activeView === item.key
                  ? 'bg-blush-500 text-white'
                  : 'bg-white/65 text-plum-800 hover:bg-blush-100'
              }`}
            >
              {item.label}
            </button>
          ))}
          <button
            type="button"
            onClick={() => {
              onReplayIntro();
              setMobileOpen(false);
            }}
            className="px-4 py-2 rounded-full text-sm font-medium bg-lavender-100 text-plum-800 cursor-pointer"
          >
            Replay Intro
          </button>
        </nav>
      )}
    </header>
  );
};
