import { useState } from 'react';

interface ScrapbookImageProps {
  src: string;
  alt: string;
  className?: string;
  loading?: 'lazy' | 'eager';
  fetchPriority?: 'high' | 'low' | 'auto';
  width?: number;
  height?: number;
}

export function ScrapbookImage({
  src,
  alt,
  className = 'w-full h-48 object-cover',
  loading = 'lazy',
  fetchPriority = 'auto',
  width,
  height,
}: ScrapbookImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={`${className} bg-surface-container flex flex-col items-center justify-center p-4 text-center border border-outline-variant/60`}
        role="img"
        aria-label={alt}
      >
        <span className="material-symbols-outlined text-secondary text-3xl mb-1" aria-hidden="true">
          local_cafe
        </span>
        <span className="font-hand text-hand-md text-on-surface-variant">{alt}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      width={width}
      height={height}
      loading={loading}
      decoding="async"
      fetchPriority={fetchPriority}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
