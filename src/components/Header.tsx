import React, { useState } from 'react';
import { Menu, Search, Phone, X } from 'lucide-react';
import { Locale } from '../types/variety';
import { getCopy } from '../data/translations';

interface HeaderProps {
  locale: Locale;
  onLocaleChange: (loc: Locale) => void;
  onQuickSearch: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  locale,
  onLocaleChange,
  onQuickSearch,
}) => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const t = getCopy(locale);

  const navItems = [
    { href: '#odrody', label: t.nav.varieties },
    { href: '#segmenty', label: t.nav.segments },
    { href: '#kvalita', label: t.nav.quality },
    { href: '#poradenstvo', label: t.nav.agronomy },
    { href: '#o-nas', label: t.nav.about },
    { href: '#kontakt', label: t.nav.contact },
  ];

  return (
    <header className="sticky top-0 z-40 no-print">
      {/* Top Agrico Umbrella Utility Strip */}
      <div className="bg-[#1A1D1A] text-[#F7F6F2] border-b border-[#2E332E]">
        <div className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-10 h-9 flex items-center justify-between gap-4 text-[12px] tracking-wide">
          <div className="flex items-center gap-2.5 min-w-0 pr-2">
            <span className="inline-block w-1.5 h-1.5 bg-[#B63E26] shrink-0" aria-hidden="true" />
            <span className="truncate font-medium text-[#E5E3DC]">{t.utility.partner}</span>
          </div>

          <div className="flex items-center gap-4 sm:gap-6 shrink-0">
            <span className="hidden md:inline-flex items-center gap-2 text-[#B7C7BC] font-mono text-[11px]">
              <span className="w-1.5 h-1.5 rounded-full bg-[#3E8E5D]" aria-hidden="true" />
              {t.utility.season}
            </span>
            <a
              href="tel:+421903715342"
              className="hidden sm:inline-flex items-center gap-1.5 font-mono text-[11px] text-[#F7F6F2] hover:text-[#D5E6DA] transition-colors tabular-nums"
            >
              <Phone className="w-3 h-3" />
              +421 903 715 342
            </a>
            <div
              className="inline-flex items-center border border-[#3B403B] rounded-sm overflow-hidden font-mono text-[11px]"
              role="group"
              aria-label="Language switcher"
            >
              <button
                type="button"
                onClick={() => onLocaleChange('sk')}
                className={`px-2 py-0.5 transition-colors cursor-pointer ${
                  locale === 'sk'
                    ? 'bg-[#F7F6F2] text-[#1A1D1A] font-semibold'
                    : 'text-[#C8C6BE] hover:text-white'
                }`}
              >
                SK
              </button>
              <button
                type="button"
                onClick={() => onLocaleChange('en')}
                className={`px-2 py-0.5 transition-colors cursor-pointer ${
                  locale === 'en'
                    ? 'bg-[#F7F6F2] text-[#1A1D1A] font-semibold'
                    : 'text-[#C8C6BE] hover:text-white'
                }`}
              >
                EN
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Swiss Architectural Navigation Bar */}
      <div className="bg-[#F7F6F2]/95 backdrop-blur-sm border-b border-[#DCD9D0]">
        <div className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-10 h-16 flex items-center justify-end lg:grid lg:grid-cols-[1fr_auto_1fr] gap-4">
          <div className="hidden lg:block" aria-hidden="true" />

          {/* Centered Desktop Navigation */}
          <nav className="hidden lg:flex items-center justify-center gap-6 xl:gap-8" aria-label="Hlavná navigácia">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-[14px] font-medium text-[#1A1D1A] hover:text-[#1E4D32] transition-colors whitespace-nowrap"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Actions */}
          <div className="flex items-center justify-end gap-2.5 shrink-0">
            <button
              type="button"
              onClick={onQuickSearch}
              className="inline-flex items-center gap-2 px-3.5 py-2 border border-[#DCD9D0] bg-white hover:border-[#1E4D32] hover:text-[#1E4D32] text-[#1A1D1A] text-[13px] font-medium transition-colors cursor-pointer"
            >
              <Search className="w-3.5 h-3.5 text-[#1E4D32]" />
              <span className="hidden sm:inline">{t.nav.searchBtn}</span>
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              className="lg:hidden inline-flex items-center justify-center w-10 h-10 border border-[#DCD9D0] bg-white text-[#1A1D1A] cursor-pointer"
              aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu Drawer */}
        {mobileOpen && (
          <div className="lg:hidden border-t border-[#DCD9D0] bg-[#FFFFFF]">
            <nav className="max-w-[1380px] mx-auto px-5 py-4 flex flex-col divide-y divide-[#E8E5DD]">
              {navItems.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="py-3 text-[15px] font-medium text-[#1A1D1A] hover:text-[#1E4D32]"
                >
                  {item.label}
                </a>
              ))}
              <div className="pt-3 flex items-center justify-between gap-3 text-[13px] text-[#535852]">
                <span className="min-w-0">{t.utility.season}</span>
                <a
                  href="tel:+421903715342"
                  className="font-mono font-medium text-[#1E4D32] underline whitespace-nowrap shrink-0 tabular-nums"
                >
                  +421 903 715 342
                </a>
              </div>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
};
