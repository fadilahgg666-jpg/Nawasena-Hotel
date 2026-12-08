import React, { useState } from 'react';
import { ArrowRight, Calendar, Compass, MapPin, Sparkles } from 'lucide-react';
import { Language } from '../types';
import { TRANSLATIONS } from '../data/translations';
import { HERO_SHOWCASE_IMAGES } from '../data/hotelData';

interface HeroSectionProps {
  language: Language;
  onBookRoom: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  language,
  onBookRoom,
}) => {
  const [activeSlideIndex, setActiveSlideIndex] = useState(0);
  const t = TRANSLATIONS[language];
  const currentSlide = HERO_SHOWCASE_IMAGES[activeSlideIndex];

  return (
    <section
      id="top"
      className="relative bg-[#121110] text-[#FAF8F3]"
    >
      <div className="mx-auto max-w-[1320px] px-4 py-8 sm:px-6 lg:px-10 lg:py-12">
        <div className="grid items-stretch gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left editorial column */}
          <div className="flex flex-col justify-between lg:col-span-5 lg:py-2">
            <div>
              <p className="text-xs font-medium tracking-[0.18em] text-[#D6B46C] uppercase">
                {t.hero.kicker}
              </p>

              <h1 className="mt-4 font-serif text-[clamp(2.25rem,4vw,3.75rem)] font-medium leading-[1.06] tracking-tight text-[#FAF8F3]">
                {t.hero.title}
              </h1>

              <p className="mt-5 max-w-[52ch] text-base leading-relaxed text-[#DED6C6]">
                {t.hero.subtitle}
              </p>
            </div>

            {/* 4 Required Quick-Action Controls */}
            <div className="mt-8 space-y-3">
              <div className="grid gap-3 sm:grid-cols-2">
                <button
                  type="button"
                  onClick={onBookRoom}
                  className="inline-flex min-h-[46px] items-center justify-center gap-2 bg-[#C5A059] px-5 py-3 text-sm font-semibold text-[#121110] transition-colors duration-200 hover:bg-[#D6B46C] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D6B46C]"
                >
                  <Calendar className="h-4 w-4 shrink-0" />
                  <span className="whitespace-nowrap">{t.hero.ctaBookRoom}</span>
                </button>

                <a
                  href="#suites"
                  className="inline-flex min-h-[46px] items-center justify-center gap-2 border border-[#C5A059]/45 bg-[#1B1916] px-5 py-3 text-sm font-medium text-[#FAF8F3] transition-colors duration-200 hover:border-[#D6B46C] hover:bg-[#24201B]"
                >
                  <Sparkles className="h-4 w-4 shrink-0 text-[#D6B46C]" />
                  <span className="whitespace-nowrap">{t.hero.ctaExploreSuites}</span>
                </a>
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                <a
                  href="#culture-zoo"
                  className="inline-flex min-h-[44px] items-center justify-between border border-white/15 px-4 py-2.5 text-sm font-medium text-[#E8DFCE] transition-colors duration-200 hover:border-[#C5A059]/60 hover:text-[#FAF8F3]"
                >
                  <span className="inline-flex items-center gap-2 whitespace-nowrap">
                    <Compass className="h-4 w-4 text-[#D6B46C]" />
                    {t.hero.ctaEventsArts}
                  </span>
                  <ArrowRight className="h-4 w-4 text-[#D6B46C]" />
                </a>

                <a
                  href="#location"
                  className="inline-flex min-h-[44px] items-center justify-between border border-white/15 px-4 py-2.5 text-sm font-medium text-[#E8DFCE] transition-colors duration-200 hover:border-[#C5A059]/60 hover:text-[#FAF8F3]"
                >
                  <span className="inline-flex items-center gap-2 whitespace-nowrap">
                    <MapPin className="h-4 w-4 text-[#D6B46C]" />
                    {t.hero.ctaLocation}
                  </span>
                  <ArrowRight className="h-4 w-4 text-[#D6B46C]" />
                </a>
              </div>
            </div>
          </div>

          {/* Right 16:9 Palace Visual Carrier — Unmodified & Aspect-Exact */}
          <div className="flex flex-col justify-between lg:col-span-7">
            <div className="relative overflow-hidden border border-[#C5A059]/30 bg-[#1B1916]">
              <div className="aspect-video w-full">
                <img
                  src={currentSlide.src}
                  alt={currentSlide.label[language]}
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-contain bg-[#121110]"
                />
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#C5A059]/20 bg-[#161411] px-4 py-3">
                <span className="text-xs font-medium tracking-wide text-[#E5C98B]">
                  {t.hero.showcaseLabel} · {currentSlide.label[language]}
                </span>

                <div className="flex items-center gap-1.5">
                  {HERO_SHOWCASE_IMAGES.map((slide, idx) => (
                    <button
                      key={slide.id}
                      type="button"
                      onClick={() => setActiveSlideIndex(idx)}
                      className={`min-h-[36px] px-3 text-xs font-medium transition-colors ${
                        activeSlideIndex === idx
                          ? 'bg-[#C5A059] text-[#121110]'
                          : 'border border-white/15 text-[#CFC6B8] hover:text-[#FAF8F3]'
                      }`}
                    >
                      0{idx + 1}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Full-width Palace Operational Strip below Hero Split */}
        <div className="mt-8 grid gap-px border border-[#C5A059]/25 bg-[#C5A059]/20 sm:grid-cols-2 lg:grid-cols-4">
          <div className="bg-[#161411] px-5 py-4">
            <p className="text-xs text-[#D6B46C]">IFI Thamrin</p>
            <p className="mt-1 font-serif text-lg font-medium text-[#FAF8F3] tabular-nums">350 m · 4 min</p>
          </div>
          <div className="bg-[#161411] px-5 py-4">
            <p className="text-xs text-[#D6B46C]">MRT Bundaran HI</p>
            <p className="mt-1 font-serif text-lg font-medium text-[#FAF8F3] tabular-nums">280 m · 3 min</p>
          </div>
          <div className="bg-[#161411] px-5 py-4">
            <p className="text-xs text-[#D6B46C]">Plaza & Grand Indonesia</p>
            <p className="mt-1 font-serif text-lg font-medium text-[#FAF8F3] tabular-nums">450 m · 5 min</p>
          </div>
          <div className="bg-[#161411] px-5 py-4">
            <p className="text-xs text-[#D6B46C]">Conciergerie FR · ID · EN</p>
            <p className="mt-1 font-serif text-lg font-medium text-[#FAF8F3] tabular-nums">24h / 24 · 7j / 7</p>
          </div>
        </div>
      </div>
    </section>
  );
};
