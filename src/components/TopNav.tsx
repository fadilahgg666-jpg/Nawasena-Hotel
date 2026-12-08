import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { Language } from '../types';
import { TRANSLATIONS } from '../data/translations';

interface TopNavProps {
  language: Language;
  onLanguageChange: (lang: Language) => void;
  onOpenBooking: () => void;
  onOpenMyBookings: () => void;
  bookingsCount: number;
}

export const TopNav: React.FC<TopNavProps> = ({
  language,
  onLanguageChange,
  onOpenBooking,
  onOpenMyBookings,
  bookingsCount,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const t = TRANSLATIONS[language];

  const navLinks = [
    { href: '#suites', label: t.nav.suites },
    { href: '#gastronomy', label: t.nav.gastronomy },
    { href: '#culture-zoo', label: t.nav.cultureZoo },
    { href: '#location', label: t.nav.location },
    { href: '#gallery', label: t.nav.gallery },
  ];

  const languages: { code: Language; label: string }[] = [
    { code: 'fr', label: 'FR' },
    { code: 'id', label: 'ID' },
    { code: 'en', label: 'EN' },
  ];

  return (
    <header className="sticky top-0 z-40 border-b border-[#C5A059]/20 bg-[#121110]/95 text-[#FAF8F3] backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-[1320px] items-center justify-between gap-8 px-4 sm:px-6 lg:px-10">
        {/* Zone 1: Single-element brand wordmark */}
        <a
          href="#top"
          className="font-serif text-xl font-semibold tracking-wide text-[#E5C98B] whitespace-nowrap shrink-0 transition-colors hover:text-[#FAF8F3] sm:text-2xl"
        >
          {t.brand}
        </a>

        {/* Zone 2: 5 clean single-line nav links */}
        <nav
          aria-label="Navigation principale"
          className="hidden items-center gap-7 lg:flex"
        >
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="border-b border-transparent py-1 text-sm font-medium text-[#E8E1D5] whitespace-nowrap shrink-0 transition-colors duration-200 hover:border-[#D6B46C] hover:text-[#FAF8F3] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D6B46C]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Language switcher + 1 primary action */}
        <div className="flex items-center gap-3 shrink-0">
          <div
            role="group"
            aria-label="Language"
            className="hidden items-center border border-[#C5A059]/30 bg-[#1B1916] sm:flex"
          >
            {languages.map((lang) => (
              <button
                key={lang.code}
                type="button"
                onClick={() => onLanguageChange(lang.code)}
                className={`min-h-[36px] px-2.5 text-xs font-semibold tracking-wider whitespace-nowrap shrink-0 transition-colors ${
                  language === lang.code
                    ? 'bg-[#B89246] text-[#121110]'
                    : 'text-[#CFC6B8] hover:text-[#FAF8F3]'
                }`}
              >
                {lang.label}
              </button>
            ))}
          </div>

          {bookingsCount > 0 && (
            <button
              type="button"
              onClick={onOpenMyBookings}
              className="hidden min-h-[40px] items-center px-2.5 text-xs font-medium text-[#E5C98B] underline-offset-4 hover:underline whitespace-nowrap shrink-0 md:inline-flex"
            >
              {t.nav.myBookings} ({bookingsCount})
            </button>
          )}

          <button
            type="button"
            onClick={onOpenBooking}
            className="min-h-[40px] bg-[#C5A059] px-5 py-2 text-xs font-semibold tracking-wide text-[#121110] whitespace-nowrap shrink-0 transition-colors duration-200 hover:bg-[#D6B46C] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D6B46C]"
          >
            {t.nav.book}
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label="Menu"
            aria-expanded={mobileMenuOpen}
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center border border-[#C5A059]/30 text-[#E5C98B] lg:hidden"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="border-t border-[#C5A059]/20 bg-[#121110] px-4 pb-6 pt-4 lg:hidden">
          <nav className="flex flex-col gap-2">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="min-h-[44px] border-b border-white/10 py-2.5 text-sm font-medium text-[#FAF8F3]"
              >
                {link.label}
              </a>
            ))}
            {bookingsCount > 0 && (
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenMyBookings();
                }}
                className="min-h-[44px] border-b border-white/10 py-2.5 text-left text-sm font-medium text-[#E5C98B]"
              >
                {t.nav.myBookings} ({bookingsCount})
              </button>
            )}
          </nav>

          <div className="mt-4 flex items-center justify-between">
            <span className="text-xs text-[#CFC6B8]">Langue / Bahasa / Language</span>
            <div className="flex items-center border border-[#C5A059]/30 bg-[#1B1916]">
              {languages.map((lang) => (
                <button
                  key={lang.code}
                  type="button"
                  onClick={() => onLanguageChange(lang.code)}
                  className={`min-h-[40px] px-3 text-xs font-semibold ${
                    language === lang.code
                      ? 'bg-[#B89246] text-[#121110]'
                      : 'text-[#CFC6B8]'
                  }`}
                >
                  {lang.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
