import React, { useEffect } from 'react';
import { X } from 'lucide-react';
import { Locale, PotatoVariety } from '../types/variety';
import { getCopy } from '../data/translations';

interface CompareModalProps {
  isOpen: boolean;
  varieties: PotatoVariety[];
  locale: Locale;
  onClose: () => void;
  onSelectVariety: (v: PotatoVariety) => void;
}

export const CompareModal: React.FC<CompareModalProps> = ({
  isOpen,
  varieties,
  locale,
  onClose,
  onSelectVariety,
}) => {
  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen || varieties.length < 2) return null;

  const t = getCopy(locale).drawer;

  const numericRows: Array<{
    label: string;
    getVal: (v: PotatoVariety) => number | null;
    suffix?: string;
  }> = [
    { label: t.maturity, getVal: (v) => v.maturityScore, suffix: '/10' },
    { label: t.labels.uww, getVal: (v) => v.qualitySpecs.underwaterWeight, suffix: ' g' },
    { label: t.labels.dormancy, getVal: (v) => v.plantTraits.dormancyScore, suffix: '/10' },
    { label: t.labels.blightFoliage, getVal: (v) => v.resistances.lateBlightFoliage, suffix: '/10' },
    { label: t.labels.blightTuber, getVal: (v) => v.resistances.lateBlightTuber, suffix: '/10' },
    { label: t.labels.virusYn, getVal: (v) => v.resistances.virusYn, suffix: '/10' },
    { label: t.labels.scab, getVal: (v) => v.resistances.commonScab, suffix: '/10' },
  ];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50"
      role="dialog"
      aria-modal="true"
      onClick={onClose}
    >
      <div
        className="w-full max-w-[960px] max-h-[90vh] bg-white border border-[#DCD9D0] flex flex-col overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-6 py-4 bg-[#F7F6F2] border-b border-[#DCD9D0] flex items-center justify-between">
          <div>
            <div className="font-mono text-[11px] uppercase tracking-wider text-[#B63E26]">
              AGRICO × TRIANA MATRIX
            </div>
            <h3 className="font-display font-bold text-[22px] text-[#1A1D1A]">
              {locale === 'sk' ? 'Porovnanie vybraných odrôd' : 'Variety Side-by-Side Comparison'}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={t.close}
            className="w-9 h-9 border border-[#DCD9D0] bg-white flex items-center justify-center text-[#1A1D1A] cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="overflow-auto flex-1">
          <table className="w-full text-left border-collapse text-[13px] tabular-nums">
            <thead>
              <tr className="border-b border-[#DCD9D0] bg-[#F7F6F2]">
                <th className="p-4 font-mono text-[11px] uppercase text-[#535852] w-48">
                  {locale === 'sk' ? 'Agronomický parameter' : 'Agronomic Trait'}
                </th>
                {varieties.map((v) => (
                  <th key={v.id} className="p-4 border-l border-[#DCD9D0] min-w-[180px]">
                    <div className="flex items-center gap-3">
                      <img
                        src={v.image}
                        alt={v.name}
                        className="w-14 h-10 object-cover bg-[#EFECE6] border border-[#DCD9D0]"
                      />
                      <div>
                        <button
                          type="button"
                          onClick={() => {
                            onClose();
                            onSelectVariety(v);
                          }}
                          className="font-display font-bold text-[18px] text-[#1A1D1A] hover:text-[#1E4D32] cursor-pointer"
                        >
                          {v.name}
                        </button>
                        <div className="text-[11px] font-normal text-[#535852]">
                          {v.maturityLabel[locale]} · Typ {v.cookingType}
                        </div>
                      </div>
                    </div>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E8E5DD]">
              <tr>
                <td className="p-3.5 font-medium text-[#535852]">{t.skinFlesh}</td>
                {varieties.map((v) => (
                  <td key={v.id} className="p-3.5 border-l border-[#E8E5DD] text-[#1A1D1A]">
                    {v.skinNote[locale]} / {v.fleshColor[locale]}
                  </td>
                ))}
              </tr>
              <tr>
                <td className="p-3.5 font-medium text-[#535852]">{t.labels.dryMatter}</td>
                {varieties.map((v) => (
                  <td key={v.id} className="p-3.5 border-l border-[#E8E5DD] font-mono font-semibold">
                    {v.qualitySpecs.dryMatterPct}
                  </td>
                ))}
              </tr>
              <tr>
                <td className="p-3.5 font-medium text-[#535852]">{t.labels.storageTemp}</td>
                {varieties.map((v) => (
                  <td key={v.id} className="p-3.5 border-l border-[#E8E5DD] font-mono">
                    {v.qualitySpecs.storageTemp}
                  </td>
                ))}
              </tr>
              {numericRows.map((row) => {
                const nums = varieties
                  .map((v) => row.getVal(v))
                  .filter((n): n is number => n !== null);
                const maxVal = nums.length ? Math.max(...nums) : null;

                return (
                  <tr key={row.label}>
                    <td className="p-3.5 font-medium text-[#535852]">{row.label}</td>
                    {varieties.map((v) => {
                      const val = row.getVal(v);
                      const isBest = val !== null && maxVal !== null && val === maxVal;
                      return (
                        <td
                          key={v.id}
                          className={`p-3.5 border-l border-[#E8E5DD] font-mono ${
                            isBest ? 'bg-[#EAF2EC] text-[#1E4D32] font-bold' : 'text-[#1A1D1A]'
                          }`}
                        >
                          {val !== null ? `${val}${row.suffix ?? ''}` : t.na}
                        </td>
                      );
                    })}
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
