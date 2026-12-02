import React, { useState } from 'react';
import { ArrowRight, Factory, Leaf, ShoppingBag, Sprout } from 'lucide-react';
import { Locale, SegmentId } from '../types/variety';
import { getCopy } from '../data/translations';

interface MarketSegmentsProps {
  locale: Locale;
  onFilterBySegment: (segment: SegmentId) => void;
}

const SEGMENT_ICONS: Record<SegmentId, React.ReactNode> = {
  retail: <ShoppingBag className="w-5 h-5" />,
  traditional: <Sprout className="w-5 h-5" />,
  processing: <Factory className="w-5 h-5" />,
  organic: <Leaf className="w-5 h-5" />,
};

export const MarketSegments: React.FC<MarketSegmentsProps> = ({
  locale,
  onFilterBySegment,
}) => {
  const [activeId, setActiveId] = useState<SegmentId>('retail');
  const t = getCopy(locale).segmentsSection;
  const activeItem = t.items.find((item) => item.id === activeId) ?? t.items[0];

  return (
    <section id="segmenty" className="py-14 sm:py-20 border-b border-[#DCD9D0] bg-[#F7F6F2]">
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

        {/* 4-Pillar Interactive Grid */}
        <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 border border-[#DCD9D0] bg-white">
          {/* Left 5 Cols: Segment Selector Tabs */}
          <div className="lg:col-span-5 divide-y divide-[#DCD9D0] border-b lg:border-b-0 lg:border-r border-[#DCD9D0]">
            {t.items.map((item) => {
              const isActive = item.id === activeId;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveId(item.id)}
                  className={`w-full text-left p-5 sm:p-6 flex items-start gap-4 cursor-pointer ${
                    isActive
                      ? 'bg-[#1A1D1A] text-white'
                      : 'bg-white hover:bg-[#F7F6F2] text-[#1A1D1A]'
                  }`}
                >
                  <span
                    className={`w-10 h-10 flex items-center justify-center shrink-0 border ${
                      isActive
                        ? 'bg-[#1E4D32] border-[#2C6B47] text-white'
                        : 'bg-[#F7F6F2] border-[#DCD9D0] text-[#1E4D32]'
                    }`}
                  >
                    {SEGMENT_ICONS[item.id]}
                  </span>
                  <div className="min-w-0">
                    <div
                      className={`font-mono text-[10px] uppercase tracking-[0.12em] ${
                        isActive ? 'text-[#A7C4B1]' : 'text-[#B63E26]'
                      }`}
                    >
                      {item.code}
                    </div>
                    <div className="mt-1 font-display font-bold text-[19px] leading-snug">
                      {item.name}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right 7 Cols: Active Pillar Specification */}
          <div className="lg:col-span-7 p-6 sm:p-10 flex flex-col justify-between bg-white">
            <div>
              <div className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.1em] text-[#1E4D32] bg-[#EAF2EC] px-3 py-1">
                {activeItem.code}
              </div>

              <h3 className="mt-4 font-display font-bold text-[26px] sm:text-[32px] leading-[1.15] text-[#1A1D1A]">
                {activeItem.headline}
              </h3>

              <p className="mt-4 text-[15px] sm:text-[16px] leading-[1.65] text-[#535852]">
                {activeItem.description}
              </p>

              <div className="mt-6 p-4 bg-[#F7F6F2] border border-[#DCD9D0] text-[13px] text-[#1A1D1A] font-medium">
                {activeItem.packaging}
              </div>

              <div className="mt-6">
                <div className="font-mono text-[11px] uppercase tracking-wider text-[#535852] mb-2.5">
                  {locale === 'sk' ? 'Odporúčané odrody v portfóliu:' : 'Recommended portfolio varieties:'}
                </div>
                <div className="flex flex-wrap gap-2">
                  {activeItem.varieties.map((vName) => (
                    <span
                      key={vName}
                      className="font-display font-semibold text-[15px] px-3.5 py-1.5 border border-[#DCD9D0] bg-white text-[#1A1D1A]"
                    >
                      {vName}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-[#E8E5DD]">
              <button
                type="button"
                onClick={() => onFilterBySegment(activeItem.id)}
                className="inline-flex items-center gap-2.5 bg-[#1E4D32] hover:bg-[#153824] text-white font-medium text-[14px] px-5 py-3 transition-colors cursor-pointer"
              >
                <span>{t.filterBtn}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
