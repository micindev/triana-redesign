import React, { useMemo } from 'react';
import {
  ArrowRight,
  Check,
  GitCompare,
  RotateCcw,
  Search,
  Shield,
  SlidersHorizontal,
} from 'lucide-react';
import {
  CookingType,
  Locale,
  MaturityId,
  PotatoVariety,
  SegmentId,
  SkinColor,
} from '../types/variety';
import { getCopy } from '../data/translations';

export type SortKey = 'recommended' | 'name' | 'earliest' | 'blight';

interface VarietyCatalogProps {
  locale: Locale;
  varieties: PotatoVariety[];
  searchQuery: string;
  onSearchChange: (v: string) => void;
  selectedSegment: SegmentId | 'all';
  onSegmentChange: (v: SegmentId | 'all') => void;
  selectedMaturity: MaturityId | 'all';
  onMaturityChange: (v: MaturityId | 'all') => void;
  selectedCooking: CookingType | 'all';
  onCookingChange: (v: CookingType | 'all') => void;
  selectedSkin: SkinColor | 'all';
  onSkinChange: (v: SkinColor | 'all') => void;
  nextGenOnly: boolean;
  onNextGenChange: (v: boolean) => void;
  sortBy: SortKey;
  onSortChange: (v: SortKey) => void;
  onResetFilters: () => void;
  onSelectVariety: (v: PotatoVariety) => void;
  compareIds: string[];
  onToggleCompare: (id: string) => void;
  onOpenCompare: () => void;
  onClearCompare: () => void;
  searchInputRef: React.RefObject<HTMLInputElement | null>;
}

const SEGMENTS: SegmentId[] = ['retail', 'traditional', 'processing', 'organic'];
const MATURITIES: MaturityId[] = ['very-early', 'early', 'mid-early', 'late'];
const COOKING_TYPES: CookingType[] = ['A', 'AB', 'B', 'BC', 'C'];
const SKINS: SkinColor[] = ['yellow', 'red'];

export const VarietyCatalog: React.FC<VarietyCatalogProps> = ({
  locale,
  varieties,
  searchQuery,
  onSearchChange,
  selectedSegment,
  onSegmentChange,
  selectedMaturity,
  onMaturityChange,
  selectedCooking,
  onCookingChange,
  selectedSkin,
  onSkinChange,
  nextGenOnly,
  onNextGenChange,
  sortBy,
  onSortChange,
  onResetFilters,
  onSelectVariety,
  compareIds,
  onToggleCompare,
  onOpenCompare,
  onClearCompare,
  searchInputRef,
}) => {
  const t = getCopy(locale).catalog;

  const hasActiveFilters =
    searchQuery.trim() !== '' ||
    selectedSegment !== 'all' ||
    selectedMaturity !== 'all' ||
    selectedCooking !== 'all' ||
    selectedSkin !== 'all' ||
    nextGenOnly;

  const filtered = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = varieties.filter((v) => {
      if (selectedSegment !== 'all' && !v.segments.includes(selectedSegment)) return false;
      if (selectedMaturity !== 'all' && v.maturityId !== selectedMaturity) return false;
      if (selectedCooking !== 'all' && v.cookingType !== selectedCooking) return false;
      if (selectedSkin !== 'all' && v.skinColor !== selectedSkin) return false;
      if (nextGenOnly && v.program !== 'next-generation') return false;
      if (q) {
        const haystack = [
          v.name,
          v.summary[locale],
          v.maturityLabel[locale],
          v.vegetationDays ?? '',
          v.cookingType,
          v.skinNote[locale],
          v.fleshColor[locale],
          ...v.highlights[locale],
        ]
          .join(' ')
          .toLowerCase();
        if (!haystack.includes(q)) return false;
      }
      return true;
    });

    if (sortBy === 'name') {
      return [...list].sort((a, b) => a.name.localeCompare(b.name, locale));
    }
    if (sortBy === 'earliest') {
      return [...list].sort((a, b) => b.maturityScore - a.maturityScore);
    }
    if (sortBy === 'blight') {
      return [...list].sort(
        (a, b) => b.resistances.lateBlightFoliage - a.resistances.lateBlightFoliage
      );
    }
    return list;
  }, [
    varieties,
    searchQuery,
    selectedSegment,
    selectedMaturity,
    selectedCooking,
    selectedSkin,
    nextGenOnly,
    sortBy,
    locale,
  ]);

  const segmentChipStyle = (seg: SegmentId, active: boolean) => {
    if (!active) return 'bg-white border-[#DCD9D0] text-[#1A1D1A] hover:border-[#1A1D1A]';
    if (seg === 'organic') return 'bg-[#1E4D32] border-[#1E4D32] text-white';
    if (seg === 'processing') return 'bg-[#9A6B2F] border-[#9A6B2F] text-white';
    if (seg === 'retail') return 'bg-[#B63E26] border-[#B63E26] text-white';
    return 'bg-[#1A1D1A] border-[#1A1D1A] text-white';
  };

  return (
    <section id="odrody" className="py-14 sm:py-20 border-b border-[#DCD9D0] bg-[#FFFFFF]">
      <div className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-10">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-[#DCD9D0]">
          <div>
            <div className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#B63E26] font-medium">
              {t.eyebrow}
            </div>
            <h2 className="mt-2 font-display font-bold text-[30px] sm:text-[38px] leading-[1.1] tracking-[-0.02em] text-[#1A1D1A]">
              {t.title}
            </h2>
            <p className="mt-3 text-[15px] sm:text-[16px] text-[#535852] max-w-[65ch] leading-[1.6]">
              {t.subtitle}
            </p>
          </div>

          <div className="flex items-center gap-3 shrink-0 font-mono text-[13px] tabular-nums bg-[#F7F6F2] border border-[#DCD9D0] px-4 py-2.5">
            <span className="text-[#535852]">{t.showing}</span>
            <span className="font-bold text-[#1E4D32] text-[15px]">{filtered.length}</span>
            <span className="text-[#535852]">
              {t.of} {varieties.length} {t.varietiesWord}
            </span>
          </div>
        </div>

        {/* Architectural Filter Matrix */}
        <div className="mt-6 bg-[#F7F6F2] border border-[#DCD9D0] p-5 sm:p-6">
          {/* Top Row: Search, Sort, NextGen Toggle, Reset */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center pb-5 border-b border-[#DCD9D0]">
            <div className="lg:col-span-5 relative">
              <Search className="w-4 h-4 text-[#535852] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                ref={searchInputRef}
                type="search"
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder={t.searchPlaceholder}
                aria-label={t.searchPlaceholder}
                className="w-full bg-white border border-[#DCD9D0] focus:border-[#1E4D32] focus:outline-none pl-10 pr-4 py-2.5 text-[14px] text-[#1A1D1A] placeholder:text-[#787D76]"
              />
            </div>

            <div className="lg:col-span-4">
              <button
                type="button"
                onClick={() => onNextGenChange(!nextGenOnly)}
                aria-pressed={nextGenOnly}
                className={`w-full flex items-center justify-between gap-2 px-3.5 py-2.5 border text-[13px] font-medium transition-colors cursor-pointer ${
                  nextGenOnly
                    ? 'bg-[#EAF2EC] border-[#1E4D32] text-[#1E4D32]'
                    : 'bg-white border-[#DCD9D0] text-[#1A1D1A] hover:border-[#1E4D32]'
                }`}
              >
                <span className="flex items-center gap-2 text-left">
                  <Shield className="w-4 h-4 shrink-0 text-[#1E4D32]" />
                  <span>{t.nextGenToggle}</span>
                </span>
                <span
                  className={`w-4 h-4 border flex items-center justify-center shrink-0 ${
                    nextGenOnly
                      ? 'bg-[#1E4D32] border-[#1E4D32] text-white'
                      : 'border-[#B6B3AA] bg-white'
                  }`}
                >
                  {nextGenOnly && <Check className="w-3 h-3" />}
                </span>
              </button>
            </div>

            <div className="lg:col-span-3 flex items-center justify-between lg:justify-end gap-2.5">
              <label className="flex items-center gap-2 text-[13px] text-[#535852] whitespace-nowrap">
                <SlidersHorizontal className="w-3.5 h-3.5" />
                <span>{t.sortLabel}</span>
              </label>
              <select
                value={sortBy}
                onChange={(e) => onSortChange(e.target.value as SortKey)}
                className="bg-white border border-[#DCD9D0] focus:border-[#1E4D32] focus:outline-none px-3 py-2 text-[13px] text-[#1A1D1A] cursor-pointer"
              >
                <option value="recommended">{t.sortOptions.recommended}</option>
                <option value="name">{t.sortOptions.name}</option>
                <option value="earliest">{t.sortOptions.earliest}</option>
                <option value="blight">{t.sortOptions.blight}</option>
              </select>
            </div>
          </div>

          {/* Filter Pills Row */}
          <div className="pt-5 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-5">
            {/* Segment */}
            <div>
              <div className="font-mono text-[11px] uppercase tracking-[0.1em] text-[#535852] mb-2">
                {t.filters.segment}
              </div>
              <div className="flex flex-wrap gap-1.5">
                {SEGMENTS.map((seg) => {
                  const active = selectedSegment === seg;
                  return (
                    <button
                      key={seg}
                      type="button"
                      onClick={() => onSegmentChange(active ? 'all' : seg)}
                      className={`px-2.5 py-1.5 text-[12px] font-medium border transition-colors cursor-pointer ${segmentChipStyle(
                        seg,
                        active
                      )}`}
                    >
                      {t.segments[seg]}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Maturity */}
            <div>
              <div className="font-mono text-[11px] uppercase tracking-[0.1em] text-[#535852] mb-2">
                {t.filters.maturity}
              </div>
              <div className="flex flex-wrap gap-1.5">
                {MATURITIES.map((mat) => {
                  const active = selectedMaturity === mat;
                  return (
                    <button
                      key={mat}
                      type="button"
                      onClick={() => onMaturityChange(active ? 'all' : mat)}
                      className={`px-2.5 py-1.5 text-[12px] font-medium border transition-colors cursor-pointer ${
                        active
                          ? 'bg-[#1A1D1A] border-[#1A1D1A] text-white'
                          : 'bg-white border-[#DCD9D0] text-[#1A1D1A] hover:border-[#1A1D1A]'
                      }`}
                    >
                      {t.maturities[mat]}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Cooking Type */}
            <div>
              <div className="font-mono text-[11px] uppercase tracking-[0.1em] text-[#535852] mb-2">
                {t.filters.cooking}
              </div>
              <div className="flex flex-wrap gap-1.5">
                {COOKING_TYPES.map((ct) => {
                  const active = selectedCooking === ct;
                  return (
                    <button
                      key={ct}
                      type="button"
                      onClick={() => onCookingChange(active ? 'all' : ct)}
                      className={`px-3 py-1.5 text-[12px] font-mono font-medium border transition-colors cursor-pointer tabular-nums ${
                        active
                          ? 'bg-[#1E4D32] border-[#1E4D32] text-white'
                          : 'bg-white border-[#DCD9D0] text-[#1A1D1A] hover:border-[#1E4D32]'
                      }`}
                    >
                      {ct}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Skin Color + Reset */}
            <div className="flex flex-col justify-between">
              <div>
                <div className="font-mono text-[11px] uppercase tracking-[0.1em] text-[#535852] mb-2">
                  {t.filters.skin}
                </div>
                <div className="flex flex-wrap items-center gap-1.5">
                  {SKINS.map((sk) => {
                    const active = selectedSkin === sk;
                    return (
                      <button
                        key={sk}
                        type="button"
                        onClick={() => onSkinChange(active ? 'all' : sk)}
                        className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-[12px] font-medium border transition-colors cursor-pointer ${
                          active
                            ? 'bg-[#1A1D1A] border-[#1A1D1A] text-white'
                            : 'bg-white border-[#DCD9D0] text-[#1A1D1A] hover:border-[#1A1D1A]'
                        }`}
                      >
                        <span
                          className={`w-2.5 h-2.5 rounded-full border border-black/20 ${
                            sk === 'yellow' ? 'bg-[#E5C158]' : 'bg-[#B63E26]'
                          }`}
                          aria-hidden="true"
                        />
                        {t.skins[sk]}
                      </button>
                    );
                  })}

                  {hasActiveFilters && (
                    <button
                      type="button"
                      onClick={onResetFilters}
                      className="ml-auto inline-flex items-center gap-1.5 px-2.5 py-1.5 text-[12px] font-medium text-[#B63E26] hover:underline cursor-pointer"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                      {t.reset}
                    </button>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Variety Grid or Empty State */}
        {filtered.length === 0 ? (
          <div className="mt-8 border border-[#DCD9D0] bg-[#F7F6F2] p-12 text-center">
            <p className="font-display font-semibold text-[20px] text-[#1A1D1A]">{t.emptyTitle}</p>
            <p className="mt-2 text-[14px] text-[#535852]">{t.emptyDesc}</p>
            <button
              type="button"
              onClick={onResetFilters}
              className="mt-5 inline-flex items-center gap-2 bg-[#1E4D32] text-white px-5 py-2.5 text-[14px] font-medium cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" />
              {t.reset}
            </button>
          </div>
        ) : (
          <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((variety) => {
              const isCompared = compareIds.includes(variety.id);
              const compareDisabled = !isCompared && compareIds.length >= 3;

              return (
                <article
                  key={variety.id}
                  className="group border border-[#DCD9D0] bg-white hover:border-[#1E4D32] transition-colors flex flex-col"
                >
                  {/* Studio Specimen Image Container */}
                  <button
                    type="button"
                    onClick={() => onSelectVariety(variety)}
                    className="relative aspect-[4/3] w-full bg-[#EFECE6] overflow-hidden border-b border-[#E8E5DD] text-left cursor-pointer"
                  >
                    <img
                      src={variety.image}
                      alt={`${variety.name} — ${variety.skinNote[locale]} / ${variety.fleshColor[locale]}`}
                      className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-300"
                    />

                    {/* Top Left Program Lineage Badge */}
                    <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
                      {variety.program === 'next-generation' && (
                        <span className="font-mono text-[10px] uppercase tracking-[0.08em] font-semibold bg-[#1E4D32] text-white px-2.5 py-1">
                          Next Generation
                        </span>
                      )}
                      {variety.program === 'original' && (
                        <span className="font-mono text-[10px] uppercase tracking-[0.08em] font-semibold bg-[#9A6B2F] text-white px-2.5 py-1">
                          The Original
                        </span>
                      )}
                    </div>

                    {/* Top Right Cooking Type Stamp */}
                    <span className="absolute top-3 right-3 font-mono text-[12px] font-semibold bg-white border border-[#DCD9D0] text-[#1A1D1A] px-2.5 py-1 tabular-nums">
                      Typ {variety.cookingType}
                    </span>
                  </button>

                  {/* Card Body */}
                  <div className="p-5 flex-1 flex flex-col">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <h3 className="font-display font-bold text-[24px] leading-tight text-[#1A1D1A]">
                          <button
                            type="button"
                            onClick={() => onSelectVariety(variety)}
                            className="hover:text-[#1E4D32] transition-colors text-left cursor-pointer"
                          >
                            {variety.name}
                          </button>
                        </h3>
                        <p className="mt-1 text-[13px] text-[#535852]">
                          {variety.skinNote[locale]} · {variety.fleshColor[locale]}
                        </p>
                      </div>
                    </div>

                    <p className="mt-3 text-[14px] leading-[1.55] text-[#535852] line-clamp-3">
                      {variety.summary[locale]}
                    </p>

                    {/* 3-Column Tabular Agronomic Strip */}
                    <div className="mt-4 pt-3.5 border-t border-[#E8E5DD] grid grid-cols-3 gap-2 tabular-nums">
                      <div>
                        <div className="font-mono text-[10px] uppercase tracking-wider text-[#535852]">
                          {t.card.maturity}
                        </div>
                        <div className="text-[13px] font-semibold text-[#1A1D1A] mt-0.5">
                          {variety.maturityLabel[locale]}
                        </div>
                      </div>
                      <div className="border-l border-[#E8E5DD] pl-2.5">
                        <div className="font-mono text-[10px] uppercase tracking-wider text-[#535852]">
                          {t.card.dryMatter}
                        </div>
                        <div className="font-mono text-[13px] font-semibold text-[#1A1D1A] mt-0.5">
                          {variety.qualitySpecs.dryMatterPct}
                        </div>
                      </div>
                      <div className="border-l border-[#E8E5DD] pl-2.5">
                        <div className="font-mono text-[10px] uppercase tracking-wider text-[#535852]">
                          {t.card.blight}
                        </div>
                        <div className="font-mono text-[13px] font-semibold text-[#1E4D32] mt-0.5">
                          {variety.resistances.lateBlightFoliage}/10
                        </div>
                      </div>
                    </div>

                    {/* Segments */}
                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {variety.segments.map((seg) => (
                        <span
                          key={seg}
                          className={`text-[11px] font-medium px-2 py-0.5 border ${
                            seg === 'organic'
                              ? 'bg-[#EAF2EC] border-[#C6DBC9] text-[#1E4D32]'
                              : seg === 'processing'
                                ? 'bg-[#F6EFE4] border-[#E4D3BA] text-[#7D531E]'
                                : seg === 'retail'
                                  ? 'bg-[#F9ECE8] border-[#ECC8BF] text-[#9D331E]'
                                  : 'bg-[#F7F6F2] border-[#DCD9D0] text-[#424741]'
                          }`}
                        >
                          {t.segments[seg]}
                        </span>
                      ))}
                    </div>

                    {/* Card Actions */}
                    <div className="mt-5 pt-4 border-t border-[#E8E5DD] flex items-center justify-between gap-3">
                      <button
                        type="button"
                        onClick={() => onSelectVariety(variety)}
                        className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#1E4D32] hover:text-[#153824] cursor-pointer"
                      >
                        <span>{t.card.detail}</span>
                        <ArrowRight className="w-4 h-4" />
                      </button>

                      <button
                        type="button"
                        disabled={compareDisabled}
                        onClick={() => onToggleCompare(variety.id)}
                        className={`inline-flex items-center gap-1.5 px-2.5 py-1 text-[12px] font-medium border transition-colors ${
                          isCompared
                            ? 'bg-[#1A1D1A] border-[#1A1D1A] text-white cursor-pointer'
                            : compareDisabled
                              ? 'bg-[#F7F6F2] border-[#E8E5DD] text-[#9A9E98] cursor-not-allowed'
                              : 'bg-white border-[#DCD9D0] text-[#535852] hover:border-[#1A1D1A] hover:text-[#1A1D1A] cursor-pointer'
                        }`}
                      >
                        <GitCompare className="w-3.5 h-3.5" />
                        <span>{isCompared ? t.card.compared : t.card.compare}</span>
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>

      {/* Sticky Bottom Comparison Tray */}
      {compareIds.length > 0 && (
        <div className="fixed bottom-4 left-1/2 -translate-x-1/2 z-30 w-[calc(100%-2rem)] max-w-[760px] bg-[#1A1D1A] text-[#F7F6F2] border border-[#3B403B] shadow-lg px-4 py-3 flex flex-wrap items-center justify-between gap-3 no-print">
          <div className="flex flex-wrap items-center gap-2 text-[13px]">
            <span className="text-[#B7C7BC] font-mono text-[11px] uppercase tracking-wider">
              {t.compareBar.selected}
            </span>
            {compareIds.map((id) => {
              const found = varieties.find((v) => v.id === id);
              if (!found) return null;
              return (
                <span
                  key={id}
                  className="bg-[#2D322D] border border-[#454B45] px-2.5 py-0.5 font-medium text-[12px]"
                >
                  {found.name}
                </span>
              );
            })}
            <span className="text-[11px] text-[#9A9E98]">({t.compareBar.limitNote})</span>
          </div>

          <div className="flex items-center gap-2.5 ml-auto">
            <button
              type="button"
              onClick={onClearCompare}
              className="text-[12px] text-[#C8C6BE] hover:text-white underline cursor-pointer"
            >
              {t.compareBar.clear}
            </button>
            <button
              type="button"
              disabled={compareIds.length < 2}
              onClick={onOpenCompare}
              className={`px-3.5 py-1.5 text-[13px] font-medium transition-colors ${
                compareIds.length >= 2
                  ? 'bg-[#1E4D32] hover:bg-[#276340] text-white cursor-pointer'
                  : 'bg-[#3B403B] text-[#9A9E98] cursor-not-allowed'
              }`}
            >
              {t.compareBar.open} ({compareIds.length})
            </button>
          </div>
        </div>
      )}
    </section>
  );
};
