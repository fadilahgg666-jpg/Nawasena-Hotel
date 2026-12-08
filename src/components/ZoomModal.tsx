import React, { useEffect, useState } from 'react';
import { RotateCcw, X, ZoomIn, ZoomOut } from 'lucide-react';
import { Language } from '../types';
import { TRANSLATIONS } from '../data/translations';

interface ZoomModalProps {
  language: Language;
  imageSrc: string | null;
  title: string;
  subtitle?: string;
  onClose: () => void;
}

export const ZoomModal: React.FC<ZoomModalProps> = ({
  language,
  imageSrc,
  title,
  subtitle,
  onClose,
}) => {
  const [scale, setScale] = useState(1);
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const [dragging, setDragging] = useState(false);
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 });

  useEffect(() => {
    setScale(1);
    setOffset({ x: 0, y: 0 });
  }, [imageSrc]);

  if (!imageSrc) return null;
  const t = TRANSLATIONS[language];

  const handleZoomIn = () => setScale((s) => Math.min(3.2, Number((s + 0.6).toFixed(2))));
  const handleZoomOut = () => {
    setScale((s) => {
      const next = Math.max(1, Number((s - 0.6).toFixed(2)));
      if (next === 1) setOffset({ x: 0, y: 0 });
      return next;
    });
  };
  const handleReset = () => {
    setScale(1);
    setOffset({ x: 0, y: 0 });
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={title}
      className="fixed inset-0 z-50 flex flex-col bg-black/92 text-[#FAF8F3] backdrop-blur-sm"
    >
      {/* Top Controls Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#C5A059]/25 bg-[#121110] px-4 py-3 sm:px-6">
        <div>
          <p className="text-[11px] font-semibold tracking-wider text-[#D6B46C] uppercase">
            {t.zoom.title} · {Math.round(scale * 100)}%
          </p>
          <h3 className="font-serif text-xl font-medium text-[#FAF8F3] sm:text-2xl">
            {title}
          </h3>
          {subtitle && <p className="text-xs text-[#CFC6B8]">{subtitle}</p>}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={handleZoomOut}
            disabled={scale <= 1}
            className="inline-flex min-h-[40px] items-center gap-1.5 border border-[#C5A059]/35 px-3 py-1.5 text-xs font-medium text-[#FAF8F3] disabled:opacity-40 hover:border-[#D6B46C]"
          >
            <ZoomOut className="h-3.5 w-3.5" />
            <span>{t.zoom.zoomOut}</span>
          </button>

          <button
            type="button"
            onClick={handleZoomIn}
            disabled={scale >= 3.2}
            className="inline-flex min-h-[40px] items-center gap-1.5 border border-[#C5A059]/35 bg-[#C5A059] px-3 py-1.5 text-xs font-semibold text-[#121110] disabled:opacity-40 hover:bg-[#D6B46C]"
          >
            <ZoomIn className="h-3.5 w-3.5" />
            <span>{t.zoom.zoomIn}</span>
          </button>

          <button
            type="button"
            onClick={handleReset}
            className="inline-flex min-h-[40px] items-center gap-1.5 border border-white/15 px-3 py-1.5 text-xs font-medium text-[#E8DFCE] hover:border-[#D6B46C]"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>{t.zoom.reset}</span>
          </button>

          <button
            type="button"
            onClick={onClose}
            aria-label={t.suites.close}
            className="inline-flex min-h-[40px] min-w-[40px] items-center justify-center border border-white/20 text-[#FAF8F3] hover:border-[#D6B46C]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>
      </div>

      {/* Interactive Zoomable Viewport */}
      <div
        className={`relative flex flex-1 items-center justify-center overflow-hidden p-4 ${
          scale > 1 ? 'cursor-grab active:cursor-grabbing' : 'cursor-zoom-in'
        }`}
        onClick={() => {
          if (scale === 1) handleZoomIn();
        }}
        onPointerDown={(e) => {
          if (scale <= 1) return;
          setDragging(true);
          setDragStart({ x: e.clientX - offset.x, y: e.clientY - offset.y });
        }}
        onPointerMove={(e) => {
          if (!dragging || scale <= 1) return;
          setOffset({
            x: e.clientX - dragStart.x,
            y: e.clientY - dragStart.y,
          });
        }}
        onPointerUp={() => setDragging(false)}
        onPointerLeave={() => setDragging(false)}
      >
        <img
          src={imageSrc}
          alt={title}
          referrerPolicy="no-referrer"
          draggable={false}
          style={{
            transform: `translate3d(${offset.x}px, ${offset.y}px, 0) scale(${scale})`,
            transition: dragging ? 'none' : 'transform 180ms cubic-bezier(0.16, 1, 0.3, 1)',
          }}
          className="max-h-[82vh] max-w-[92vw] select-none object-contain"
        />
      </div>

      <div className="border-t border-white/10 bg-[#121110] px-4 py-2.5 text-center text-xs text-[#BFB5A4]">
        {t.zoom.dragHint}
      </div>
    </div>
  );
};
