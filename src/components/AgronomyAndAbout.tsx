import React from 'react';
import { Locale } from '../types/variety';
import { getCopy } from '../data/translations';

interface AgronomyAndAboutProps {
  locale: Locale;
}

export const AgronomyAndAbout: React.FC<AgronomyAndAboutProps> = ({ locale }) => {
  const t = getCopy(locale).agronomySection;

  return (
    <section id="poradenstvo" className="py-14 sm:py-20 border-b border-[#DCD9D0] bg-[#F7F6F2]">
      <div className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-10">
        <div className="max-w-[70ch]">
          <div className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#B63E26] font-medium">
            {t.eyebrow}
          </div>
          <h2 className="mt-2 font-display font-bold text-[30px] sm:text-[38px] leading-[1.1] tracking-[-0.02em] text-[#1A1D1A]">
            {t.title}
          </h2>
          <p className="mt-3 text-[15px] sm:text-[16px] text-[#535852] leading-[1.6]">
            {t.subtitle}
          </p>
        </div>

        {/* 3 Agronomy Cards */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
          {t.cards.map((card) => (
            <article
              key={card.tag}
              className="border border-[#DCD9D0] bg-white p-6 flex flex-col justify-between"
            >
              <div>
                <div className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#1E4D32] font-semibold">
                  {card.tag}
                </div>
                <h3 className="mt-2.5 font-display font-bold text-[20px] leading-snug text-[#1A1D1A]">
                  {card.title}
                </h3>
                <p className="mt-3 text-[14px] leading-[1.6] text-[#535852]">{card.body}</p>
              </div>
            </article>
          ))}
        </div>

        {/* About TRIANA Architectural Profile */}
        <div
          id="o-nas"
          className="mt-8 border border-[#DCD9D0] bg-[#1A1D1A] text-[#F7F6F2] p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
        >
          <div className="lg:col-span-7">
            <div className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#A7C4B1]">
              {t.aboutBox.eyebrow}
            </div>
            <h3 className="mt-2 font-display font-bold text-[24px] sm:text-[30px] leading-[1.15] text-white">
              {t.aboutBox.title}
            </h3>
            <p className="mt-3.5 text-[14px] sm:text-[15px] leading-[1.65] text-[#D2D4CE]">
              {t.aboutBox.body}
            </p>
          </div>

          <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 gap-3.5 tabular-nums">
            {t.aboutBox.stats.map((st) => (
              <div key={st.k} className="border border-[#333833] bg-[#232723] p-4">
                <div className="font-mono text-[10px] uppercase tracking-wider text-[#A7C4B1]">
                  {st.k}
                </div>
                <div className="mt-1 text-[14px] font-semibold text-white">{st.v}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
