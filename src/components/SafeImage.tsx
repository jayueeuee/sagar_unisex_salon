import { useState } from 'react';
import { Scissors } from 'lucide-react';

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackLabel?: string;
  loading?: 'lazy' | 'eager';
}

export function SafeImage({
  src,
  alt,
  className = '',
  fallbackLabel,
  loading = 'lazy',
}: SafeImageProps) {
  const [failed, setFailed] = useState(false);
  const isSafeSrc =
    typeof src === 'string' &&
    (src.startsWith('https://') || (src.startsWith('/') && !src.startsWith('//')));

  if (failed || !isSafeSrc) {
    return (
      <div
        className={`flex flex-col items-center justify-center gap-2 bg-gradient-to-br from-[#20201F] via-[#1C1B1B] to-[#083B5E]/40 text-[#D0C5AF] p-4 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <Scissors className="w-6 h-6 text-[#F2CA50]" aria-hidden="true" />
        <span className="font-['Lato'] text-xs tracking-wide text-[#D0C5AF]">
          {fallbackLabel || alt}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
