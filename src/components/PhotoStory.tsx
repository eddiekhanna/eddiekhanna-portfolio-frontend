interface Photo {
  src: string;
  alt: string;
  caption: string;
}

const PhotoStory = ({ photos }: { photos: Photo[] }) => (
  <div className="space-y-12">
    {photos.map((p) => (
      <figure key={p.src}>
        <img src={p.src} alt={p.alt} loading="lazy" className="w-full rounded-md bg-line" />
        <figcaption className="mt-3 text-sm text-muted">{p.caption}</figcaption>
      </figure>
    ))}
  </div>
);

export default PhotoStory;
