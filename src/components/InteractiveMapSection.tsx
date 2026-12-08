import React, { useState } from 'react';
import {
  Building2,
  Compass,
  ExternalLink,
  MapPin,
  Navigation,
  Plane,
  TrainFront,
} from 'lucide-react';
import { Currency, Language, MapLandmark, TourPackage } from '../types';
import { TRANSLATIONS } from '../data/translations';
import { formatPrice, MAP_LANDMARKS, TOUR_PACKAGES } from '../data/hotelData';
import { LuxuryImage } from './LuxuryImage';

interface InteractiveMapSectionProps {
  language: Language;
  currency: Currency;
  onBookTour: (tour: TourPackage) => void;
  onZoomImage: (src: string, title: string) => void;
}

export const InteractiveMapSection: React.FC<InteractiveMapSectionProps> = ({
  language,
  currency,
  onBookTour,
  onZoomImage,
}) => {
  const [filter, setFilter] = useState<string>('all');
  const [selectedLandmark, setSelectedLandmark] = useState<MapLandmark>(
    MAP_LANDMARKS[1]
  );
  const [selectedOrigin, setSelectedOrigin] = useState<string>('ifi');
  const [gpsActive, setGpsActive] = useState(false);

  const t = TRANSLATIONS[language];

  const filteredLandmarks = MAP_LANDMARKS.filter((lm) => {
    if (filter === 'all') return true;
    if (lm.category === 'hotel') return true;
    return lm.category === filter;
  });

  const hotelNode = MAP_LANDMARKS[0];
  const currentOrigin = t.location.origins.find((o) => o.id === selectedOrigin) || t.location.origins[0];

  const getPinIcon = (category: MapLandmark['category']) => {
    switch (category) {
      case 'hotel':
        return <MapPin className="h-3.5 w-3.5" />;
      case 'transit':
        return <TrainFront className="h-3.5 w-3.5" />;
      case 'access':
        return <Plane className="h-3.5 w-3.5" />;
      case 'shopping':
        return <Building2 className="h-3.5 w-3.5" />;
      default:
        return <Compass className="h-3.5 w-3.5" />;
    }
  };

  return (
    <section
      id="location"
      className="border-b border-[#C5A059]/20 bg-[#FAF8F3] py-16 text-[#141311] lg:py-24"
    >
      <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-10">
        {/* Header */}
        <div className="max-w-3xl">
          <p className="text-xs font-semibold tracking-[0.18em] text-[#8A6A32] uppercase">
            {t.location.kicker}
          </p>
          <h2 className="mt-3 font-serif text-3xl font-medium leading-tight text-[#141311] sm:text-4xl lg:text-[2.75rem]">
            {t.location.title}
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#464037]">
            {t.location.subtitle}
          </p>
        </div>

        {/* Category Filter Bar */}
        <div className="mt-8 flex flex-wrap gap-2">
          {[
            { id: 'all', label: t.location.filterAll },
            { id: 'culture', label: t.location.filterCulture },
            { id: 'shopping', label: t.location.filterShopping },
            { id: 'transit', label: t.location.filterTransit },
            { id: 'access', label: t.location.filterAccess },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setFilter(tab.id)}
              className={`min-h-[40px] px-4 py-2 text-xs font-semibold tracking-wide transition-colors ${
                filter === tab.id
                  ? 'bg-[#141311] text-[#E5C98B]'
                  : 'border border-[#C5A059]/30 bg-white text-[#464037] hover:border-[#8A6A32] hover:text-[#141311]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Interactive Map + GPS Routing Controls */}
        <div className="mt-6 grid items-stretch gap-8 lg:grid-cols-12">
          {/* Interactive Architectural Vector Map of Central Jakarta */}
          <div className="relative overflow-hidden border border-[#C5A059]/35 bg-[#141311] p-4 sm:p-6 lg:col-span-7">
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2 text-xs text-[#D6B46C]">
              <span className="font-medium tracking-wider uppercase">
                Jakarta Pusat · Thamrin & Monas Axis
              </span>
              <span className="tabular-nums text-[#CFC6B8]">
                {selectedLandmark.coordinates}
              </span>
            </div>

            <div className="relative aspect-[16/10] w-full overflow-hidden border border-[#C5A059]/25 bg-[#1B1915]">
              {/* Map Grid & Avenues SVG */}
              <svg
                viewBox="0 0 100 100"
                preserveAspectRatio="none"
                className="h-full w-full"
                aria-hidden="true"
              >
                {/* Parks & Squares */}
                <rect x="44" y="6" width="32" height="24" fill="#1F2921" opacity="0.7" />
                <text x="60" y="13" fill="#8B9D83" fontSize="2.3" textAnchor="middle">
                  Taman Merdeka / Monas
                </text>

                {/* Thamrin Boulevard & Cross Streets */}
                <line x1="50" y1="0" x2="50" y2="100" stroke="#C5A059" strokeOpacity="0.28" strokeWidth="1.3" />
                <line x1="0" y1="50" x2="100" y2="50" stroke="#C5A059" strokeOpacity="0.18" strokeWidth="0.8" />
                <line x1="0" y1="74" x2="100" y2="74" stroke="#C5A059" strokeOpacity="0.22" strokeWidth="1" />
                <circle cx="50" cy="74" r="5" fill="none" stroke="#D6B46C" strokeOpacity="0.45" strokeWidth="0.6" />

                <text x="52.5" y="40" fill="#A6977E" fontSize="2.2" transform="rotate(-90 52.5 40)">
                  Jl. M.H. Thamrin
                </text>

                {/* Active Route Line from Hotel to Selected Landmark */}
                {selectedLandmark.id !== hotelNode.id && (
                  <line
                    x1={hotelNode.svgX}
                    y1={hotelNode.svgY}
                    x2={selectedLandmark.svgX}
                    y2={selectedLandmark.svgY}
                    stroke="#E5C98B"
                    strokeWidth="0.85"
                    strokeDasharray={gpsActive ? 'none' : '1.6 1.2'}
                  />
                )}
              </svg>

              {/* Interactive Landmark Pins */}
              {filteredLandmarks.map((lm) => {
                const isSelected = lm.id === selectedLandmark.id;
                const isHotel = lm.category === 'hotel';
                return (
                  <button
                    key={lm.id}
                    type="button"
                    onClick={() => setSelectedLandmark(lm)}
                    style={{ left: `${lm.svgX}%`, top: `${lm.svgY}%` }}
                    className={`absolute -translate-x-1/2 -translate-y-1/2 inline-flex items-center gap-1.5 border px-2.5 py-1.5 text-[11px] font-semibold transition-transform duration-200 focus-visible:outline-2 focus-visible:outline-[#D6B46C] ${
                      isHotel
                        ? 'z-20 border-[#FAF8F3] bg-[#C5A059] text-[#121110] shadow-md'
                        : isSelected
                          ? 'z-20 scale-105 border-[#D6B46C] bg-[#FAF8F3] text-[#121110]'
                          : 'z-10 border-[#C5A059]/45 bg-[#121110]/90 text-[#FAF8F3] hover:border-[#D6B46C]'
                    }`}
                  >
                    {getPinIcon(lm.category)}
                    <span className="max-w-[130px] truncate whitespace-nowrap">
                      {lm.name[language].split('—')[0].trim()}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Selected Landmark Detail Card inside Map Panel */}
            <div className="mt-4 flex flex-col justify-between gap-4 border border-[#C5A059]/25 bg-[#1B1915] p-4 sm:flex-row sm:items-center">
              <div>
                <p className="text-xs font-medium text-[#D6B46C]">
                  {selectedLandmark.subtitle[language]} ·{' '}
                  <span className="tabular-nums">{selectedLandmark.distanceLabel[language]}</span>
                </p>
                <h3 className="mt-1 font-serif text-xl font-medium text-[#FAF8F3]">
                  {selectedLandmark.name[language]}
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-[#CFC6B8]">
                  {selectedLandmark.directions[language]}
                </p>
              </div>

              <a
                href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                  `${selectedLandmark.name.en} Jakarta`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[42px] shrink-0 items-center gap-2 border border-[#C5A059]/50 px-4 py-2 text-xs font-semibold text-[#E5C98B] transition-colors hover:bg-[#C5A059] hover:text-[#121110]"
              >
                <span className="whitespace-nowrap">{t.location.openGoogleMaps}</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>

          {/* Right GPS Route Calculator & Landmark Directory */}
          <div className="flex flex-col justify-between gap-6 lg:col-span-5">
            <div className="border border-[#C5A059]/30 bg-white p-6">
              <div className="flex items-center justify-between gap-2">
                <h3 className="font-serif text-2xl font-medium text-[#141311]">
                  {t.location.originLabel}
                </h3>
                <Navigation className="h-4 w-4 text-[#8A6A32]" />
              </div>

              <div className="mt-4 space-y-2">
                {t.location.origins.map((orig) => (
                  <button
                    key={orig.id}
                    type="button"
                    onClick={() => {
                      setSelectedOrigin(orig.id);
                      setGpsActive(true);
                      const matching = MAP_LANDMARKS.find((m) =>
                        orig.id === 'ifi'
                          ? m.id === 'ifi-jakarta'
                          : orig.id === 'mrt'
                            ? m.id === 'mrt-bundaran-hi'
                            : orig.id === 'mall'
                              ? m.id === 'plaza-grand-indonesia'
                              : m.id === 'helipad-valet'
                      );
                      if (matching) setSelectedLandmark(matching);
                    }}
                    className={`flex w-full min-h-[44px] items-center justify-between gap-3 border px-4 py-2.5 text-left text-xs transition-colors ${
                      selectedOrigin === orig.id
                        ? 'border-[#141311] bg-[#141311] text-[#FAF8F3]'
                        : 'border-[#C5A059]/25 bg-[#FAF8F3] text-[#141311] hover:border-[#8A6A32]'
                    }`}
                  >
                    <span className="font-semibold">{orig.label}</span>
                    <span
                      className={`tabular-nums ${
                        selectedOrigin === orig.id ? 'text-[#E5C98B]' : 'text-[#8A6A32]'
                      }`}
                    >
                      {orig.timeNote}
                    </span>
                  </button>
                ))}
              </div>

              <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[#C5A059]/20 pt-4">
                <span className="text-xs font-medium text-[#464037]">
                  {gpsActive ? t.location.gpsActive : t.location.gpsLabel}:{' '}
                  <strong className="text-[#141311]">{currentOrigin.timeNote}</strong>
                </span>

                <button
                  type="button"
                  onClick={() => setGpsActive(true)}
                  className="inline-flex min-h-[40px] items-center gap-2 bg-[#B89246] px-4 py-2 text-xs font-semibold text-[#121110] hover:bg-[#C5A059]"
                >
                  <Navigation className="h-3.5 w-3.5" />
                  <span>{t.location.gpsButton}</span>
                </button>
              </div>
            </div>

            {/* Quick Landmark List */}
            <div className="border border-[#C5A059]/25 bg-[#F4EFE4] p-6">
              <ul className="divide-y divide-[#C5A059]/20">
                {MAP_LANDMARKS.slice(1).map((lm) => (
                  <li key={lm.id} className="py-2.5 first:pt-0 last:pb-0">
                    <button
                      type="button"
                      onClick={() => setSelectedLandmark(lm)}
                      className="flex w-full items-center justify-between gap-4 text-left hover:text-[#8A6A32]"
                    >
                      <span className="text-sm font-medium text-[#141311]">
                        {lm.name[language]}
                      </span>
                      <span className="shrink-0 text-xs font-semibold text-[#8A6A32] tabular-nums">
                        {lm.distanceLabel[language]}
                      </span>
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Dedicated Tour Guide Cultural Service */}
        <div className="mt-16 border-t border-[#C5A059]/25 pt-14">
          <div className="max-w-3xl">
            <h3 className="font-serif text-2xl font-medium text-[#141311] sm:text-3xl">
              {t.location.tourTitle}
            </h3>
            <p className="mt-2.5 text-base leading-relaxed text-[#464037]">
              {t.location.tourSubtitle}
            </p>
          </div>

          <div className="mt-8 grid gap-8 lg:grid-cols-2">
            {TOUR_PACKAGES.map((tour) => (
              <article
                key={tour.id}
                className="flex flex-col justify-between border border-[#C5A059]/25 bg-white"
              >
                <div>
                  <LuxuryImage
                    src={tour.image}
                    alt={tour.title[language]}
                    aspectRatio="4:3"
                    onZoom={() => onZoomImage(tour.image, tour.title[language])}
                  />
                  <div className="p-6">
                    <div className="flex flex-wrap items-baseline justify-between gap-2 text-xs text-[#8A6A32]">
                      <span className="font-semibold uppercase tracking-wider">
                        {tour.duration[language]}
                      </span>
                      <span>{tour.languages}</span>
                    </div>

                    <h4 className="mt-2 font-serif text-2xl font-medium text-[#141311]">
                      {tour.title[language]}
                    </h4>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#464037]">
                      {tour.description[language]}
                    </p>

                    <ul className="mt-4 grid gap-1.5 border-t border-[#C5A059]/20 pt-4 text-xs text-[#464037] sm:grid-cols-2">
                      {tour.stops[language].map((stop, idx) => (
                        <li key={stop} className="flex items-start gap-2">
                          <span className="font-semibold text-[#8A6A32] tabular-nums">
                            0{idx + 1}.
                          </span>
                          <span>{stop}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#C5A059]/20 bg-[#F4EFE4] px-6 py-4">
                  <span className="font-serif text-xl font-semibold text-[#141311] tabular-nums">
                    {formatPrice(tour.priceEur, currency)}
                  </span>
                  <button
                    type="button"
                    onClick={() => onBookTour(tour)}
                    className="min-h-[42px] bg-[#141311] px-5 py-2 text-xs font-semibold tracking-wide text-[#E5C98B] transition-colors hover:bg-[#2B2722]"
                  >
                    {t.location.bookGuide}
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
