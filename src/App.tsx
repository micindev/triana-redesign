import { useEffect, useRef, useState } from 'react';
import { VARIETIES } from './data/varieties';
import {
  CookingType,
  Locale,
  MaturityId,
  PotatoVariety,
  SegmentId,
  SkinColor,
} from './types/variety';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { SortKey, VarietyCatalog } from './components/VarietyCatalog';
import { VarietyDrawer } from './components/VarietyDrawer';
import { CompareModal } from './components/CompareModal';
import { MarketSegments } from './components/MarketSegments';
import { QualityAndLogistics } from './components/QualityAndLogistics';
import { AgronomyAndAbout } from './components/AgronomyAndAbout';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';

export function App() {
  const [locale, setLocale] = useState<Locale>('sk');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedSegment, setSelectedSegment] = useState<SegmentId | 'all'>('all');
  const [selectedMaturity, setSelectedMaturity] = useState<MaturityId | 'all'>('all');
  const [selectedCooking, setSelectedCooking] = useState<CookingType | 'all'>('all');
  const [selectedSkin, setSelectedSkin] = useState<SkinColor | 'all'>('all');
  const [nextGenOnly, setNextGenOnly] = useState(false);
  const [sortBy, setSortBy] = useState<SortKey>('recommended');

  const [activeVariety, setActiveVariety] = useState<PotatoVariety | null>(null);
  const [compareIds, setCompareIds] = useState<string[]>([]);
  const [compareOpen, setCompareOpen] = useState(false);
  const [preselectedVariety, setPreselectedVariety] = useState('');

  const searchInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  const handleResetFilters = () => {
    setSearchQuery('');
    setSelectedSegment('all');
    setSelectedMaturity('all');
    setSelectedCooking('all');
    setSelectedSkin('all');
    setNextGenOnly(false);
    setSortBy('recommended');
  };

  const handleQuickSearch = () => {
    const el = document.getElementById('odrody');
    el?.scrollIntoView({ behavior: 'smooth' });
    setTimeout(() => {
      searchInputRef.current?.focus();
    }, 350);
  };

  const handleToggleCompare = (id: string) => {
    setCompareIds((prev) => {
      if (prev.includes(id)) return prev.filter((item) => item !== id);
      if (prev.length >= 3) return prev;
      return [...prev, id];
    });
  };

  const handleInquireVariety = (varietyName: string) => {
    setActiveVariety(null);
    setPreselectedVariety(varietyName);
    setTimeout(() => {
      document.getElementById('kontakt')?.scrollIntoView({ behavior: 'smooth' });
    }, 80);
  };

  const handleFilterBySegment = (segment: SegmentId) => {
    handleResetFilters();
    setSelectedSegment(segment);
    document.getElementById('odrody')?.scrollIntoView({ behavior: 'smooth' });
  };

  const compareVarieties = compareIds
    .map((id) => VARIETIES.find((v) => v.id === id))
    .filter((v): v is PotatoVariety => Boolean(v));

  return (
    <div className="min-h-screen flex flex-col bg-[#F7F6F2] text-[#1A1D1A]">
      <Header
        locale={locale}
        onLocaleChange={setLocale}
        onQuickSearch={handleQuickSearch}
      />

      <main className="flex-1">
        <Hero locale={locale} />

        <VarietyCatalog
          locale={locale}
          varieties={VARIETIES}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          selectedSegment={selectedSegment}
          onSegmentChange={setSelectedSegment}
          selectedMaturity={selectedMaturity}
          onMaturityChange={setSelectedMaturity}
          selectedCooking={selectedCooking}
          onCookingChange={setSelectedCooking}
          selectedSkin={selectedSkin}
          onSkinChange={setSelectedSkin}
          nextGenOnly={nextGenOnly}
          onNextGenChange={setNextGenOnly}
          sortBy={sortBy}
          onSortChange={setSortBy}
          onResetFilters={handleResetFilters}
          onSelectVariety={setActiveVariety}
          compareIds={compareIds}
          onToggleCompare={handleToggleCompare}
          onOpenCompare={() => setCompareOpen(true)}
          onClearCompare={() => setCompareIds([])}
          searchInputRef={searchInputRef}
        />

        <MarketSegments locale={locale} onFilterBySegment={handleFilterBySegment} />

        <QualityAndLogistics locale={locale} />

        <AgronomyAndAbout locale={locale} />

        <ContactSection
          locale={locale}
          varieties={VARIETIES}
          preselectedVariety={preselectedVariety}
        />
      </main>

      <Footer locale={locale} />

      <VarietyDrawer
        variety={activeVariety}
        locale={locale}
        onClose={() => setActiveVariety(null)}
        onInquireVariety={handleInquireVariety}
      />

      <CompareModal
        isOpen={compareOpen}
        varieties={compareVarieties}
        locale={locale}
        onClose={() => setCompareOpen(false)}
        onSelectVariety={setActiveVariety}
      />
    </div>
  );
}

export default App;
