import DecorativeHeroVideo from '@/components/shared/DecorativeHeroVideo';

/**
 * Full-page decorative background. Poster paints first. Desktop may play a
 * muted loop. Phones, Save-Data, and reduced-motion visitors keep the still.
 */
export default function PageAtmosphere({ src, poster }) {
  if (!src && !poster) return null;

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      <DecorativeHeroVideo
        src={src}
        poster={poster}
        className="h-full w-full object-cover opacity-[0.42] grayscale-[.28] contrast-105"
      />
      <div
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(180deg, rgba(8,10,13,.68) 0%, rgba(8,10,13,.84) 48%, rgba(8,10,13,.92) 100%)',
        }}
      />
    </div>
  );
}
