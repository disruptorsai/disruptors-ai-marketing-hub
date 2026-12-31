/**
 * Card-sized gallery image. AVIF first, then WebP. Never used as a hero/LCP asset.
 */
export default function GalleryPicture({
  name,
  alt = '',
  width = 800,
  height = 450,
  className = '',
  sizes = '(min-width: 1024px) 360px, (min-width: 640px) 50vw, 100vw',
}) {
  const base = `/images/video-production/${name}`;
  return (
    <picture>
      <source
        type="image/avif"
        srcSet={`${base}-480.avif 480w, ${base}-800.avif 800w`}
        sizes={sizes}
      />
      <source
        type="image/webp"
        srcSet={`${base}-480.webp 480w, ${base}-800.webp 800w`}
        sizes={sizes}
      />
      <img
        src={`${base}-800.webp`}
        alt={alt}
        width={width}
        height={height}
        loading="lazy"
        decoding="async"
        fetchPriority="low"
        className={className}
      />
    </picture>
  );
}
