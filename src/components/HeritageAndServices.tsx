import React, { useState } from 'react';
import { Clock, Globe, Mail, MapPin, Phone, ShieldCheck } from 'lucide-react';
import { Language } from '../types';
import { TRANSLATIONS } from '../data/translations';

interface HeritageAndServicesProps {
  language: Language;
}

export const HeritageAndServices: React.FC<HeritageAndServicesProps> = ({
  language,
}) => {
  const [activePolicy, setActivePolicy] = useState(0);
  const t = TRANSLATIONS[language];

  return (
    <section
      id="heritage"
      className="border-b border-[#C5A059]/20 bg-[#FAF8F3] py-16 text-[#141311] lg:py-24"
    >
      <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-10">
        {/* Section Header */}
        <div className="max-w-3xl">
          <p className="text-xs font-semibold tracking-[0.18em] text-[#8A6A32] uppercase">
            {t.heritage.kicker}
          </p>
          <h2 className="mt-3 font-serif text-3xl font-medium leading-tight text-[#141311] sm:text-4xl lg:text-[2.75rem]">
            {t.heritage.title}
          </h2>
        </div>

        {/* Two-Column Editorial Narrative & Strategic Location */}
        <div className="mt-10 grid gap-10 border-t border-[#C5A059]/25 pt-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="font-serif text-xl leading-relaxed text-[#24211C] first-letter:float-left first-letter:mr-3 first-letter:font-serif first-letter:text-5xl first-letter:font-semibold first-letter:leading-none first-letter:text-[#9A7430] sm:text-2xl">
              {t.heritage.lead}
            </p>

            <div className="mt-8 grid gap-6 sm:grid-cols-2">
              <div className="border border-[#C5A059]/25 bg-[#F4EFE4] p-6">
                <h3 className="font-serif text-xl font-semibold text-[#141311]">
                  {t.heritage.visionTitle}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#464037]">
                  {t.heritage.visionBody}
                </p>
              </div>

              <div className="border border-[#C5A059]/25 bg-[#F4EFE4] p-6">
                <h3 className="font-serif text-xl font-semibold text-[#141311]">
                  {t.heritage.francophoneTitle}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#464037]">
                  {t.heritage.francophoneBody}
                </p>
              </div>
            </div>
          </div>

          {/* Right Contact & Interactive Policies */}
          <div className="flex flex-col justify-between gap-6 lg:col-span-5">
            <div className="border border-[#C5A059]/30 bg-[#141311] p-6 text-[#FAF8F3]">
              <h3 className="font-serif text-2xl font-medium text-[#E5C98B]">
                {t.heritage.contactTitle}
              </h3>

              <dl className="mt-5 space-y-3.5 text-sm">
                <div className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#D6B46C]" />
                  <dd className="text-[#E8DFCE]">{t.heritage.address}</dd>
                </div>
                <div className="flex items-center gap-3">
                  <Phone className="h-4 w-4 shrink-0 text-[#D6B46C]" />
                  <dd className="tabular-nums text-[#E8DFCE]">{t.heritage.phone}</dd>
                </div>
                <div className="flex items-center gap-3">
                  <Mail className="h-4 w-4 shrink-0 text-[#D6B46C]" />
                  <dd className="text-[#E8DFCE]">{t.heritage.email}</dd>
                </div>
                <div className="flex items-center gap-3">
                  <Clock className="h-4 w-4 shrink-0 text-[#D6B46C]" />
                  <dd className="text-[#E8DFCE]">{t.heritage.hours}</dd>
                </div>
                <div className="flex items-center gap-3">
                  <Globe className="h-4 w-4 shrink-0 text-[#D6B46C]" />
                  <dd className="flex flex-wrap gap-3 text-xs text-[#D6B46C]">
                    <a href="#location" className="underline underline-offset-4 hover:text-[#FAF8F3]">
                      Instagram @nawasenajakarta
                    </a>
                    <span aria-hidden="true">·</span>
                    <a href="#culture-zoo" className="underline underline-offset-4 hover:text-[#FAF8F3]">
                      LinkedIn Nawasena Palace
                    </a>
                  </dd>
                </div>
              </dl>
            </div>

            {/* Interactive Booking & Cancellation Policies */}
            <div className="border border-[#C5A059]/25 bg-white p-6">
              <div className="flex items-center gap-2">
                <ShieldCheck className="h-4 w-4 text-[#8A6A32]" />
                <h3 className="font-serif text-xl font-semibold text-[#141311]">
                  {t.heritage.policiesTitle}
                </h3>
              </div>

              <div className="mt-4 flex flex-wrap gap-1.5 border-b border-[#C5A059]/20 pb-3">
                {t.heritage.policies.map((policy, idx) => (
                  <button
                    key={policy.title}
                    type="button"
                    onClick={() => setActivePolicy(idx)}
                    className={`min-h-[36px] px-3 py-1.5 text-xs font-medium transition-colors ${
                      activePolicy === idx
                        ? 'bg-[#141311] text-[#E5C98B]'
                        : 'bg-[#F4EFE4] text-[#464037] hover:text-[#141311]'
                    }`}
                  >
                    0{idx + 1} · {policy.title}
                  </button>
                ))}
              </div>

              <p className="mt-4 text-sm leading-relaxed text-[#464037]">
                {t.heritage.policies[activePolicy]?.detail}
              </p>
            </div>
          </div>
        </div>

        {/* 5-Star Services Grid */}
        <div className="mt-14">
          <h3 className="font-serif text-2xl font-medium text-[#141311]">
            {t.heritage.servicesTitle}
          </h3>
          <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {t.heritage.services.map((service, index) => (
              <div
                key={service.title}
                className="border border-[#C5A059]/25 bg-white p-6 transition-colors hover:border-[#B89246]"
              >
                <span className="font-serif text-sm font-semibold text-[#8A6A32] tabular-nums">
                  0{index + 1}.
                </span>
                <h4 className="mt-2 font-serif text-xl font-semibold text-[#141311]">
                  {service.title}
                </h4>
                <p className="mt-2 text-sm leading-relaxed text-[#464037]">
                  {service.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
