import PageShell from '../components/PageShell';
import PhotoStory from '../components/PhotoStory';

const places = [
  'Sequoia National Park, CA',
  'Red Rock National Park, CA',
  'Mount Pinos, CA',
  'Yosemite National Park, CA',
  'Redwood National Park, CA',
  'Joshua Tree National Park, CA',
  'Zion National Park, UT',
  'Rocky Mountain National Park, CO',
];

const photos = [
  { src: '/images/hiking/yosemite.jpg', alt: 'Yosemite National Park', caption: 'The view entering Yosemite National Park. By far my favorite experience in nature.' },
  { src: '/images/hiking/zion.jpg', alt: 'Angels Landing, Zion', caption: 'The top of Angels Landing in Zion National Park.' },
  { src: '/images/hiking/mtpinos.jpg', alt: 'Mt. Pinos', caption: 'Mt. Pinos, a hike less than an hour away from Bakersfield.' },
  { src: '/images/hiking/rockymountains.jpg', alt: 'Rocky Mountain National Park', caption: 'Rocky Mountain National Park. It was my dream to hike here!' },
  { src: '/images/hiking/manitouincline.jpg', alt: 'Manitou Incline', caption: 'The Manitou Incline, a 2,011 ft climb in less than a mile in Colorado Springs.' },
  { src: '/images/hiking/hotspring.jpg', alt: 'Hot spring in Colorado', caption: 'A hot spring we found off the highway on our way to Colorado.' },
];

const Hiking = () => (
  <PageShell title="Hiking">
    <p className="mb-10">
      I've always liked being outside. It's one reason I ran track and cross country in high school. As I got
      older, I started hiking with friends, including a road trip from California to Colorado.
    </p>

    <h2 className="label mb-4">Places I've hiked</h2>
    <ul className="grid sm:grid-cols-2 gap-x-6 gap-y-1 text-[15px] mb-16">
      {places.map((p) => <li key={p}>{p}</li>)}
    </ul>

    <PhotoStory photos={photos} />
  </PageShell>
);

export default Hiking;
