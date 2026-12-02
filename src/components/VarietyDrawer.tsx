import React, { useEffect, useState } from 'react';
import { CheckCircle2, FileDown, Send, X } from 'lucide-react';
import { Locale, PotatoVariety } from '../types/variety';
import { getCopy } from '../data/translations';

interface VarietyDrawerProps {
  variety: PotatoVariety | null;
  locale: Locale;
  onClose: () => void;
  onInquireVariety: (varietyName: string) => void;
}

export const VarietyDrawer: React.FC<VarietyDrawerProps> = ({
  variety,
  locale,
  onClose,
  onInquireVariety,
}) => {
  const [downloadNotice, setDownloadNotice] = useState(false);

  useEffect(() => {
    if (!variety) return;
    setDownloadNotice(false);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [variety, onClose]);

  if (!variety) return null;

  const t = getCopy(locale).drawer;
  const segLabels = getCopy(locale).catalog.segments;

  const resistanceRows = [
    { label: t.labels.blightFoliage, score: variety.resistances.lateBlightFoliage },
    { label: t.labels.blightTuber, score: variety.resistances.lateBlightTuber },
    { label: t.labels.virusYn, score: variety.resistances.virusYn },
    { label: t.labels.scab, score: variety.resistances.commonScab },
    { label: t.labels.nematode, score: variety.resistances.nematodeRo14 },
    { label: t.labels.wart, score: variety.resistances.wartF1 },
  ];

  const handlePrintSpec = () => {
    setDownloadNotice(true);
    const specText = [
      `TRIANA spol. s r.o. x Agrico B.V. — Agronomic Specification Sheet`,
      `Variety: ${variety.name}`,
      `Maturity: ${variety.maturityLabel[locale]} (${variety.maturityScore}/10)`,
      `Cooking Type: ${variety.cookingType} — ${variety.cookingLabel[locale]}`,
      `Skin / Flesh: ${variety.skinNote[locale]} / ${variety.fleshColor[locale]}`,
      `Dry Matter: ${variety.qualitySpecs.dryMatterPct} | UWW: ${variety.qualitySpecs.underwaterWeight} g`,
      `Storage: ${variety.qualitySpecs.storageTemp} | Dormancy: ${variety.plantTraits.dormancyScore}/10`,
      `Resistances (1-10): Foliage Blight ${variety.resistances.lateBlightFoliage}, Tuber Blight ${variety.resistances.lateBlightTuber}, Virus Yn ${variety.resistances.virusYn}, Scab ${variety.resistances.commonScab}, Wart F1 ${variety.resistances.wartF1}`,
      `Contact: Ing. Veronika Bezakova (+421 903 715 342, objednavky@triana.sk)`,
    ].join('\n');

    const blob = new Blob([specText], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `TRIANA-Agrico-${variety.id}-spec.txt`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/45"
      role="dialog"
      aria-modal="true"
      aria-labelledby="drawer-variety-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-[660px] h-full bg-[#FFFFFF] border-l border-[#DCD9D0] flex flex-col overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Bar */}
        <div className="px-6 py-4 border-b border-[#DCD9D0] bg-[#F7F6F2] flex items-center justify-between gap-4 shrink-0">
          <div className="flex items-center gap-2.5 flex-wrap">
            <span className="font-mono text-[11px] uppercase tracking-wider bg-[#1A1D1A] text-white px-2.5 py-0.5">
              AGRICO × TRIANA
            </span>
            {variety.program === 'next-generation' && (
              <span className="font-mono text-[11px] uppercase tracking-wider bg-[#1E4D32] text-white px-2.5 py-0.5">
                Next Generation
              </span>
            )}
            {variety.program === 'original' && (
              <span className="font-mono text-[11px] uppercase tracking-wider bg-[#9A6B2F] text-white px-2.5 py-0.5">
                The Original
              </span>
            )}
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={t.close}
            className="inline-flex items-center justify-center w-9 h-9 border border-[#DCD9D0] bg-white hover:border-[#1A1D1A] text-[#1A1D1A] cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto px-6 py-6 space-y-7">
          {/* Header Block */}
          <div className="grid grid-cols-1 sm:grid-cols-12 gap-5 items-start">
            <div className="sm:col-span-5 aspect-[4/3] bg-[#EFECE6] border border-[#DCD9D0] overflow-hidden">
              <img
                src={variety.image}
                alt={variety.name}
                className="w-full h-full object-cover"
              />
            </div>

            <div className="sm:col-span-7">
              <h2
                id="drawer-variety-title"
                className="font-display font-bold text-[34px] leading-none text-[#1A1D1A]"
              >
                {variety.name}
              </h2>
              <p className="mt-3 text-[14px] leading-[1.6] text-[#535852]">
                {variety.summary[locale]}
              </p>
              <div className="mt-3.5 flex flex-wrap gap-1.5">
                {variety.segments.map((seg) => (
                  <span
                    key={seg}
                    className="text-[11px] font-medium px-2.5 py-0.5 border border-[#DCD9D0] bg-[#F7F6F2] text-[#1A1D1A]"
                  >
                    {segLabels[seg]}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* 4-Cell Summary Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 border border-[#DCD9D0] divide-y sm:divide-y-0 sm:divide-x divide-[#DCD9D0] bg-[#F7F6F2] tabular-nums">
            <div className="p-3">
              <div className="font-mono text-[10px] uppercase text-[#535852]">{t.maturity}</div>
              <div className="mt-1 text-[13px] font-semibold text-[#1A1D1A]">
                {variety.maturityLabel[locale]} ({variety.maturityScore})
              </div>
            </div>
            <div className="p-3">
              <div className="font-mono text-[10px] uppercase text-[#535852]">{t.cookingType}</div>
              <div className="mt-1 text-[13px] font-semibold text-[#1A1D1A]">
                {variety.cookingType} · {variety.cookingLabel[locale]}
              </div>
            </div>
            <div className="p-3">
              <div className="font-mono text-[10px] uppercase text-[#535852]">{t.skinFlesh}</div>
              <div className="mt-1 text-[13px] font-semibold text-[#1A1D1A]">
                {variety.skinNote[locale]} / {variety.fleshColor[locale]}
              </div>
            </div>
            <div className="p-3">
              <div className="font-mono text-[10px] uppercase text-[#535852]">{t.shape}</div>
              <div className="mt-1 text-[13px] font-semibold text-[#1A1D1A]">
                {variety.tuberShape[locale]}
              </div>
            </div>
          </div>

          {/* Key Strengths */}
          <div>
            <h3 className="font-mono text-[11px] uppercase tracking-[0.1em] text-[#B63E26] font-semibold mb-2.5">
              {t.highlightsTitle}
            </h3>
            <ul className="space-y-2">
              {variety.highlights[locale].map((bullet) => (
                <li key={bullet} className="flex items-start gap-2.5 text-[14px] text-[#1A1D1A]">
                  <CheckCircle2 className="w-4 h-4 text-[#1E4D32] shrink-0 mt-0.5" />
                  <span>{bullet}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Resistances Visual Bar Matrix */}
          <div>
            <h3 className="font-mono text-[11px] uppercase tracking-[0.1em] text-[#B63E26] font-semibold mb-3">
              {t.resistancesTitle}
            </h3>
            <div className="border border-[#DCD9D0] divide-y divide-[#E8E5DD] bg-[#FFFFFF]">
              {resistanceRows.map((row) => {
                const pct = row.score !== null ? Math.min(100, row.score * 10) : 0;
                const barColor =
                  row.score === null
                    ? 'bg-[#DCD9D0]'
                    : row.score >= 7.5
                      ? 'bg-[#1E4D32]'
                      : row.score >= 5.5
                        ? 'bg-[#9A6B2F]'
                        : 'bg-[#B63E26]';

                return (
                  <div key={row.label} className="px-4 py-2.5 flex items-center justify-between gap-4">
                    <span className="text-[13px] text-[#1A1D1A]">{row.label}</span>
                    <div className="flex items-center gap-3 shrink-0 w-[195px] sm:w-[240px]">
                      <div className="flex-1 h-2 bg-[#EFECE6] overflow-hidden">
                        <div className={`h-full ${barColor}`} style={{ width: `${pct}%` }} />
                      </div>
                      <span className="font-mono text-[12px] font-semibold text-[#1A1D1A] min-w-[78px] text-right whitespace-nowrap shrink-0 tabular-nums">
                        {row.score !== null ? `${row.score} / 10` : t.na}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Plant & Tuber + Quality Tables */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div>
              <h3 className="font-mono text-[11px] uppercase tracking-[0.1em] text-[#535852] font-semibold mb-2">
                {t.plantTitle}
              </h3>
              <dl className="border border-[#DCD9D0] divide-y divide-[#E8E5DD] text-[13px]">
                <div className="px-3.5 py-2 flex justify-between gap-3">
                  <dt className="text-[#535852]">{t.grade}</dt>
                  <dd className="font-mono font-semibold">{variety.plantTraits.propagationGrade}</dd>
                </div>
                <div className="px-3.5 py-2 flex justify-between gap-3">
                  <dt className="text-[#535852]">{t.labels.yield}</dt>
                  <dd className="font-medium text-right">{variety.plantTraits.yieldPotential[locale]}</dd>
                </div>
                <div className="px-3.5 py-2 flex justify-between gap-3">
                  <dt className="text-[#535852]">{t.labels.tuberSize}</dt>
                  <dd className="font-medium text-right">{variety.plantTraits.tuberSize[locale]}</dd>
                </div>
                <div className="px-3.5 py-2 flex justify-between gap-3">
                  <dt className="text-[#535852]">{t.labels.eyeDepth}</dt>
                  <dd className="font-medium text-right">{variety.plantTraits.eyeDepth[locale]}</dd>
                </div>
                <div className="px-3.5 py-2 flex justify-between gap-3">
                  <dt className="text-[#535852]">{t.labels.dormancy}</dt>
                  <dd className="font-mono font-semibold tabular-nums">{variety.plantTraits.dormancyScore} / 10</dd>
                </div>
                <div className="px-3.5 py-2 flex justify-between gap-3">
                  <dt className="text-[#535852]">{t.labels.storability}</dt>
                  <dd className="font-medium text-right">{variety.plantTraits.storability[locale]}</dd>
                </div>
              </dl>
            </div>

            <div>
              <h3 className="font-mono text-[11px] uppercase tracking-[0.1em] text-[#535852] font-semibold mb-2">
                {t.qualityTitle}
              </h3>
              <dl className="border border-[#DCD9D0] divide-y divide-[#E8E5DD] text-[13px]">
                <div className="px-3.5 py-2 flex justify-between gap-3">
                  <dt className="text-[#535852]">{t.labels.dryMatter}</dt>
                  <dd className="font-mono font-semibold tabular-nums">{variety.qualitySpecs.dryMatterPct}</dd>
                </div>
                <div className="px-3.5 py-2 flex justify-between gap-3">
                  <dt className="text-[#535852]">{t.labels.uww}</dt>
                  <dd className="font-mono font-semibold tabular-nums">{variety.qualitySpecs.underwaterWeight} g</dd>
                </div>
                <div className="px-3.5 py-2 flex justify-between gap-3">
                  <dt className="text-[#535852]">{t.labels.bruising}</dt>
                  <dd className="font-mono font-semibold tabular-nums">{variety.qualitySpecs.bruisingTolerance} / 10</dd>
                </div>
                <div className="px-3.5 py-2 flex justify-between gap-3">
                  <dt className="text-[#535852]">{t.labels.storageTemp}</dt>
                  <dd className="font-mono font-semibold tabular-nums">{variety.qualitySpecs.storageTemp}</dd>
                </div>
                <div className="px-3.5 py-2 flex flex-col gap-0.5">
                  <dt className="text-[#535852]">{t.labels.metribuzin}</dt>
                  <dd className="font-medium text-[#1A1D1A]">{variety.qualitySpecs.metribuzinNote[locale]}</dd>
                </div>
                <div className="px-3.5 py-2 flex flex-col gap-0.5">
                  <dt className="text-[#535852]">{t.labels.spacing}</dt>
                  <dd className="font-medium text-[#1A1D1A]">{variety.qualitySpecs.spacingNote[locale]}</dd>
                </div>
              </dl>
            </div>
          </div>

          {downloadNotice && (
            <div className="border border-[#C6DBC9] bg-[#EAF2EC] text-[#1E4D32] px-4 py-2.5 text-[13px] font-medium">
              {t.downloadedToast}
            </div>
          )}
        </div>

        {/* Sticky Footer CTAs */}
        <div className="px-6 py-4 border-t border-[#DCD9D0] bg-[#F7F6F2] flex flex-col sm:flex-row gap-3 shrink-0">
          <button
            type="button"
            onClick={handlePrintSpec}
            className="flex-1 inline-flex items-center justify-center gap-2 border border-[#1A1D1A] bg-white hover:bg-[#EFECE6] text-[#1A1D1A] px-4 py-3 text-[13px] font-medium cursor-pointer transition-colors"
          >
            <FileDown className="w-4 h-4" />
            <span>{t.downloadPdf}</span>
          </button>
          <button
            type="button"
            onClick={() => onInquireVariety(variety.name)}
            className="flex-1 inline-flex items-center justify-center gap-2 bg-[#1E4D32] hover:bg-[#153824] text-white px-4 py-3 text-[13px] font-medium cursor-pointer transition-colors"
          >
            <Send className="w-4 h-4" />
            <span>
              {t.inquireBtn} {variety.name}
            </span>
          </button>
        </div>
      </div>
    </div>
  );
};
