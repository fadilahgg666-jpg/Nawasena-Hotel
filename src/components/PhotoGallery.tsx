import React, { useState } from 'react';
import { Language } from '../types';
import { TRANSLATIONS } from '../data/translations';
import { GALLERY_ITEMS } from '../data/hotelData';
import { LuxuryImage } from './LuxuryImage';

interface PhotoGalleryProps {
  language: Language;
  onZoomImage: (src: string, title: string, subtitle?: string) => void;
}

export const PhotoGallery: React.FC<PhotoGalleryProps> = ({
  language,
  onZoomImage,
}) => {
  const [activeFilter, setActiveFilter] = useState<string>('all');
  const t = TRANSLATIONS[language];

  const filterTabs = [
    { id: 'all', label: t.gallery.filters.all },
    { id: 'suites', label: t.gallery.filters.suites },
    { id: 'gastronomy', label: t.gallery.filters.gastronomy },
    { id: 'zoo', label: t.gallery.filters.zoo },
    { id: 'events', label: t.gallery.filters.events },
    { id: 'wellness', label: t.gallery.filters.wellness },
  ];

  const filteredItems = GALLERY_ITEMS.filter((item) => {
    if (activeFilter === 'all') return true;
    if (activeFilter === 'suites') {
      return item.category === 'suites' || item.category === 'architecture';
    }
    return item.category === activeFilter;
  });

  return (
    <section
      id="gallery"
      className="border-b border-[#C5A059]/20 bg-[#121110] py-16 text-[#FAF8F3] lg:py-24"
    >
      <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-10">
        <div className="flex flex-col justify-between gap-6 border-b border-[#C5A059]/25 pb-8 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.18em] text-[#D6B46C] uppercase">
              {t.gallery.kicker}
            </p>
            <h2 className="mt-3 font-serif text-3xl font-medium leading-tight text-[#FAF8F3] sm:text-4xl lg:text-[2.75rem]">
              {t.gallery.title}
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#D8CFC0]">
              {t.gallery.subtitle}
            </p>
          </div>

          {/* Interactive Filter Controls */}
          <div className="flex flex-wrap gap-1.5">
            {filterTabs.map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveFilter(tab.id)}
                className={`min-h-[40px] px-3.5 py-2 text-xs font-semibold tracking-wide transition-colors ${
                  activeFilter === tab.id
                    ? 'bg-[#C5A059] text-[#121110]'
                    : 'border border-white/15 bg-[#181613] text-[#CFC6B8] hover:border-[#D6B46C] hover:text-[#FAF8F3]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Aspect-Preserving Media Grid */}
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredItems.map((item) => (
            <figure
              key={item.id}
              className="border border-[#C5A059]/25 bg-[#181613] transition-colors hover:border-[#D6B46C]"
            >
              <LuxuryImage
                src={item.image}
                alt={item.title[language]}
                aspectRatio={item.aspectRatio}
                onZoom={() =>
                  onZoomImage(
                    item.image,
                    item.title[language],
                    item.caption[language]
                  )
                }
              />
              <figcaption className="p-4">
                <p className="font-serif text-xl font-medium text-[#FAF8F3]">
                  {item.title[language]}
                </p>
                <p className="mt-1 text-xs text-[#CFC6B8]">
                  {item.caption[language]}
                </p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
};
