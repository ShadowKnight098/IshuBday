export interface LetterItem {
  id: string;
  label: string;
  title: string;
  subtitle: string;
  sealColor: string;
  envelopeTint: string;
  ribbonColor: string;
  dateTag: string;
  salutation: string;
  paragraphs: string[];
  signoff: string;
  postscript: string;
}

/**
 * Editable "Letters for You" collection.
 * Replace any placeholder paragraph with your own personal words anytime!
 */
export const LETTERS: LetterItem[] = [
  {
    id: 'letter-sad',
    label: 'My personal Letter for you ',
    title: 'Open karde darling ',
    subtitle: 'Ek baar openn kar',
    sealColor: '#b792e8',
    envelopeTint: 'linear-gradient(155deg, #f6f1fd 0%, #eadffa 100%)',
    ribbonColor: '#bfa4eb',
    dateTag: 'Whenever you need comfort',
    salutation: 'Dearest Isha,',
    paragraphs: [
      "'ishuuuuuuuu , tu kyu itne hot and goood person hai yr , merko nah tu sidha pasand aye hai and i really wanna propose you but nah i can't do that  ",
      "because i am having you only where i can talk openly without being judge and upar se mein tera type nhi ho so its fine and i wont propose ok so fikar nako kar . ",
      " and woh bhadwe ke bara mein soch na band karde and life ko enjoy kar re and one promise from meri job lag gayi terko milne pakka aunga and pata nhi kyu tu merko kaafi pasand ate hai and bakwaas karte ja mein suntha jaunga and merko koi problem nhi hai tere bakwas se  thanks you jaaanuuuu and love you yr ",
    ],
    signoff: 'Sending you the biggest, quietest hug,',
    postscript: 'Tq jaanu for being with me',
  },
];
