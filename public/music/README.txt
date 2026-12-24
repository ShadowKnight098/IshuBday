Place your licensed audio file here as `birthday-song.mp3` (for example),
then open `src/config/siteConfig.ts` and set:

  customAudioUrl: '/music/birthday-song.mp3',

When `customAudioUrl` is empty, the site plays 3 built-in dreamy music-box
melodies generated softly with the Web Audio API (no external audio required).
