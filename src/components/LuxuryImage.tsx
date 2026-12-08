import React, { useState } from 'react';
import { ZoomIn } from 'lucide-react';

interface LuxuryImageProps {
  src: string;
  alt: string;
  aspectRatio?: '16:9' | '4:3' | 'natural';
  className?: string;
  onZoom?: () => void;
  zoomLabel?: string;
  priority?: boolean;
}

export const LuxuryImage: React.FC<LuxuryImageProps> = ({
  src,
  alt,
  aspectRatio = '16:9',
  className = '',
  onZoom,
  zoomLabel,
  priority = false,
}) => {
  const [hasError, setHasError] = useState(false);

  const ratioClass =
    aspectRatio === '16:9'
      ? 'aspect-video'
      : aspectRatio === '4:3'
        ? 'aspect-[4/3]'
        : '';

  return (
    <div
      className={`relative overflow-hidden bg-[#181613] ${ratioClass} ${className}`}
    >
      {!hasError ? (
        <img
          src={src}
          alt={alt}
          loading={priority ? 'eager' : 'lazy'}
          referrerPolicy="no-referrer"
          onError={() => setHasError(true)}
          className={`w-full ${
            aspectRatio === 'natural' ? 'h-auto block' : 'h-full object-contain bg-[#121110]'
          }`}
        />
      ) : (
        <div className="flex h-full min-h-[220px] w-full flex-col items-center justify-center bg-gradient-to-br from-[#1C1915] via-[#26211A] to-[#121110] p-6 text-center">
          <span className="font-serif text-lg text-[#D6B46C]">{alt}</span>
          <span className="mt-1 text-xs text-[#E8DFCE]/70">Nawasena Hotel Jakarta</span>
        </div>
      )}

      {onZoom && !hasError && (
        <button
          type="button"
          onClick={onZoom}
          aria-label={zoomLabel || `Zoom ${alt}`}
          className="group absolute bottom-3 right-3 inline-flex min-h-[40px] items-center gap-2 border border-[#D6B46C]/50 bg-[#121110]/85 px-3.5 py-2 text-xs font-medium text-[#FAF8F3] backdrop-blur-sm transition-colors duration-200 hover:border-[#D6B46C] hover:bg-[#121110] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D6B46C]"
        >
          <ZoomIn className="h-3.5 w-3.5 text-[#D6B46C]" />
          <span className="whitespace-nowrap">{zoomLabel || 'Zoom'}</span>
        </button>
      )}
    </div>
  );
};
