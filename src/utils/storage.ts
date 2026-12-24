export function readStorage<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (raw === null) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export function writeStorage<T>(key: string, value: T): void {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore quota/private-mode storage errors gracefully
  }
}

export const STORAGE_KEYS = {
  openingSeen: 'isha_universe_opening_seen',
  favoriteReasons: 'isha_universe_fav_reasons',
  readReasons: 'isha_universe_read_reasons',
  bonusPreviewDays: 'isha_universe_preview_days',
  openedLetters: 'isha_universe_opened_letters',
  skyHopBest: 'isha_universe_skyhop_best',
  polaroidPositions: 'isha_universe_polaroid_pos',
  easterEggsFound: 'isha_universe_easter_eggs',
  candlesBlown: 'isha_universe_candles_blown',
  musicVolume: 'isha_universe_music_vol',
  musicMuted: 'isha_universe_music_muted',
  motionPaused: 'isha_universe_motion_paused',
} as const;
