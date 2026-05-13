import { base } from '$app/paths';

export type Flower = {
  id: number;
  src: string;
  title: string;
  date: string;
  mood: string;
  artist: string;
};

const songs = [
  { title: 'Unstable', artist: 'Justin Bieber feat. The Kid LAROI' },
  { title: '2 Much', artist: 'Justin Bieber' },
  { title: 'Lifetime', artist: 'Justin Bieber' },
  { title: 'Anyone', artist: 'Justin Bieber' },
  { title: 'At Least for Now', artist: 'Justin Bieber' },
  { title: 'Habitual', artist: 'Justin Bieber' },
  { title: 'King of My Heart', artist: 'Taylor Swift' },
  { title: 'Call It What You Want', artist: 'Taylor Swift' },
  { title: 'Dancing with Our Hands Tied', artist: 'Taylor Swift' },
  { title: 'Follow You', artist: 'Imagine Dragons' },
  { title: 'Paper Rings', artist: 'Taylor Swift' },
  { title: 'Afterglow', artist: 'Taylor Swift' },
  { title: 'Enchanted', artist: 'Taylor Swift' },
  { title: "They Don't Know About Us", artist: 'One Direction' },
  { title: 'Piece of You', artist: 'Shawn Mendes & Giveon' },
  { title: 'Favorite Girl', artist: 'Justin Bieber' },
  { title: 'One Time', artist: 'Justin Bieber' },
  { title: 'Common Denominator', artist: 'Justin Bieber' },
  { title: 'Die for You', artist: 'The Weeknd' },
  { title: 'Loved by You', artist: 'Justin Bieber feat. Burna Boy' },
  { title: 'Off My Face', artist: 'Justin Bieber' },
  { title: 'Peaches', artist: 'Justin Bieber feat. Daniel Caesar & Giveon' },
  { title: 'Ghost', artist: 'Justin Bieber' },
  { title: 'Lifetime', artist: 'Justin Bieber' },
  { title: 'As I Am', artist: 'Justin Bieber feat. Khalid' },
  { title: 'Deserve You', artist: 'Justin Bieber' },
  { title: 'Confirmation', artist: 'Justin Bieber' },
  { title: 'Fall', artist: 'Justin Bieber' },
  { title: 'Be Alright', artist: 'Justin Bieber' },
  { title: 'Die in Your Arms', artist: 'Justin Bieber' },
  { title: 'DEVOTION', artist: 'Justin Bieber' }
];

const lazyDateNotes = [
  'date goes here someday',
  'will date this later',
  'too lazy to timestamp',
  'future me problem',
  'date pending, obviously',
  'need to ask him',
  'soft launch, no date',
  'saved now, dated later',
  'romantic but unorganized',
  'one day i will know',
  'date lost to the plot',
  'memory first, date later',
  'currently guessing',
  'archive in progress',
  'not me forgetting',
  'will fix this eventually',
  'date tbd, love confirmed',
  'cute but undocumented',
  'chronology is hard',
  'let me be delusional',
  'timestamp coming soon-ish',
  'date unavailable, vibes intact',
  'i know the feeling',
  'not the exact day',
  'saved from camera roll',
  'calendar girl later',
  'pretty sure it was love',
  'some day, some bouquet',
  'need a better archive',
  'posting first, sorting later'
];

const flowerCount = 35;

export const flowers: Flower[] = Array.from({ length: flowerCount }, (_, index) => ({
  id: index + 1,
  src: `${base}/pics/flower-${String(index + 1).padStart(2, '0')}.jpg`,
  title: songs[index % songs.length].title,
  date: lazyDateNotes[index % lazyDateNotes.length],
  mood: songs[index % songs.length].artist,
  artist: songs[index % songs.length].artist
}));
