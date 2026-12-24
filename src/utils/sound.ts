/**
 * Gentle Web Audio API music-box / celesta engine + subtle sparkle chimes.
 * Generates 3 dreamy original melodies locally with zero external dependencies.
 * Never autoplays without explicit user gesture.
 */

export interface MelodyTrack {
  id: string;
  title: string;
  subtitle: string;
  tempoMs: number;
  notes: { freq: number; dur: number; bass?: number }[];
}

// Note frequency helpers
const N: Record<string, number> = {
  C3: 130.81, D3: 146.83, E3: 164.81, F3: 174.61, G3: 196.0, A3: 220.0, B3: 246.94,
  C4: 261.63, D4: 293.66, E4: 329.63, F4: 349.23, G4: 392.0, A4: 440.0, B4: 493.88,
  C5: 523.25, D5: 587.33, E5: 659.25, F5: 698.46, G5: 783.99, A5: 880.0, B5: 987.77,
  C6: 1046.5, R: 0,
};

export const MELODY_TRACKS: MelodyTrack[] = [
  {
    id: 'starlight-lullaby',
    title: 'Starlight Music Box',
    subtitle: 'Soft twilight chimes',
    tempoMs: 520,
    notes: [
      { freq: N.E5, dur: 1, bass: N.C4 },
      { freq: N.G5, dur: 1 },
      { freq: N.C6, dur: 1.5, bass: N.G4 },
      { freq: N.B5, dur: 0.5 },
      { freq: N.A5, dur: 1, bass: N.F3 },
      { freq: N.G5, dur: 1 },
      { freq: N.E5, dur: 2, bass: N.C4 },
      { freq: N.D5, dur: 1, bass: N.G3 },
      { freq: N.F5, dur: 1 },
      { freq: N.A5, dur: 1.5, bass: N.D4 },
      { freq: N.G5, dur: 0.5 },
      { freq: N.F5, dur: 1, bass: N.G3 },
      { freq: N.E5, dur: 1 },
      { freq: N.D5, dur: 2, bass: N.G3 },
      { freq: N.E5, dur: 1, bass: N.A3 },
      { freq: N.A5, dur: 1 },
      { freq: N.G5, dur: 1, bass: N.E4 },
      { freq: N.F5, dur: 1 },
      { freq: N.E5, dur: 1, bass: N.F3 },
      { freq: N.D5, dur: 1 },
      { freq: N.C5, dur: 2, bass: N.C4 },
      { freq: N.G5, dur: 1, bass: N.C4 },
      { freq: N.F5, dur: 1 },
      { freq: N.E5, dur: 1, bass: N.A3 },
      { freq: N.D5, dur: 1 },
      { freq: N.C5, dur: 2, bass: N.C4 },
    ],
  },
  {
    id: 'cherry-blossom-waltz',
    title: 'Cherry Blossom Waltz',
    subtitle: 'Floating petal breeze',
    tempoMs: 470,
    notes: [
      { freq: N.G4, dur: 1, bass: N.G3 },
      { freq: N.B4, dur: 1 },
      { freq: N.D5, dur: 1 },
      { freq: N.G5, dur: 2, bass: N.B3 },
      { freq: N.F5, dur: 1 },
      { freq: N.E5, dur: 1, bass: N.C4 },
      { freq: N.D5, dur: 1 },
      { freq: N.C5, dur: 1 },
      { freq: N.B4, dur: 2, bass: N.G3 },
      { freq: N.R, dur: 1 },
      { freq: N.A4, dur: 1, bass: N.D3 },
      { freq: N.C5, dur: 1 },
      { freq: N.F5, dur: 1 },
      { freq: N.E5, dur: 2, bass: N.A3 },
      { freq: N.D5, dur: 1 },
      { freq: N.C5, dur: 1, bass: N.F3 },
      { freq: N.B4, dur: 1 },
      { freq: N.A4, dur: 1 },
      { freq: N.G4, dur: 3, bass: N.G3 },
    ],
  },
  {
    id: 'birthday-celesta',
    title: 'Candlelight Wish',
    subtitle: 'Sweet birthday theme',
    tempoMs: 480,
    notes: [
      { freq: N.G4, dur: 0.75, bass: N.C4 },
      { freq: N.G4, dur: 0.25 },
      { freq: N.A4, dur: 1, bass: N.E4 },
      { freq: N.G4, dur: 1 },
      { freq: N.C5, dur: 1, bass: N.G4 },
      { freq: N.B4, dur: 2, bass: N.G3 },
      { freq: N.G4, dur: 0.75, bass: N.G3 },
      { freq: N.G4, dur: 0.25 },
      { freq: N.A4, dur: 1, bass: N.D4 },
      { freq: N.G4, dur: 1 },
      { freq: N.D5, dur: 1, bass: N.B3 },
      { freq: N.C5, dur: 2, bass: N.C4 },
      { freq: N.G4, dur: 0.75, bass: N.C4 },
      { freq: N.G4, dur: 0.25 },
      { freq: N.G5, dur: 1, bass: N.E4 },
      { freq: N.E5, dur: 1 },
      { freq: N.C5, dur: 1, bass: N.F3 },
      { freq: N.B4, dur: 1 },
      { freq: N.A4, dur: 1.5, bass: N.F3 },
      { freq: N.F5, dur: 0.75, bass: N.G3 },
      { freq: N.F5, dur: 0.25 },
      { freq: N.E5, dur: 1, bass: N.C4 },
      { freq: N.C5, dur: 1 },
      { freq: N.D5, dur: 1, bass: N.G3 },
      { freq: N.C5, dur: 2.5, bass: N.C4 },
    ],
  },
];

let sharedCtx: AudioContext | null = null;

function getCtx(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  const AudioCtor =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!AudioCtor) return null;
  if (!sharedCtx) {
    sharedCtx = new AudioCtor();
  }
  if (sharedCtx.state === 'suspended') {
    sharedCtx.resume().catch(() => undefined);
  }
  return sharedCtx;
}

export function playChime(freq = 783.99, volume = 0.14): void {
  const ctx = getCtx();
  if (!ctx) return;
  const now = ctx.currentTime;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = 'sine';
  osc.frequency.setValueAtTime(freq, now);
  osc.frequency.exponentialRampToValueAtTime(freq * 1.005, now + 0.35);

  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.linearRampToValueAtTime(Math.max(0.001, volume), now + 0.015);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.9);

  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(now);
  osc.stop(now + 0.95);
}

export function playMusicBoxNote(freq: number, bass: number | undefined, volume: number, durSec: number): void {
  if (freq <= 0) return;
  const ctx = getCtx();
  if (!ctx) return;
  const now = ctx.currentTime;
  const master = Math.max(0.0001, volume * 0.16);

  // Main crystalline sine + subtle octave overtone
  const osc1 = ctx.createOscillator();
  const osc2 = ctx.createOscillator();
  const g = ctx.createGain();
  osc1.type = 'sine';
  osc1.frequency.setValueAtTime(freq, now);
  osc2.type = 'triangle';
  osc2.frequency.setValueAtTime(freq * 2, now);

  const g2 = ctx.createGain();
  g2.gain.setValueAtTime(0.14, now);

  g.gain.setValueAtTime(0.0001, now);
  g.gain.linearRampToValueAtTime(master, now + 0.02);
  g.gain.exponentialRampToValueAtTime(0.0001, now + Math.min(2.2, durSec * 1.85 + 0.55));

  osc1.connect(g);
  osc2.connect(g2);
  g2.connect(g);
  g.connect(ctx.destination);

  osc1.start(now);
  osc2.start(now);
  const stopAt = now + Math.min(2.3, durSec * 1.9 + 0.6);
  osc1.stop(stopAt);
  osc2.stop(stopAt);

  if (bass) {
    const bassOsc = ctx.createOscillator();
    const bassGain = ctx.createGain();
    bassOsc.type = 'sine';
    bassOsc.frequency.setValueAtTime(bass, now);
    bassGain.gain.setValueAtTime(0.0001, now);
    bassGain.gain.linearRampToValueAtTime(master * 0.42, now + 0.05);
    bassGain.gain.exponentialRampToValueAtTime(0.0001, now + Math.min(2.6, durSec * 2.1 + 0.8));
    bassOsc.connect(bassGain);
    bassGain.connect(ctx.destination);
    bassOsc.start(now);
    bassOsc.stop(now + 2.7);
  }
}

export function playSparkleChord(muted: boolean, volume: number): void {
  if (muted || volume <= 0) return;
  [523.25, 659.25, 783.99, 1046.5].forEach((f, idx) => {
    window.setTimeout(() => playChime(f, volume * 0.16), idx * 65);
  });
}

export function playSoftPop(muted: boolean, volume: number): void {
  if (muted || volume <= 0) return;
  playChime(659.25, volume * 0.11);
}
