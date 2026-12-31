import React from 'react';
import {
  generateSupabaseSrcSet,
  isSupabaseStorageUrl,
  optimizeSupabaseImage,
} from '@/utils/supabase-media-optimizer';

const LOCAL_RASTER = /\.(png|jpe?g|webp)$/i;

function replaceExt(src, ext) {
  return src.replace(/\.(png|jpe?g|webp|avif)$/i, ext);
}

function variant480(src, ext) {
  return src.replace(/\.(png|jpe?g|webp|avif)$/i, `-480${ext}`);
}

/**
 * Local raster images: AVIF and WebP first, original as fallback.
 * Width and height stay on the img so the box is reserved before load.
 * picture uses display:contents so existing img layout classes still apply.
 */
export default function ResponsivePicture({
  src,
  alt = '',
  width,
  height,
  className = '',
  loading = 'lazy',
  fetchPriority,
  decoding = 'async',
  sizes = '100vw',
  style,
  ...props
}) {
  if (!src) return null;

  const isLocal = src.startsWith('/') && LOCAL_RASTER.test(src.split('?')[0]);
  if (!isLocal && isSupabaseStorageUrl(src)) {
    const imgWidth = Number(width) || 800;
    const webp = optimizeSupabaseImage(src, { width: imgWidth, height: Number(height) || undefined, quality: 74, format: 'webp' });
    const avif = optimizeSupabaseImage(src, { width: imgWidth, height: Number(height) || undefined, quality: 68, format: 'avif' });
    const webpSet = generateSupabaseSrcSet(src, [480, 800, imgWidth].filter((v, i, a) => a.indexOf(v) === i), { quality: 74, format: 'webp' });
    const avifSet = generateSupabaseSrcSet(src, [480, 800, imgWidth].filter((v, i, a) => a.indexOf(v) === i), { quality: 68, format: 'avif' });
    return (
      <picture className="contents">
        <source type="image/avif" srcSet={avifSet || avif} sizes={sizes} />
        <source type="image/webp" srcSet={webpSet || webp} sizes={sizes} />
        <img
          src={webp}
          alt={alt}
          width={width}
          height={height}
          loading={loading}
          decoding={decoding}
          fetchPriority={fetchPriority}
          className={className}
          style={style}
          {...props}
        />
      </picture>
    );
  }
  if (!isLocal) {
    return (
      <img
        src={src}
        alt={alt}
        width={width}
        height={height}
        loading={loading}
        decoding={decoding}
        fetchPriority={fetchPriority}
        className={className}
        style={style}
        {...props}
      />
    );
  }

  const clean = src.split('?')[0];
  const avif = replaceExt(clean, '.avif');
  const webp = replaceExt(clean, '.webp');
  const avif480 = variant480(clean, '.avif');
  const webp480 = variant480(clean, '.webp');
  const imgWidth = Number(width) || 0;
  const useSrcSet = imgWidth >= 480;

  return (
    <picture className="contents">
      <source
        type="image/avif"
        srcSet={useSrcSet ? `${avif480} 480w, ${avif} ${imgWidth}w` : avif}
        sizes={useSrcSet ? sizes : undefined}
      />
      {(webp !== clean || useSrcSet) && (
        <source
          type="image/webp"
          srcSet={useSrcSet ? `${webp480} 480w, ${webp} ${imgWidth}w` : webp}
          sizes={useSrcSet ? sizes : undefined}
        />
      )}
      <img
        src={src}
        alt={alt}
        width={width}
        height={height}
        loading={loading}
        decoding={decoding}
        fetchPriority={fetchPriority}
        className={className}
        style={style}
        {...props}
      />
    </picture>
  );
}
