import { KeyboardEvent, TouchEvent, useRef, useState } from 'react';

export interface Slide {
  src: string;
  alt: string;
}

// One photo at a time with ← / → controls. Also works with the keyboard's arrow
// keys (once the slideshow is focused) and by swiping on phones. Wraps around.
const Slideshow = ({ slides }: { slides: Slide[] }) => {
  const [index, setIndex] = useState(0);
  const touchStartX = useRef<number | null>(null);
  const count = slides.length;

  const go = (step: number) => setIndex((i) => (i + step + count) % count);

  const onKeyDown = (e: KeyboardEvent) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      go(-1);
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      go(1);
    }
  };

  const onTouchStart = (e: TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const onTouchEnd = (e: TouchEvent) => {
    if (touchStartX.current === null) return;
    const dx = e.changedTouches[0].clientX - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(dx) > 40) go(dx < 0 ? 1 : -1);
  };

  // The current photo and its neighbors load right away so flipping feels instant;
  // the rest load only when reached.
  const isNear = (i: number) => {
    const d = Math.abs(i - index);
    return d <= 1 || d === count - 1;
  };

  return (
    <figure
      className="slideshow"
      role="region"
      aria-roledescription="carousel"
      aria-label="Photos"
      tabIndex={0}
      onKeyDown={onKeyDown}
    >
      <div className="slideshow-stage" onTouchStart={onTouchStart} onTouchEnd={onTouchEnd}>
        {slides.map((s, i) => (
          <img
            key={s.src}
            src={s.src}
            alt={s.alt}
            hidden={i !== index}
            loading={isNear(i) ? 'eager' : 'lazy'}
          />
        ))}
      </div>
      <figcaption className="slideshow-controls">
        <button type="button" onClick={() => go(-1)} aria-label="Previous photo">
          ←
        </button>
        <span aria-live="polite">
          {index + 1} / {count}
        </span>
        <button type="button" onClick={() => go(1)} aria-label="Next photo">
          →
        </button>
      </figcaption>
    </figure>
  );
};

export default Slideshow;
