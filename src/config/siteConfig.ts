/**
 * Central customization file for "A Little Universe for Isha"
 * Edit names, dates, music file path, and signatures here anytime!
 */
export const siteConfig = {
  recipientName: 'Isha',
  nickname: 'Ishu',
  senderName: 'Your Best Friend',
  title: 'A Little Universe for Isha',
  tagline: 'A little happiness, whenever you need it. ♡',

  // Annual birthday (month: 1–12, day: 1–31) — location-agnostic!
  birthdayMonth: 12,
  birthdayDay: 25,

  // Lock the entire website with the countdown screen until this exact date & time!
  // Uses IST (+05:30) for December 25, 2026 at 12:00 AM. Set to '' to unlock immediately.
  unlockAt: '2026-12-25T00:00:00+05:30',

  // Start date for the "365 Little Reasons to Smile" daily unlock cycle (YYYY-MM-DD)
  // Day 1 unlocks on this local calendar date; one new reason unlocks every day after.
  reasonsStartDate: '2026-12-25',

  // Optional custom audio URL! The easiest way is to simply drop any .mp3/.wav/.m4a
  // files into `src/data/music/` — they load automatically!
  // You can also put a direct URL here if preferred.
  customAudioUrl: '',

  openingNote:
    'In a world full of noise, you are the softest kind of magic. I built this quiet little corner of the internet so that whenever you want to smile, laugh, remember how bright you are, or just breathe — it is always here for you.',

  finalBirthdayTitle: 'May this year be your gentlest, brightest chapter yet.',
  finalBirthdayMessage:
    'You made a wish, and if I could add one more beside it, it would be this: that you always see yourself with the same warmth everyone lucky enough to know you does. Happy Birthday, Isha. Here is to more mountain mists, giggles in the rain, late-night stories, and 365 days of small joys.',

  developerSignature: {
    heading: 'Crafted in quiet starlight',
    note: 'Built pixel by pixel, blossom by blossom, with way too much coffee and a whole lot of gratitude that you exist in my timeline.',
    signoff: 'Always rooting for you — Your Best Friend ♡',
  },
} as const;
