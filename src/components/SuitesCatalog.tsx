import React, { useState } from 'react';
import { Eye, Maximize2, Users, X } from 'lucide-react';
import { Currency, Language, Room } from '../types';
import { TRANSLATIONS } from '../data/translations';
import { formatPrice, ROOMS } from '../data/hotelData';
import { LuxuryImage } from './LuxuryImage';

interface SuitesCatalogProps {
  language: Language;
  currency: Currency;
  onCurrencyChange: (currency: Currency) => void;
  onSelectRoomForBooking: (room: Room) => void;
  onZoomImage: (src: string, title: string) => void;
}

export const SuitesCatalog: React.FC<SuitesCatalogProps> = ({
  language,
  currency,
  onCurrencyChange,
  onSelectRoomForBooking,
  onZoomImage,
}) => {
  const [virtualTourRoom, setVirtualTourRoom] = useState<Room | null>(null);
  const t = TRANSLATIONS[language];

  const currencies: Currency[] = ['EUR', 'IDR', 'USD'];

  return (
    <section
      id="suites"
      className="border-b border-[#C5A059]/20 bg-[#121110] py-16 text-[#FAF8F3] lg:py-24"
    >
      <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-10">
        {/* Header + Currency Switch */}
        <div className="flex flex-col justify-between gap-6 border-b border-[#C5A059]/25 pb-8 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.18em] text-[#D6B46C] uppercase">
              {t.suites.kicker}
            </p>
            <h2 className="mt-3 font-serif text-3xl font-medium leading-tight text-[#FAF8F3] sm:text-4xl lg:text-[2.75rem]">
              {t.suites.title}
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#D8CFC0]">
              {t.suites.subtitle}
            </p>
          </div>

          <div
            role="group"
            aria-label="Currency"
            className="inline-flex self-start border border-[#C5A059]/35 bg-[#1B1916]"
          >
            {currencies.map((curr) => (
              <button
                key={curr}
                type="button"
                onClick={() => onCurrencyChange(curr)}
                className={`min-h-[40px] px-4 text-xs font-semibold tracking-wider transition-colors ${
                  currency === curr
                    ? 'bg-[#C5A059] text-[#121110]'
                    : 'text-[#D8CFC0] hover:text-[#FAF8F3]'
                }`}
              >
                {curr}
              </button>
            ))}
          </div>
        </div>

        {/* 4 Harmonized Room Cards */}
        <div className="mt-10 grid gap-8 lg:grid-cols-2">
          {ROOMS.map((room) => (
            <article
              key={room.id}
              className="flex flex-col justify-between border border-[#C5A059]/25 bg-[#181613] transition-colors hover:border-[#C5A059]/60"
            >
              <div>
                <LuxuryImage
                  src={room.image}
                  alt={room.name[language]}
                  aspectRatio={room.aspectRatio}
                  onZoom={() => onZoomImage(room.image, room.name[language])}
                  zoomLabel="4K"
                />

                <div className="p-6 sm:p-7">
                  <div className="flex flex-wrap items-baseline justify-between gap-3">
                    <div>
                      <p className="text-xs font-medium tracking-wider text-[#D6B46C] uppercase">
                        {room.tier[language]}
                      </p>
                      <h3 className="mt-1.5 font-serif text-2xl font-medium text-[#FAF8F3] sm:text-3xl">
                        {room.name[language]}
                      </h3>
                    </div>

                    <div className="text-right">
                      <p className="font-serif text-2xl font-semibold text-[#E5C98B] tabular-nums sm:text-3xl">
                        {formatPrice(room.priceEur, currency)}
                      </p>
                      <p className="text-xs text-[#BFB5A4]">{t.suites.perNight}</p>
                    </div>
                  </div>

                  <p className="mt-2 text-sm font-medium text-[#E5C98B]">
                    {room.tagline[language]}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-[#D8CFC0]">
                    {room.description[language]}
                  </p>

                  {/* Clean Unboxed Specs */}
                  <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2 border-y border-white/10 py-3 text-xs text-[#E8DFCE] tabular-nums">
                    <span className="inline-flex items-center gap-1.5">
                      <Maximize2 className="h-3.5 w-3.5 text-[#D6B46C]" />
                      {t.suites.area}: {room.areaSqm} m²
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="inline-flex items-center gap-1.5">
                      <Users className="h-3.5 w-3.5 text-[#D6B46C]" />
                      {t.suites.guests}: max {room.maxGuests}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{room.bedType[language]}</span>
                    <span aria-hidden="true">·</span>
                    <span>{room.viewType[language]}</span>
                  </div>

                  <ul className="mt-4 grid gap-2 text-xs text-[#CFC6B8] sm:grid-cols-2">
                    {room.highlights[language].map((feat) => (
                      <li key={feat} className="flex items-start gap-2">
                        <span className="text-[#D6B46C]">—</span>
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="grid gap-3 border-t border-white/10 p-6 sm:grid-cols-2 sm:px-7">
                <button
                  type="button"
                  onClick={() => setVirtualTourRoom(room)}
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 border border-[#C5A059]/45 px-4 py-2.5 text-xs font-semibold tracking-wide text-[#FAF8F3] transition-colors hover:border-[#D6B46C] hover:bg-[#24201B]"
                >
                  <Eye className="h-4 w-4 text-[#D6B46C]" />
                  <span className="whitespace-nowrap">{t.suites.virtualTour}</span>
                </button>

                <button
                  type="button"
                  onClick={() => onSelectRoomForBooking(room)}
                  className="inline-flex min-h-[44px] items-center justify-center bg-[#C5A059] px-4 py-2.5 text-xs font-semibold tracking-wide text-[#121110] transition-colors hover:bg-[#D6B46C]"
                >
                  <span className="whitespace-nowrap">{t.suites.bookSuite}</span>
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* 360° Virtual Tour / Architectural Panorama Inspection Modal */}
      {virtualTourRoom && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={virtualTourRoom.name[language]}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm"
        >
          <div className="max-h-[90vh] w-full max-w-4xl overflow-y-auto border border-[#C5A059]/40 bg-[#161411] text-[#FAF8F3]">
            <div className="flex items-center justify-between border-b border-white/10 px-6 py-4">
              <div>
                <p className="text-xs tracking-wider text-[#D6B46C] uppercase">
                  {t.suites.virtualTourTitle}
                </p>
                <h3 className="mt-1 font-serif text-2xl font-medium">
                  {virtualTourRoom.name[language]}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setVirtualTourRoom(null)}
                aria-label={t.suites.close}
                className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center border border-white/15 text-[#FAF8F3] hover:border-[#D6B46C]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="p-6">
              <LuxuryImage
                src={virtualTourRoom.image}
                alt={virtualTourRoom.name[language]}
                aspectRatio="16:9"
                onZoom={() =>
                  onZoomImage(virtualTourRoom.image, virtualTourRoom.name[language])
                }
                zoomLabel="Zoom 4K"
              />

              <div className="mt-6 grid gap-4 sm:grid-cols-3">
                {virtualTourRoom.virtualTourNotes[language].map((note, idx) => (
                  <div
                    key={note}
                    className="border border-[#C5A059]/25 bg-[#1E1B17] p-4"
                  >
                    <p className="text-xs font-semibold text-[#D6B46C] tabular-nums">
                      0{idx + 1}
                    </p>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#E8DFCE]">
                      {note}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-5">
                <div>
                  <span className="font-serif text-2xl font-semibold text-[#E5C98B] tabular-nums">
                    {formatPrice(virtualTourRoom.priceEur, currency)}
                  </span>
                  <span className="ml-2 text-xs text-[#CFC6B8]">{t.suites.perNight}</span>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    const selected = virtualTourRoom;
                    setVirtualTourRoom(null);
                    onSelectRoomForBooking(selected);
                  }}
                  className="min-h-[44px] bg-[#C5A059] px-6 py-2.5 text-sm font-semibold text-[#121110] hover:bg-[#D6B46C]"
                >
                  {t.suites.bookSuite}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
