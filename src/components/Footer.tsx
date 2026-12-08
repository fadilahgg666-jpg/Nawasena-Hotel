import React from 'react';
import { Language } from '../types';
import { TRANSLATIONS } from '../data/translations';

interface FooterProps {
  language: Language;
  onLanguageChange: (lang: Language) => void;
}

export const Footer: React.FC<FooterProps> = ({
  language,
  onLanguageChange,
}) => {
  const t = TRANSLATIONS[language];

  return (
    <footer className="bg-[#0E0D0B] py-12 text-[#CFC6B8]">
      <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-10">
        <div className="flex flex-col justify-between gap-8 border-b border-[#C5A059]/20 pb-8 md:flex-row md:items-center">
          <div>
            <p className="font-serif text-2xl font-medium text-[#E5C98B]">
              {t.brand}
            </p>
            <p className="mt-1 text-sm text-[#A99F8E]">{t.footer.tagline}</p>
            <p className="mt-2 text-xs text-[#8C8272]">{t.heritage.address}</p>
          </div>

          <div className="flex flex-wrap items-center gap-6 text-xs">
            <a href="#suites" className="hover:text-[#FAF8F3]">
              {t.nav.suites}
            </a>
            <a href="#gastronomy" className="hover:text-[#FAF8F3]">
              {t.nav.gastronomy}
            </a>
            <a href="#culture-zoo" className="hover:text-[#FAF8F3]">
              {t.nav.cultureZoo}
            </a>
            <a href="#location" className="hover:text-[#FAF8F3]">
              {t.nav.location}
            </a>
            <a href="#gallery" className="hover:text-[#FAF8F3]">
              {t.nav.gallery}
            </a>
          </div>
        </div>

        <div className="mt-6 flex flex-col justify-between gap-4 text-xs text-[#8C8272] sm:flex-row sm:items-center">
          <p>{t.footer.rights}</p>

          <div className="flex items-center gap-4">
            <a href="#heritage" className="hover:text-[#E5C98B]">
              {t.footer.privacy}
            </a>
            <span aria-hidden="true">·</span>
            <a href="#heritage" className="hover:text-[#E5C98B]">
              {t.footer.terms}
            </a>
            <span aria-hidden="true">·</span>
            <div className="flex items-center gap-2">
              {(['fr', 'id', 'en'] as Language[]).map((code) => (
                <button
                  key={code}
                  type="button"
                  onClick={() => onLanguageChange(code)}
                  className={`uppercase ${
                    language === code ? 'font-semibold text-[#E5C98B]' : 'hover:text-[#FAF8F3]'
                  }`}
                >
                  {code}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};
