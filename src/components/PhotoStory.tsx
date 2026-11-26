interface Photo {
  src: string;
  alt: string;
  caption: string;
}

const PhotoStory = ({ photos }: { photos: Photo[] }) => (
  <>
    {photos.map((p) => (
      <figure key={p.src}>
        <img src={p.src} alt={p.alt} loading="lazy" />
        <figcaption>{p.caption}</figcaption>
      </figure>
    ))}
  </>
);

export default PhotoStory;
