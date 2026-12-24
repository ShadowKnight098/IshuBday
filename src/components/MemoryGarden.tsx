import React, { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { CalendarDays, LayoutGrid, MapPin, RotateCcw } from 'lucide-react';
import { MEMORIES, type MemoryItem } from '../data/memories';
import { UniverseDialog } from './UniverseDialog';
import { SmartImage } from './SmartImage';
import { readStorage, STORAGE_KEYS, writeStorage } from '../utils/storage';

type OffsetMap = Record<string, { x: number; y: number }>;

export const MemoryGarden: React.FC = () => {
  const [mode, setMode] = useState<'board' | 'timeline'>('board');
  const [selected, setSelected] = useState<MemoryItem | null>(null);
  const [zOrder, setZOrder] = useState<string[]>(MEMORIES.map((m) => m.id));
  const [offsets, setOffsets] = useState<OffsetMap>(() =>
    readStorage<OffsetMap>(STORAGE_KEYS.polaroidPositions, {})
  );
  const [resetKey, setResetKey] = useState(0);
  const boardRef = useRef<HTMLDivElement>(null);

  const bringToFront = (id: string) => {
    setZOrder((prev) => (prev[prev.length - 1] === id ? prev : [...prev.filter((x) => x !== id), id]));
  };

  const handleReset = () => {
    setOffsets({});
    writeStorage(STORAGE_KEYS.polaroidPositions, {});
    setResetKey((k) => k + 1);
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-8 pb-20">
      {/* Section Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 mb-8">
        <div>
          <p className="text-xs uppercase tracking-[0.22em] font-semibold text-lavender-500">
            Visual Scrapbook
          </p>
          <h1 className="font-serif-display text-4xl sm:text-5xl font-medium text-plum-900 mt-1">
            Memory Garden
          </h1>
          <p className="mt-2 text-sm sm:text-base text-plum-700/80 max-w-xl">
            Drag any Polaroid around the board to rearrange your scrapbook, or tap a photo to flip open its handwritten note.
          </p>
        </div>

        <div className="flex items-center gap-2 self-start">
          <div className="glass-surface rounded-full p-1 flex items-center gap-1">
            <button
              type="button"
              onClick={() => setMode('board')}
              aria-pressed={mode === 'board'}
              className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                mode === 'board'
                  ? 'bg-blush-500 text-white'
                  : 'text-plum-700 hover:bg-blush-50'
              }`}
            >
              <LayoutGrid className="w-3.5 h-3.5" />
              Scrapbook
            </button>
            <button
              type="button"
              onClick={() => setMode('timeline')}
              aria-pressed={mode === 'timeline'}
              className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                mode === 'timeline'
                  ? 'bg-lavender-500 text-white'
                  : 'text-plum-700 hover:bg-lavender-50'
              }`}
            >
              <CalendarDays className="w-3.5 h-3.5" />
              Timeline
            </button>
          </div>

          {mode === 'board' && (
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-1.5 rounded-full bg-white/75 border border-blush-200/70 px-3.5 py-2 text-xs font-medium text-plum-700 hover:bg-blush-50 cursor-pointer"
              title="Tidy Polaroids back to default layout"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Tidy
            </button>
          )}
        </div>
      </div>

      {/* Mode 1: Draggable Polaroid Scrapbook Board */}
      {mode === 'board' ? (
        <div
          ref={boardRef}
          className="relative rounded-[34px] p-6 sm:p-8 border border-blush-200/55 shadow-inner overflow-hidden"
          style={{
            background:
              'radial-gradient(circle at 20% 20%, rgba(255,244,248,0.85), rgba(244,236,252,0.7) 60%, rgba(255,249,240,0.88))',
            backgroundImage:
              'radial-gradient(rgba(198, 152, 178, 0.22) 1px, transparent 1px)',
            backgroundSize: '26px 26px',
          }}
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7 lg:gap-8">
            {MEMORIES.map((mem, idx) => {
              const saved = offsets[mem.id] || { x: 0, y: 0 };
              const zIndex = 10 + zOrder.indexOf(mem.id);

              return (
                <motion.figure
                  key={`${mem.id}-${resetKey}`}
                  drag
                  dragMomentum={false}
                  dragConstraints={boardRef}
                  initial={{
                    x: saved.x,
                    y: saved.y,
                    rotate: mem.initialPos.rotate,
                    opacity: 0,
                    scale: 0.94,
                  }}
                  animate={{
                    opacity: 1,
                    scale: 1,
                    rotate: mem.initialPos.rotate,
                  }}
                  transition={{ delay: idx * 0.04, duration: 0.45 }}
                  whileHover={{ scale: 1.04, rotate: 0, transition: { duration: 0.22 } }}
                  whileDrag={{ scale: 1.06, rotate: 0, cursor: 'grabbing' }}
                  onPointerDown={() => bringToFront(mem.id)}
                  onDragEnd={(_, info) => {
                    const next: OffsetMap = {
                      ...offsets,
                      [mem.id]: {
                        x: (offsets[mem.id]?.x || 0) + info.offset.x,
                        y: (offsets[mem.id]?.y || 0) + info.offset.y,
                      },
                    };
                    setOffsets(next);
                    writeStorage(STORAGE_KEYS.polaroidPositions, next);
                  }}
                  style={{ zIndex }}
                  className="relative bg-white rounded-sm p-3 pb-6 shadow-[0_14px_34px_-12px_rgba(65,38,72,0.28)] cursor-grab select-none border border-blush-100/80"
                >
                  {/* Washi tape accent */}
                  <div
                    aria-hidden="true"
                    className="absolute -top-3 left-1/2 -translate-x-1/2 w-24 h-6 rounded-[2px] shadow-sm -rotate-2"
                    style={{ background: mem.tapeColor }}
                  />

                  <button
                    type="button"
                    onClick={() => setSelected(mem)}
                    className="w-full text-left cursor-pointer group"
                    aria-label={`Read memory note for ${mem.title}`}
                  >
                    <SmartImage
                      src={mem.image}
                      alt={mem.title}
                      eager={idx < 3}
                      draggable={false}
                      wrapperClassName="aspect-[4/5] w-full rounded-[2px] bg-blush-50"
                      className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                    />
                    <figcaption className="mt-3.5 px-1 flex flex-col gap-0.5">
                      <span className="font-hand text-2xl text-plum-900 leading-tight">
                        {mem.title}
                      </span>
                      <span className="text-[11px] uppercase tracking-[0.14em] text-plum-700/65">
                        {mem.dateLabel}
                      </span>
                    </figcaption>
                  </button>
                </motion.figure>
              );
            })}
          </div>
          <p className="mt-8 text-center font-hand text-xl text-plum-700/75">
            Every snapshot here is a favorite corner of time ♡
          </p>
        </div>
      ) : (
        /* Mode 2: Chronological Memory Timeline */
        <div className="relative max-w-4xl mx-auto pl-6 sm:pl-10">
          <div
            aria-hidden="true"
            className="absolute left-2 sm:left-4 top-2 bottom-2 w-0.5 bg-gradient-to-b from-blush-300 via-lavender-300 to-gold-300"
          />

          <ol className="space-y-8">
            {MEMORIES.map((mem, idx) => (
              <motion.li
                key={mem.id}
                initial={{ opacity: 0, x: -12 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: idx * 0.05, duration: 0.45 }}
                className="relative"
              >
                <span
                  aria-hidden="true"
                  className="absolute -left-[22px] sm:-left-[30px] top-6 w-3.5 h-3.5 rounded-full bg-blush-400 border-2 border-white shadow"
                />
                <div className="paper-card rounded-[28px] overflow-hidden grid grid-cols-1 sm:grid-cols-12">
                  <button
                    type="button"
                    onClick={() => setSelected(mem)}
                    className="sm:col-span-5 aspect-[4/3] sm:aspect-auto overflow-hidden cursor-pointer group"
                    aria-label={`Zoom photo ${mem.title}`}
                  >
                    <SmartImage
                      src={mem.image}
                      alt={mem.title}
                      eager={idx < 2}
                      wrapperClassName="w-full h-full"
                      className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                    />
                  </button>
                  <div className="sm:col-span-7 p-6 flex flex-col justify-center">
                    <div className="flex flex-wrap items-center gap-2 text-xs text-blush-600 font-medium mb-2">
                      <span>{mem.dateLabel}</span>
                      <span>·</span>
                      <span className="inline-flex items-center gap-1 text-plum-700/75">
                        <MapPin className="w-3 h-3" />
                        {mem.location}
                      </span>
                    </div>
                    <h2 className="font-serif-display text-3xl font-semibold text-plum-900">
                      {mem.title}
                    </h2>
                    <p className="mt-2 text-sm text-plum-700/85 leading-relaxed">
                      {mem.caption}
                    </p>
                    <p className="mt-3 font-hand text-xl text-blush-600 leading-snug">
                      “{mem.handwrittenNote}”
                    </p>
                  </div>
                </div>
              </motion.li>
            ))}
          </ol>
        </div>
      )}

      {/* Zoomed Polaroid Lightbox Dialog */}
      <UniverseDialog
        open={Boolean(selected)}
        onClose={() => setSelected(null)}
        titleId="memory-dialog-title"
        maxWidthClass="max-w-3xl"
      >
        {selected && (
          <div className="grid grid-cols-1 md:grid-cols-12">
            <div className="md:col-span-7 bg-blush-50 flex items-center justify-center max-h-[75dvh] overflow-hidden">
              <SmartImage
                src={selected.image}
                alt={selected.title}
                eager
                priority="high"
                wrapperClassName="w-full h-full"
                className="w-full h-full object-cover object-top"
              />
            </div>
            <div className="md:col-span-5 p-6 sm:p-7 flex flex-col justify-center bg-ivory">
              <p className="text-[11px] uppercase tracking-[0.2em] font-semibold text-blush-600">
                {selected.dateLabel}
              </p>
              <h1
                id="memory-dialog-title"
                className="font-serif-display text-3xl font-semibold text-plum-900 mt-1"
              >
                {selected.title}
              </h1>
              <p className="mt-1 inline-flex items-center gap-1 text-xs text-plum-700/70">
                <MapPin className="w-3.5 h-3.5" />
                {selected.location}
              </p>
              <p className="mt-4 text-sm text-plum-700/90 leading-relaxed">
                {selected.caption}
              </p>
              <div className="mt-5 p-4 rounded-2xl paper-lined border border-blush-200/50">
                <p className="font-hand text-2xl text-blush-600 leading-snug">
                  “{selected.handwrittenNote}”
                </p>
              </div>
            </div>
          </div>
        )}
      </UniverseDialog>
    </div>
  );
};
