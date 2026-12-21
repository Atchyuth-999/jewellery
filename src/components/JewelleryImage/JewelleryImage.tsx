import { useState } from 'react';
import { Gem } from 'lucide-react';

interface JewelleryImageProps {
  src: string;
  alt: string;
  className?: string;
  loading?: 'lazy' | 'eager';
  fallbackTitle?: string;
}

export function JewelleryImage({
  src,
  alt,
  className = '',
  loading = 'lazy',
  fallbackTitle,
}: JewelleryImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError || !src) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-[#F8F4EC] text-[#3B3028] border border-[#3B3028]/10 p-6 text-center ${className}`}
      >
        <div className="w-12 h-12 rounded-full border border-[#D4AF37]/50 flex items-center justify-center mb-3 bg-[#FFFFFF]">
          <Gem className="w-5 h-5 text-[#8C6B3F]" />
        </div>
        <span className="text-xs tracking-[0.16em] uppercase text-[#8C6B3F] font-medium">
          Suvarna Atelier
        </span>
        {fallbackTitle && (
          <p className="text-sm font-medium text-[#3B3028] mt-1 max-w-[180px]">{fallbackTitle}</p>
        )}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
