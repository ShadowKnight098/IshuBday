import { siteConfig } from '../config/siteConfig';
import { MELODY_TRACKS } from '../utils/sound';

export interface MusicTrack {
  id: string;
  title: string;
  subtitle: string;
  kind: 'file' | 'synth';
  url?: string;
  synthIndex?: number;
}

/**
 * Automatically loads EVERY audio file placed inside `src/data/music/`!
 * Supported formats: .mp3, .mpeg, .mpg, .wav, .ogg, .opus, .m4a, .mp4, .flac, .aac, .webm
 *
 * Just drop your song files into `src/data/music/` (e.g. `perfect.mp3` or
 * `01-our-song.mp3`) — they will automatically appear in the music player!
 */
const discoveredAudio = import.meta.glob<string>(
  './music/*.{mp3,MP3,mpeg,MPEG,mpg,MPG,wav,WAV,ogg,OGG,opus,OPUS,m4a,M4A,mp4,MP4,flac,FLAC,aac,AAC,webm,WEBM}',
  { eager: true, import: 'default' }
);

function formatTrackTitle(filePath: string): string {
  const fileName = filePath.split('/').pop() ?? filePath;
  const withoutExt = fileName.replace(/\.[^.]+$/, '');
  const withoutLeadNum = withoutExt.replace(/^\d+[\s._-]+/, '');
  const spaced = (withoutLeadNum || withoutExt).replace(/[-_]+/g, ' ').trim();
  return spaced.replace(/\b\w/g, (ch) => ch.toUpperCase());
}

const fileTracks: MusicTrack[] = Object.entries(discoveredAudio)
  .sort(([a], [b]) => a.localeCompare(b))
  .map(([path, url], index) => ({
    id: `local-${index}-${path}`,
    title: formatTrackTitle(path),
    subtitle: 'Added in src/data/music/',
    kind: 'file' as const,
    url,
  }));

// If a custom audio URL is explicitly set in siteConfig.ts, include it too
if (siteConfig.customAudioUrl) {
  fileTracks.unshift({
    id: 'config-custom-audio',
    title: 'Birthday Song',
    subtitle: 'Custom audio track',
    kind: 'file',
    url: siteConfig.customAudioUrl,
  });
}

const synthTracks: MusicTrack[] = MELODY_TRACKS.map((track, idx) => ({
  id: track.id,
  title: track.title,
  subtitle: track.subtitle,
  kind: 'synth',
  synthIndex: idx,
}));

export const HAS_USER_MUSIC_FILES = fileTracks.length > 0;

/**
 * Uses your real songs from `src/data/music/` whenever present;
 * falls back to the 3 built-in music-box melodies while the folder is empty.
 */
export const MUSIC_TRACKS: MusicTrack[] = HAS_USER_MUSIC_FILES ? fileTracks : synthTracks;
