import { Navigate, useParams } from 'react-router-dom';
import PageShell from '../components/PageShell';
import Slideshow from '../components/Slideshow';
import { writing } from '../content/writing';

// ![description](/images/photo.jpg)
const PHOTO_LINE = /^!\[(.*)\]\((\S+)\)$/;

const formatDate = (iso: string) =>
  new Date(`${iso}T00:00:00`).toLocaleDateString('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  });

// One piece of writing, at /writing/<slug>.
const Piece = () => {
  const { slug } = useParams();
  const piece = writing.find((w) => w.slug === slug);

  if (!piece) return <Navigate to="/writing" replace />;

  // Blocks are separated by blank lines:
  //   "# Heading"                       -> section heading
  //   ![description](/images/photo.jpg) -> a photo
  //   several photo lines in one block   -> a slideshow
  //   anything else                      -> a paragraph
  const blocks = piece.body
    .split(/\n\s*\n/)
    .map((b) => b.trim())
    .filter(Boolean);

  const renderBlock = (b: string, i: number) => {
    if (b.startsWith('# ')) return <h2 key={i}>{b.slice(2).trim()}</h2>;

    const photos = b.split('\n').map((line) => line.trim().match(PHOTO_LINE));
    if (photos.every((m) => m !== null)) {
      const slides = photos.map((m) => ({ alt: m![1], src: m![2] }));
      if (slides.length > 1) return <Slideshow key={i} slides={slides} />;
      return (
        <figure key={i}>
          <img src={slides[0].src} alt={slides[0].alt} loading="lazy" />
        </figure>
      );
    }

    return <p key={i}>{b}</p>;
  };

  return (
    <PageShell title={piece.title} back={{ to: '/writing', label: 'Writing' }}>
      <article>
        {piece.date && (
          <p className="muted">
            <time dateTime={piece.date}>{formatDate(piece.date)}</time>
          </p>
        )}
        {blocks.length === 0 ? (
          <p className="muted">Coming soon.</p>
        ) : (
          blocks.map(renderBlock)
        )}
      </article>
    </PageShell>
  );
};

export default Piece;
