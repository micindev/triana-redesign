import React from 'react';
import { Check } from 'lucide-react';
import { Locale } from '../types/variety';
import { getCopy } from '../data/translations';

interface QualityAndLogisticsProps {
  locale: Locale;
}

export const QualityAndLogistics: React.FC<QualityAndLogisticsProps> = ({ locale }) => {
  const t = getCopy(locale).qualitySection;

  return (
    <section id="kvalita" className="py-14 sm:py-20 border-b border-[#DCD9D0] bg-[#FFFFFF]">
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

        {/* 2-Column Editorial Bridge: Emmeloord NL <-> Čierny Brod SK */}
        <div className="mt-8 grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Card 1: Emmeloord */}
          <article className="border border-[#DCD9D0] bg-[#F7F6F2] flex flex-col">
            <div className="aspect-[16/10] bg-[#EFECE6] overflow-hidden border-b border-[#DCD9D0]">
              <img
                src={`${import.meta.env.BASE_URL}images/agrico-rd.jpg`}
                alt={t.emCard.title}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between">
              <div>
                <span className="font-mono text-[10px] uppercase tracking-[0.12em] bg-[#1E4D32] text-white px-2.5 py-1">
                  {t.emCard.badge}
                </span>
                <h3 className="mt-4 font-display font-bold text-[24px] leading-tight text-[#1A1D1A]">
                  {t.emCard.title}
                </h3>
                <p className="mt-3 text-[14px] sm:text-[15px] leading-[1.6] text-[#535852]">
                  {t.emCard.text}
                </p>
              </div>
              <ul className="mt-6 pt-5 border-t border-[#DCD9D0] space-y-2.5">
                {t.emCard.bullets.map((b) => (
                  <li key={b} className="flex items-start gap-2.5 text-[13px] text-[#1A1D1A]">
                    <Check className="w-4 h-4 text-[#1E4D32] shrink-0 mt-0.5" />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            </div>
          </article>

          {/* Card 2: Čierny Brod */}
          <article className="border border-[#DCD9D0] bg-[#F7F6F2] flex flex-col">
            <div className="aspect-[16/10] bg-[#EFECE6] overflow-hidden border-b border-[#DCD9D0]">
              <img
                src={`${import.meta.env.BASE_URL}images/cierny-brod-logistics.jpg`}
                alt={t.skCard.title}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between">
              <div>
                <span className="font-mono text-[10px] uppercase tracking-[0.12em] bg-[#9A6B2F] text-white px-2.5 py-1">
                  {t.skCard.badge}
                </span>
                <h3 className="mt-4 font-display font-bold text-[24px] leading-tight text-[#1A1D1A]">
                  {t.skCard.title}
                </h3>
                <p className="mt-3 text-[14px] sm:text-[15px] leading-[1.6] text-[#535852]">
                  {t.skCard.text}
                </p>
              </div>
              <ul className="mt-6 pt-5 border-t border-[#DCD9D0] space-y-2.5">
                {t.skCard.bullets.map((b) => (
                  <li key={b} className="flex items-start gap-2.5 text-[13px] text-[#1A1D1A]">
                    <Check className="w-4 h-4 text-[#9A6B2F] shrink-0 mt-0.5" />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            </div>
          </article>
        </div>

        {/* 5-Step Quality Chain */}
        <div className="mt-6 border border-[#DCD9D0] bg-[#F7F6F2] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 divide-y sm:divide-y-0 sm:divide-x divide-[#DCD9D0]">
          {t.chain.map((item) => (
            <div key={item.step} className="p-5">
              <div className="font-mono text-[12px] font-semibold text-[#B63E26] tabular-nums">
                {item.step}
              </div>
              <div className="mt-1.5 font-display font-bold text-[16px] text-[#1A1D1A]">
                {item.title}
              </div>
              <div className="mt-1 text-[13px] text-[#535852] leading-snug">{item.desc}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
