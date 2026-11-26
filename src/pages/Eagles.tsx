import PageShell from '../components/PageShell';
import PhotoStory from '../components/PhotoStory';

const photos = [
  { src: '/images/eagles/me_brother_first_game.JPG', alt: 'Me and my brother at our first Eagles game', caption: "Me and my brother at our first game. I'm the one hidden by all the face paint." },
  { src: '/images/eagles/first-game.JPG', alt: 'Outside the stadium at my first game', caption: 'Outside the stadium at my first game. I was a huge Carson Wentz fan back then.' },
  { src: '/images/eagles/third-game.JPG', alt: 'Eagles vs. Raiders, Christmas 2017', caption: 'In the Sproles jersey at Eagles vs. Raiders on Christmas Day 2017, the game they clinched the NFC.' },
  { src: '/images/eagles/at_trolley.jpg', alt: 'Waiting for the trolley to the parade', caption: 'Waiting at the trolley stop on my way to the 2025 Super Bowl parade.' },
  { src: '/images/eagles/at_parade.png', alt: 'Super Bowl parade', caption: 'A good view of the parade, with the Art Museum, where they gave the speeches, in the background.' },
];

const Eagles = () => (
  <PageShell title="Philadelphia Eagles">
    <p className="mb-16">
      My whole family are Eagles fans, so it was only natural that I'd become one too. I've been to many games,
      almost all at the Linc, including two during their first Super Bowl run in 2017.
    </p>
    <PhotoStory photos={photos} />
  </PageShell>
);

export default Eagles;
