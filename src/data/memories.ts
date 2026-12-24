export interface MemoryItem {
  id: string;
  image: string;
  title: string;
  dateLabel: string;
  location: string;
  caption: string;
  handwrittenNote: string;
  tapeColor: string;
  initialPos: { x: number; y: number; rotate: number };
}

/**
 * Memory Garden photos!
 * All 9 photos are loaded from public/memories/ (copied from your pics/ folder).
 * Replace any image file or edit captions/dates below anytime.
 */
export const MEMORIES: MemoryItem[] = [
  {
    id: 'mem-mist-lake',
    image: './memories/02.jpeg',
    title: 'Kya dekh rahe he wahe pe ',
    dateLabel: 'Mountain Escape · Day 1',
    location: 'Misty Lake Overlook',
    caption: 'Half-hidden in fog, half-lost in peace — looking like a scene straight out of an indie film.',
    handwrittenNote:
      'I still love how calm you looked here. Like the mountains themselves paused just to keep you company for a minute.',
    tapeColor: 'rgba(217, 204, 245, 0.78)',
    initialPos: { x: 4, y: 6, rotate: -4 },
  },
  {
    id: 'mem-courtyard',
    image: './memories/03.jpeg',
    title: 'Aise lag raha waha se aake maregi ',
    dateLabel: 'Green Corner Memory',
    location: 'The Plant Terrace',
    caption: 'Purple sneakers, striped tee, and zero tolerance for anyone interrupting the vibe.',
    handwrittenNote:
      'Proof that you somehow turn the simplest balcony into a full editorial photoshoot without even trying.',
    tapeColor: 'rgba(247, 202, 219, 0.78)',
    initialPos: { x: 35, y: 3, rotate: 3 },
  },
  {
    id: 'mem-changu-cool',
    image: './memories/04.jpeg',
    title: 'Ekdum rowdy jaise hai ',
    dateLabel: 'High Altitude Adventure',
    location: 'Tsomgo / Changu Lake',
    caption: 'Featuring one very patient yak, crisp mountain air, and unbeatable sunglasses confidence.',
    handwrittenNote:
      'Legend says the yak only stayed calm because it recognized royalty standing right next to it.',
    tapeColor: 'rgba(247, 227, 181, 0.8)',
    initialPos: { x: 66, y: 8, rotate: -2.5 },
  },
  {
    id: 'mem-changu-pose',
    image: './memories/05.jpeg',
    title: 'Drama Queen ',
    dateLabel: '5 Seconds Later…',
    location: 'Tsomgo / Changu Lake',
    caption: 'When someone says "act natural" and you deliver pure cinematic comedy gold.',
    handwrittenNote:
      'This photo cures a bad day in literally 0.4 seconds. Never stop doing the dramatic chin tilt.',
    tapeColor: 'rgba(247, 202, 219, 0.78)',
    initialPos: { x: 11, y: 37, rotate: 4.5 },
  },
  {
    id: 'mem-mg-smile',
    image: './memories/06.jpeg',
    title: 'Hoor Jaise lag rahe ',
    dateLabel: 'Evening Magic',
    location: 'Hill Town Promenade',
    caption: 'Eyes shut, huge smile, floral dress catching every warm glow on the street.',
    handwrittenNote:
      'If happiness had a photograph, it would look just like this. Keep collecting nights that make you glow like that.',
    tapeColor: 'rgba(217, 204, 245, 0.78)',
    initialPos: { x: 42, y: 35, rotate: -3 },
  },
  {
    id: 'mem-evening-grace',
    image: './memories/07.jpeg',
    title: 'Coat on the Shoulders Era',
    dateLabel: 'Golden Night Out',
    location: 'The Oriental Corner',
    caption: 'Soft pink blossoms, dark coat draped effortlessly, looking straight out of a novel.',
    handwrittenNote:
      'Still wondering how you manage to be the funniest chaos gremlin AND the most graceful person in the room.',
    tapeColor: 'rgba(247, 227, 181, 0.8)',
    initialPos: { x: 70, y: 38, rotate: 3.2 },
  },
  {
    id: 'mem-rain-dance',
    image: './memories/08.jpeg',
    title: 'Bilkul ek Anime charcter jaise hai ',
    dateLabel: 'Meri fav Image ',
    location: 'Neon Rain Street',
    caption: 'Arms wide open under the drizzle while the whole street turned into liquid gold reflections.',
    handwrittenNote:
      'My favorite thing about you: when it starts to rain, everyone runs for cover — you look up and smile.',
    tapeColor: 'rgba(247, 202, 219, 0.8)',
    initialPos: { x: 6, y: 67, rotate: -2.2 },
  },
  {
    id: 'mem-twirl-blur',
    image: './memories/09.jpeg',
    title: 'Caught in Motion',
    dateLabel: 'Unscripted Favorite',
    location: 'Glowing Cobblestones',
    caption: 'A little blurry, completely alive — the exact kind of magic sharp cameras can never fake.',
    handwrittenNote:
      'This one feels like a memory happening in real time. Soft light, warm laughter, zero rush.',
    tapeColor: 'rgba(217, 204, 245, 0.8)',
    initialPos: { x: 38, y: 66, rotate: 2.8 },
  },
  {
    id: 'mem-temple-ribbon',
    image: './memories/10.jpeg',
    title: 'Looking for me nah ',
    dateLabel: 'Viewpoint Wishes',
    location: 'Red Ribbon Hilltop',
    caption: 'Blush sweater, bright yellow cap, framed by hundreds of crimson-and-gold wishes.',
    handwrittenNote:
      'If I could tie one wish right beside all those ribbons, it would be for your peace and laughter every single year.',
    tapeColor: 'rgba(247, 227, 181, 0.82)',
    initialPos: { x: 68, y: 67, rotate: -4 },
  },
];
