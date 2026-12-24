import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, Sparkles } from 'lucide-react';

interface AsciiViewProps {
  onBack: () => void;
}

/**
 * Separate full-black-screen environment showcasing the interactive ASCII portrait.
 * Completely hides the pastel universe while active for pure cinematic focus.
 */
export const AsciiView: React.FC<AsciiViewProps> = ({ onBack }) => {
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onBack();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onBack]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.45, ease: 'easeOut' }}
      className="fixed inset-0 z-50 bg-[#0b0f14] flex flex-col"
      role="region"
      aria-label="Interactive ASCII Portrait"
    >
      {/* Minimal floating dark-glass controls */}
      <div className="pointer-events-none fixed top-0 inset-x-0 z-20 flex items-center justify-between gap-3 px-4 sm:px-6 pt-4">
        <button
          type="button"
          onClick={onBack}
          className="pointer-events-auto inline-flex items-center gap-2 rounded-full bg-[#0b0f14]/65 hover:bg-[#1a222d]/85 border border-white/15 backdrop-blur-md px-4 py-2 text-xs sm:text-sm font-medium text-[#f5efe6] transition-all hover:scale-105 cursor-pointer shadow-lg"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Universe
        </button>

        <div className="hidden sm:inline-flex items-center gap-2 rounded-full bg-[#0b0f14]/60 border border-white/12 backdrop-blur-md px-3.5 py-1.5 text-xs text-[#f5efe6]/75 shadow-lg">
          <Sparkles className="w-3.5 h-3.5 text-[#ffb36b]" />
          <span>Move cursor or tap anywhere to reveal</span>
        </div>
      </div>

      {/* Full-viewport interactive ASCII canvas */}
      <iframe
        src="./ascii.html"
        title="ASCII Portrait of Isha"
        className="w-full h-full flex-1 border-0 block bg-[#0b0f14]"
      />
    </motion.div>
  );
};
