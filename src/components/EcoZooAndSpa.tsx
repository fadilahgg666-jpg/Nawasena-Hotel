import React from 'react';
import { Clock, Leaf, Sparkles } from 'lucide-react';
import { Language, WellnessSpace, ZooAnimal } from '../types';
import { TRANSLATIONS } from '../data/translations';
import {
  MINI_ZOO_OVERVIEW_IMAGE,
  WELLNESS_SPACES,
  ZOO_ANIMALS,
} from '../data/hotelData';
import { LuxuryImage } from './LuxuryImage';

interface EcoZooAndSpaProps {
  language: Language;
  onZoomImage: (src: string, title: string, subtitle?: string) => void;
  onBookZoo: (animal?: ZooAnimal) => void;
  onBookSpa: (space: WellnessSpace) => void;
}

export const EcoZooAndSpa: React.FC<EcoZooAndSpaProps> = ({
  language,
  onZoomImage,
  onBookZoo,
  onBookSpa,
}) => {
  const t = TRANSLATIONS[language];

  return (
    <section className="border-b border-[#C5A059]/20 bg-[#FAF8F3] py-16 text-[#141311] lg:py-24">
      <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-10">
        {/* Heading */}
        <div className="max-w-3xl">
          <p className="text-xs font-semibold tracking-[0.18em] text-[#8A6A32] uppercase">
            {t.zooSpa.kicker}
          </p>
          <h2 className="mt-3 font-serif text-3xl font-medium leading-tight text-[#141311] sm:text-4xl lg:text-[2.75rem]">
            {t.zooSpa.title}
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#464037]">
            {t.zooSpa.subtitle}
          </p>
        </div>

        {/* 1. Mini Zoo Overview & 4 Species */}
        <div className="mt-12 border-t border-[#C5A059]/25 pt-12">
          <div className="grid items-stretch gap-8 lg:grid-cols-12">
            <div className="flex flex-col justify-between lg:col-span-5">
              <div>
                <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-wider text-[#8A6A32] uppercase">
                  <Leaf className="h-3.5 w-3.5" />
                  <span>{t.zooSpa.zooTitle}</span>
                </div>
                <p className="mt-4 text-base leading-relaxed text-[#36312A]">
                  {t.zooSpa.zooSubtitle}
                </p>
              </div>

              <div className="mt-6">
                <button
                  type="button"
                  onClick={() => onBookZoo()}
                  className="inline-flex min-h-[46px] items-center justify-center bg-[#141311] px-6 py-3 text-sm font-semibold text-[#E5C98B] transition-colors hover:bg-[#2B2722]"
                >
                  {t.zooSpa.bookZooTour}
                </button>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="border border-[#C5A059]/30 bg-white">
                <LuxuryImage
                  src={MINI_ZOO_OVERVIEW_IMAGE}
                  alt="Nawasena Hotel Mini Zoo"
                  aspectRatio="16:9"
                  onZoom={() =>
                    onZoomImage(
                      MINI_ZOO_OVERVIEW_IMAGE,
                      'Nawasena Hotel Mini Zoo'
                    )
                  }
                />
              </div>
            </div>
          </div>

          {/* 4 Animals: Anoa, Jalak Bali, Kangguru, Komodo */}
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {ZOO_ANIMALS.map((animal) => (
              <article
                key={animal.id}
                className="flex flex-col justify-between border border-[#C5A059]/25 bg-white"
              >
                <div>
                  <LuxuryImage
                    src={animal.image}
                    alt={animal.commonName[language]}
                    aspectRatio={animal.aspectRatio}
                    onZoom={() =>
                      onZoomImage(
                        animal.image,
                        animal.commonName[language],
                        animal.scientificName
                      )
                    }
                  />
                  <div className="p-5">
                    <p className="text-xs font-medium italic text-[#8A6A32]">
                      {animal.scientificName}
                    </p>
                    <h3 className="mt-1 font-serif text-2xl font-medium text-[#141311]">
                      {animal.commonName[language]}
                    </h3>
                    <p className="mt-1 text-xs text-[#6B6254]">
                      {animal.status[language]} · {animal.habitat[language]}
                    </p>
                    <p className="mt-3 text-xs leading-relaxed text-[#464037]">
                      {animal.description[language]}
                    </p>
                  </div>
                </div>

                <div className="border-t border-[#C5A059]/20 bg-[#F4EFE4] p-4">
                  <p className="text-[11px] font-semibold text-[#8A6A32] uppercase">
                    {t.zooSpa.ecoFactLabel}
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-[#464037]">
                    {animal.ecoFact[language]}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* 2. Spa & Wellness Sanctuary */}
        <div className="mt-20 border-t border-[#C5A059]/25 pt-14">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-wider text-[#8A6A32] uppercase">
              <Sparkles className="h-3.5 w-3.5" />
              <span>{t.zooSpa.spaTitle}</span>
            </div>
            <p className="mt-2.5 text-base leading-relaxed text-[#464037]">
              {t.zooSpa.spaSubtitle}
            </p>
          </div>

          <div className="mt-8 grid gap-8 lg:grid-cols-2">
            {WELLNESS_SPACES.map((space) => (
              <article
                key={space.id}
                className="flex flex-col justify-between border border-[#C5A059]/25 bg-white"
              >
                <div>
                  <LuxuryImage
                    src={space.image}
                    alt={space.name[language]}
                    aspectRatio={space.aspectRatio}
                    onZoom={() =>
                      onZoomImage(space.image, space.name[language], space.hours)
                    }
                  />
                  <div className="p-6">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h3 className="font-serif text-2xl font-medium text-[#141311]">
                        {space.name[language]}
                      </h3>
                      <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#8A6A32] tabular-nums">
                        <Clock className="h-3.5 w-3.5" />
                        {space.hours}
                      </span>
                    </div>

                    <p className="mt-2.5 text-sm leading-relaxed text-[#464037]">
                      {space.description[language]}
                    </p>

                    <ul className="mt-4 space-y-1.5 border-t border-[#C5A059]/20 pt-4 text-xs text-[#464037]">
                      {space.treatments[language].map((tr) => (
                        <li key={tr} className="flex items-start gap-2">
                          <span className="text-[#8A6A32]">—</span>
                          <span>{tr}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="border-t border-[#C5A059]/20 bg-[#F4EFE4] p-5">
                  <button
                    type="button"
                    onClick={() => onBookSpa(space)}
                    className="min-h-[42px] w-full bg-[#141311] px-5 py-2 text-xs font-semibold tracking-wide text-[#E5C98B] transition-colors hover:bg-[#2B2722]"
                  >
                    {t.zooSpa.bookSpa}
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
