/** WebP sibling path for raster images (generated via npm run optimize:images). */
function webpSrc(src) {
  return src.replace(/\.(png|jpe?g)$/i, '.webp');
}

/**
 * Responsive image with optional WebP source. Falls back to `src` when WebP is absent.
 */
export default function OptimizedImage({
  src,
  alt,
  className = '',
  loading = 'lazy',
  fetchPriority,
  decoding = 'async',
  sizes,
  width,
  height,
}) {
  const isRaster = /\.(png|jpe?g)$/i.test(src);

  if (!isRaster) {
    return (
      <img
        src={src}
        alt={alt}
        className={className}
        loading={loading}
        fetchPriority={fetchPriority}
        decoding={decoding}
        sizes={sizes}
        width={width}
        height={height}
      />
    );
  }

  return (
    <picture>
      <source srcSet={webpSrc(src)} type="image/webp" />
      <img
        src={src}
        alt={alt}
        className={className}
        loading={loading}
        fetchPriority={fetchPriority}
        decoding={decoding}
        sizes={sizes}
        width={width}
        height={height}
      />
    </picture>
  );
}
