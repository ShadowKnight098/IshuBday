import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Music,
  Pause,
  Play,
  SkipBack,
  SkipForward,
  Volume2,
  VolumeX,
  ChevronDown,
} from 'lucide-react';
import { HAS_USER_MUSIC_FILES, MUSIC_TRACKS } from '../data/music';
import { MELODY_TRACKS, playMusicBoxNote } from '../utils/sound';

function getAudioMimeType(title: string, url?: string): string | undefined {
  const lower = `${url ?? ''} ${title}`.toLowerCase();
  if (lower.includes('.mpeg') || lower.includes('.mpg') || lower.includes('.mp3')) return 'audio/mpeg';
  if (lower.includes('.m4a') || lower.includes('.mp4')) return 'audio/mp4';
  if (lower.includes('.wav')) return 'audio/wav';
  if (lower.includes('.ogg') || lower.includes('.opus')) return 'audio/ogg';
  if (lower.includes('.flac')) return 'audio/flac';
  if (lower.includes('.webm')) return 'audio/webm';
  return undefined;
}

interface MusicPlayerProps {
  volume: number;
  muted: boolean;
  onVolumeChange: (v: number) => void;
  onToggleMute: () => void;
}

export const MusicPlayer: React.FC<MusicPlayerProps> = ({
  volume,
  muted,
  onVolumeChange,
  onToggleMute,
}) => {
  const [expanded, setExpanded] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [trackIndex, setTrackIndex] = useState(0);
  const timerRef = useRef<number | null>(null);
  const noteIdxRef = useRef(0);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const safeIndex = trackIndex % MUSIC_TRACKS.length;
  const track = MUSIC_TRACKS[safeIndex];
  const isFileTrack = track.kind === 'file' && Boolean(track.url);

  // Sync volume/mute on HTML5 <audio>
  useEffect(() => {
    if (!audioRef.current) return;
    audioRef.current.volume = muted ? 0 : volume;
    audioRef.current.muted = muted;
  }, [muted, volume, safeIndex]);

  // Sync HTML5 <audio> source reload when switching tracks
  useEffect(() => {
    if (!isFileTrack || !audioRef.current) return;
    audioRef.current.load();
    audioRef.current.volume = muted ? 0 : volume;
    audioRef.current.muted = muted;
    if (playing) {
      audioRef.current.play().catch(() => setPlaying(false));
    }
  }, [isFileTrack, track.url]);

  // Handle playback for real audio files OR built-in music-box fallback
  useEffect(() => {
    if (isFileTrack) {
      if (timerRef.current) window.clearTimeout(timerRef.current);
      const audio = audioRef.current;
      if (!audio) return;
      if (playing) {
        audio.play().catch(() => setPlaying(false));
      } else {
        audio.pause();
      }
      return;
    }

    // Stop HTML5 audio if switching to synth
    audioRef.current?.pause();

    if (!playing) {
      if (timerRef.current) window.clearTimeout(timerRef.current);
      return;
    }

    const melody = MELODY_TRACKS[track.synthIndex ?? 0];
    if (!melody) return;

    let cancelled = false;
    const scheduleNext = () => {
      if (cancelled) return;
      const notes = melody.notes;
      const current = notes[noteIdxRef.current % notes.length];
      noteIdxRef.current = (noteIdxRef.current + 1) % notes.length;

      const durSec = (melody.tempoMs * current.dur) / 1000;
      if (!muted && volume > 0) {
        playMusicBoxNote(current.freq, current.bass, volume, durSec);
      }

      timerRef.current = window.setTimeout(scheduleNext, melody.tempoMs * current.dur);
    };

    scheduleNext();

    return () => {
      cancelled = true;
      if (timerRef.current) window.clearTimeout(timerRef.current);
    };
  }, [isFileTrack, playing, track, muted, volume]);

  const handleNextTrack = () => {
    noteIdxRef.current = 0;
    setTrackIndex((i) => (i + 1) % MUSIC_TRACKS.length);
  };

  const handlePrevTrack = () => {
    noteIdxRef.current = 0;
    setTrackIndex((i) => (i - 1 + MUSIC_TRACKS.length) % MUSIC_TRACKS.length);
  };

  return (
    <div className="fixed bottom-4 right-4 z-[60] flex flex-col items-end">
      {isFileTrack && (
        <audio
          key={track.id}
          ref={audioRef}
          preload="none"
          loop={MUSIC_TRACKS.length === 1}
          onEnded={() => {
            if (MUSIC_TRACKS.length > 1) {
              handleNextTrack();
            }
          }}
        >
          <source src={track.url} type={getAudioMimeType(track.title, track.url)} />
        </audio>
      )}

      <AnimatePresence>
        {expanded && (
          <motion.div
            initial={{ opacity: 0, y: 12, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.94 }}
            transition={{ duration: 0.22 }}
            className="mb-2.5 w-76 glass-surface rounded-3xl p-4"
          >
            <div className="flex items-start justify-between gap-2 mb-3">
              <div className="flex items-center gap-2.5 min-w-0">
                <div
                  className={`w-10 h-10 rounded-2xl flex items-center justify-center shrink-0 ${
                    playing
                      ? 'bg-gradient-to-br from-blush-300 to-lavender-300 text-white'
                      : 'bg-blush-100 text-blush-500'
                  }`}
                >
                  <Music className="w-4 h-4" />
                </div>
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-plum-900 truncate">
                    {track.title}
                  </p>
                  <p className="text-xs text-plum-700/75 truncate">
                    {track.subtitle}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setExpanded(false)}
                aria-label="Collapse music player"
                className="w-7 h-7 rounded-full flex items-center justify-center text-plum-700/70 hover:bg-blush-100 cursor-pointer"
              >
                <ChevronDown className="w-4 h-4" />
              </button>
            </div>

            <div className="flex items-center justify-between gap-2 mb-3">
              <div className="flex items-center gap-1.5">
                {MUSIC_TRACKS.length > 1 && (
                  <button
                    type="button"
                    onClick={handlePrevTrack}
                    aria-label="Previous track"
                    title="Previous track"
                    className="w-8 h-8 rounded-full flex items-center justify-center bg-white/75 border border-blush-200/70 text-plum-800 hover:bg-blush-50 cursor-pointer"
                  >
                    <SkipBack className="w-3.5 h-3.5" />
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => setPlaying((p) => !p)}
                  aria-label={playing ? 'Pause music' : 'Play music'}
                  className="inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-semibold text-white cursor-pointer transition-transform hover:scale-105"
                  style={{
                    background: 'linear-gradient(135deg, #c85882 0%, #8f6cc9 100%)',
                  }}
                >
                  {playing ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                  {playing ? 'Pause' : 'Play'}
                </button>
                {MUSIC_TRACKS.length > 1 && (
                  <button
                    type="button"
                    onClick={handleNextTrack}
                    aria-label="Next track"
                    title="Next track"
                    className="inline-flex items-center gap-1 rounded-full px-3 py-1.5 text-xs font-semibold bg-white/85 border border-blush-200/80 text-plum-800 hover:bg-blush-50 cursor-pointer transition-colors"
                  >
                    <span>Next</span>
                    <SkipForward className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>

              <button
                type="button"
                onClick={onToggleMute}
                aria-label={muted ? 'Unmute music' : 'Mute music'}
                className="w-8 h-8 rounded-full flex items-center justify-center bg-white/75 border border-blush-200/70 text-plum-800 hover:bg-blush-50 cursor-pointer"
              >
                {muted || volume === 0 ? (
                  <VolumeX className="w-3.5 h-3.5 text-blush-500" />
                ) : (
                  <Volume2 className="w-3.5 h-3.5" />
                )}
              </button>
            </div>

            <div className="flex items-center gap-2.5">
              <label htmlFor="music-vol" className="text-[11px] font-medium text-plum-700/80">
                Vol
              </label>
              <input
                id="music-vol"
                type="range"
                min={0}
                max={1}
                step={0.05}
                value={muted ? 0 : volume}
                onChange={(e) => onVolumeChange(parseFloat(e.target.value))}
                className="universe-slider flex-1"
              />
              <span className="text-[11px] tabular-nums text-plum-700/75 w-8 text-right">
                {muted ? '0%' : `${Math.round(volume * 100)}%`}
              </span>
            </div>

            {/* Track list when multiple tracks exist */}
            {MUSIC_TRACKS.length > 1 && (
              <div className="mt-3 pt-2.5 border-t border-blush-100">
                <div className="flex items-center justify-between mb-1.5 px-1">
                  <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-plum-700/65">
                    Playlist · {MUSIC_TRACKS.length} tracks
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      handleNextTrack();
                      setPlaying(true);
                    }}
                    className="inline-flex items-center gap-1 text-[11px] font-semibold text-blush-600 hover:text-blush-500 cursor-pointer"
                  >
                    Play next <SkipForward className="w-3 h-3" />
                  </button>
                </div>
                <ul className="space-y-1 max-h-32 overflow-y-auto">
                  {MUSIC_TRACKS.map((t, idx) => {
                    const active = idx === safeIndex;
                    const isUpNext = idx === (safeIndex + 1) % MUSIC_TRACKS.length;
                    return (
                      <li key={t.id}>
                        <button
                          type="button"
                          onClick={() => {
                            noteIdxRef.current = 0;
                            setTrackIndex(idx);
                            setPlaying(true);
                          }}
                          className={`w-full text-left px-2.5 py-1.5 rounded-xl text-xs flex items-center justify-between gap-2 transition-colors cursor-pointer ${
                            active
                              ? 'bg-blush-100/90 text-blush-600 font-semibold'
                              : 'text-plum-700/80 hover:bg-white/70'
                          }`}
                        >
                          <span className="truncate">
                            {idx + 1}. {t.title}
                          </span>
                          {active ? (
                            <span className="text-[10px] font-semibold shrink-0">
                              {playing ? 'Playing' : 'Selected'}
                            </span>
                          ) : isUpNext ? (
                            <span className="text-[10px] text-plum-700/55 shrink-0">Next</span>
                          ) : null}
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </div>
            )}

            {!HAS_USER_MUSIC_FILES && (
              <p className="mt-2.5 text-[10px] text-plum-700/60 leading-snug">
                Built-in music box playing. Drop MP3/WAV/M4A files into <code>src/data/music/</code> to play your own songs automatically!
              </p>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Compact floating pill */}
      <div className="glass-surface rounded-full pl-2 pr-2 py-1.5 flex items-center gap-1.5">
        <button
          type="button"
          onClick={() => setPlaying((p) => !p)}
          aria-label={playing ? 'Pause background music' : 'Play background music'}
          className="w-8 h-8 rounded-full flex items-center justify-center text-white cursor-pointer transition-transform hover:scale-105"
          style={{
            background: 'linear-gradient(135deg, #d1628c 0%, #9471cf 100%)',
          }}
        >
          {playing ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5 ml-0.5" />}
        </button>

        <button
          type="button"
          onClick={() => setExpanded((e) => !e)}
          aria-expanded={expanded}
          className="flex items-center gap-1.5 px-1 text-xs font-medium text-plum-800 hover:text-blush-600 cursor-pointer"
        >
          <span className="hidden sm:inline max-w-[125px] truncate">{track.title}</span>
          <span className="sm:hidden">Music</span>
        </button>

        {MUSIC_TRACKS.length > 1 && (
          <button
            type="button"
            onClick={handleNextTrack}
            aria-label="Next track"
            title={`Next: ${MUSIC_TRACKS[(safeIndex + 1) % MUSIC_TRACKS.length].title}`}
            className="w-7 h-7 rounded-full flex items-center justify-center text-plum-700 hover:bg-blush-100 hover:text-blush-600 transition-colors cursor-pointer"
          >
            <SkipForward className="w-3.5 h-3.5" />
          </button>
        )}
      </div>
    </div>
  );
};
