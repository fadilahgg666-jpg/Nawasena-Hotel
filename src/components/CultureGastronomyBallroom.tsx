import React from 'react';
import { Calendar, Utensils, Users, ZoomIn } from 'lucide-react';
import { Ballroom, CulturalEvent, Dish, Language } from '../types';
import { TRANSLATIONS } from '../data/translations';
import {
  BALLROOMS,
  CULTURAL_EVENTS,
  RESTAURANT_OVERVIEW_IMAGE,
  SIGNATURE_DISHES,
} from '../data/hotelData';
import { LuxuryImage } from './LuxuryImage';

interface CultureGastronomyBallroomProps {
  language: Language;
  onZoomImage: (src: string, title: string, subtitle?: string) => void;
  onBookDining: (dish?: Dish) => void;
  onBookBallroom: (ballroom: Ballroom) => void;
  onBookEvent: (event: CulturalEvent) => void;
}

export const CultureGastronomyBallroom: React.FC<
  CultureGastronomyBallroomProps
> = ({
  language,
  onZoomImage,
  onBookDining,
  onBookBallroom,
  onBookEvent,
}) => {
  const t = TRANSLATIONS[language];

  return (
    <section
      id="gastronomy"
      className="border-b border-[#C5A059]/20 bg-[#121110] py-16 text-[#FAF8F3] lg:py-24"
    >
      <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-10">
        {/* Section Heading */}
        <div className="max-w-3xl">
          <p className="text-xs font-semibold tracking-[0.18em] text-[#D6B46C] uppercase">
            {t.culture.kicker}
          </p>
          <h2 className="mt-3 font-serif text-3xl font-medium leading-tight text-[#FAF8F3] sm:text-4xl lg:text-[2.75rem]">
            {t.culture.title}
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#D8CFC0]">
            {t.culture.subtitle}
          </p>
        </div>

        {/* 1. Gastronomy & Weekly Tasting with Zoom-In on 4 Signature Dishes */}
        <div className="mt-12 border-t border-[#C5A059]/25 pt-12">
          <div className="grid items-stretch gap-8 lg:grid-cols-12">
            <div className="flex flex-col justify-between lg:col-span-5">
              <div>
                <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-wider text-[#D6B46C] uppercase">
                  <Utensils className="h-3.5 w-3.5" />
                  <span>{t.culture.tastingSchedule}</span>
                </div>
                <h3 className="mt-3 font-serif text-2xl font-medium text-[#FAF8F3] sm:text-3xl">
                  {t.culture.gastronomyTitle}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#D8CFC0] sm:text-base">
                  {t.culture.gastronomySubtitle}
                </p>
              </div>

              <div className="mt-6">
                <button
                  type="button"
                  onClick={() => onBookDining()}
                  className="inline-flex min-h-[46px] items-center justify-center bg-[#C5A059] px-6 py-3 text-sm font-semibold text-[#121110] transition-colors hover:bg-[#D6B46C]"
                >
                  {t.culture.bookTable}
                </button>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="border border-[#C5A059]/30 bg-[#181613]">
                <LuxuryImage
                  src={RESTAURANT_OVERVIEW_IMAGE}
                  alt="Restoran Nawasena"
                  aspectRatio="4:3"
                  onZoom={() =>
                    onZoomImage(
                      RESTAURANT_OVERVIEW_IMAGE,
                      'Restoran Nawasena',
                      t.culture.tastingSchedule
                    )
                  }
                  zoomLabel={t.culture.zoomHint}
                />
              </div>
            </div>
          </div>

          {/* 4 Signature Indonesian Dishes with Click-to-Zoom-In */}
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {SIGNATURE_DISHES.map((dish) => (
              <article
                key={dish.id}
                className="flex flex-col justify-between border border-[#C5A059]/25 bg-[#181613] transition-colors hover:border-[#D6B46C]"
              >
                <div>
                  <button
                    type="button"
                    onClick={() =>
                      onZoomImage(
                        dish.image,
                        dish.name,
                        `${dish.origin[language]} · ${dish.chefNote[language]}`
                      )
                    }
                    className="group relative block w-full text-left focus-visible:outline-2 focus-visible:outline-[#D6B46C]"
                    aria-label={`${t.culture.zoomHint}: ${dish.name}`}
                  >
                    <LuxuryImage
                      src={dish.image}
                      alt={dish.name}
                      aspectRatio="4:3"
                    />
                    <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 border border-[#D6B46C]/60 bg-[#121110]/85 px-3 py-1.5 text-xs font-medium text-[#FAF8F3] transition-colors group-hover:bg-[#C5A059] group-hover:text-[#121110]">
                      <ZoomIn className="h-3.5 w-3.5" />
                      <span>{t.culture.zoomHint}</span>
                    </span>
                  </button>

                  <div className="p-5">
                    <p className="text-xs font-medium text-[#D6B46C]">
                      {dish.origin[language]}
                    </p>
                    <h4 className="mt-1 font-serif text-2xl font-medium text-[#FAF8F3]">
                      {dish.name}
                    </h4>
                    <p className="mt-2 text-xs leading-relaxed text-[#D8CFC0]">
                      {dish.description[language]}
                    </p>
                    <p className="mt-3 border-t border-white/10 pt-2.5 text-[11px] text-[#BFB5A4]">
                      {dish.ingredients[language]}
                    </p>
                  </div>
                </div>

                <div className="border-t border-white/10 px-5 py-3 text-[11px] text-[#E5C98B]">
                  {dish.pairing[language]}
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* 2. Annual Art Exhibitions & Shows (3 Unique Non-Duplicated Visuals) */}
        <div id="culture-zoo" className="mt-20 border-t border-[#C5A059]/25 pt-14">
          <div className="max-w-3xl">
            <h3 className="font-serif text-2xl font-medium text-[#FAF8F3] sm:text-3xl">
              {t.culture.eventsTitle}
            </h3>
          </div>

          <div className="mt-8 grid gap-8 lg:grid-cols-3">
            {CULTURAL_EVENTS.map((ev) => (
              <article
                key={ev.id}
                className="flex flex-col justify-between border border-[#C5A059]/25 bg-[#181613]"
              >
                <div>
                  <LuxuryImage
                    src={ev.image}
                    alt={ev.title[language]}
                    aspectRatio={ev.aspectRatio}
                    onZoom={() =>
                      onZoomImage(ev.image, ev.title[language], ev.season[language])
                    }
                  />
                  <div className="p-6">
                    <div className="flex items-center gap-2 text-xs text-[#D6B46C]">
                      <Calendar className="h-3.5 w-3.5" />
                      <span>{ev.season[language]}</span>
                    </div>
                    <h4 className="mt-2 font-serif text-2xl font-medium text-[#FAF8F3]">
                      {ev.title[language]}
                    </h4>
                    <p className="mt-1 text-xs font-medium text-[#E5C98B]">
                      {ev.artist} · {ev.venue[language]}
                    </p>
                    <p className="mt-3 text-sm leading-relaxed text-[#D8CFC0]">
                      {ev.description[language]}
                    </p>
                  </div>
                </div>

                <div className="border-t border-white/10 p-6 pt-4">
                  <button
                    type="button"
                    onClick={() => onBookEvent(ev)}
                    className="min-h-[42px] w-full border border-[#C5A059]/50 px-4 py-2 text-xs font-semibold tracking-wide text-[#FAF8F3] transition-colors hover:bg-[#C5A059] hover:text-[#121110]"
                  >
                    {t.culture.reservePass}
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* 3. Ballrooms & Executive Salons */}
        <div className="mt-20 border-t border-[#C5A059]/25 pt-14">
          <div className="max-w-3xl">
            <h3 className="font-serif text-2xl font-medium text-[#FAF8F3] sm:text-3xl">
              {t.culture.ballroomTitle}
            </h3>
            <p className="mt-2.5 text-sm leading-relaxed text-[#D8CFC0] sm:text-base">
              {t.culture.ballroomSubtitle}
            </p>
          </div>

          <div className="mt-8 grid gap-8 lg:grid-cols-2">
            {BALLROOMS.map((room) => (
              <article
                key={room.id}
                className="flex flex-col justify-between border border-[#C5A059]/25 bg-[#181613]"
              >
                <div>
                  <LuxuryImage
                    src={room.image}
                    alt={room.name[language]}
                    aspectRatio={room.aspectRatio}
                    onZoom={() =>
                      onZoomImage(
                        room.image,
                        room.name[language],
                        room.category[language]
                      )
                    }
                  />
                  <div className="p-6">
                    <p className="text-xs font-medium tracking-wider text-[#D6B46C] uppercase">
                      {room.category[language]}
                    </p>
                    <h4 className="mt-1 font-serif text-2xl font-medium text-[#FAF8F3]">
                      {room.name[language]}
                    </h4>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#D8CFC0]">
                      {room.description[language]}
                    </p>

                    <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 border-y border-white/10 py-3 text-xs text-[#E8DFCE] tabular-nums">
                      <span className="inline-flex items-center gap-1.5">
                        <Users className="h-3.5 w-3.5 text-[#D6B46C]" />
                        {t.culture.banquetCap}: {room.capacityBanquet}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>
                        {t.culture.theaterCap}: {room.capacityTheater}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{room.areaSqm} m²</span>
                    </div>

                    <ul className="mt-4 grid gap-1.5 text-xs text-[#CFC6B8] sm:grid-cols-2">
                      {room.features[language].map((f) => (
                        <li key={f} className="flex items-start gap-2">
                          <span className="text-[#D6B46C]">—</span>
                          <span>{f}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="border-t border-white/10 p-6 pt-4">
                  <button
                    type="button"
                    onClick={() => onBookBallroom(room)}
                    className="min-h-[44px] w-full bg-[#C5A059] px-5 py-2.5 text-xs font-semibold tracking-wide text-[#121110] transition-colors hover:bg-[#D6B46C]"
                  >
                    {t.culture.requestBallroom}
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
