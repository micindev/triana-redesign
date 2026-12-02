import React from 'react';
import { Locale } from '../types/variety';
import { getCopy } from '../data/translations';

interface FooterProps {
  locale: Locale;
}

export const Footer: React.FC<FooterProps> = ({ locale }) => {
  const t = getCopy(locale);

  return (
    <footer className="bg-[#1A1D1A] text-[#D2D4CE] no-print">
      <div className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-10 py-12 sm:py-14">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-10 border-b border-[#2E332E]">
          <div className="md:col-span-5">
            <div className="flex items-center gap-2.5">
              <span className="font-display font-bold text-[22px] tracking-[-0.02em] text-white">
                TRIANA
              </span>
              <span className="font-mono text-[10px] uppercase tracking-wider px-2 py-0.5 border border-[#3B403B] text-[#E5E3DC]">
                × AGRICO
              </span>
            </div>
            <p className="mt-3 text-[14px] leading-[1.6] text-[#9EA39C] max-w-[42ch]">
              {t.footer.desc}
            </p>
          </div>

          <div className="md:col-span-2">
            <div className="font-mono text-[11px] uppercase tracking-wider text-white mb-3">
              {t.footer.col1}
            </div>
            <ul className="space-y-2 text-[13px]">
              <li>
                <a href="#odrody" className="hover:text-white transition-colors">
                  {t.nav.varieties}
                </a>
              </li>
              <li>
                <a href="#segmenty" className="hover:text-white transition-colors">
                  {t.nav.segments}
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-2">
            <div className="font-mono text-[11px] uppercase tracking-wider text-white mb-3">
              {t.footer.col2}
            </div>
            <ul className="space-y-2 text-[13px]">
              <li>
                <a href="#kvalita" className="hover:text-white transition-colors">
                  {t.nav.quality}
                </a>
              </li>
              <li>
                <a href="#poradenstvo" className="hover:text-white transition-colors">
                  {t.nav.agronomy}
                </a>
              </li>
              <li>
                <a href="#o-nas" className="hover:text-white transition-colors">
                  {t.nav.about}
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-3">
            <div className="font-mono text-[11px] uppercase tracking-wider text-white mb-3">
              {t.footer.col3}
            </div>
            <ul className="space-y-2 text-[13px] font-mono tabular-nums">
              <li>
                <a href="tel:+421903715342" className="hover:text-white">
                  +421 903 715 342
                </a>
              </li>
              <li>
                <a href="mailto:objednavky@triana.sk" className="hover:text-white">
                  objednavky@triana.sk
                </a>
              </li>
              <li className="text-[#9EA39C] font-sans">Čierny Brod 450, 925 08</li>
              <li className="text-[#9EA39C] font-sans">Bartókova 6, 811 02 Bratislava</li>
            </ul>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-[12px] text-[#9EA39C]">
          <span>{t.footer.legal}</span>
          <span className="font-mono">IČO 31386792 · IČ DPH SK2020311436</span>
        </div>
      </div>
    </footer>
  );
};
