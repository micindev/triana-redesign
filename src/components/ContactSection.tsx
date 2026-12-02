import React, { useEffect, useState } from 'react';
import {
  Building2,
  CheckCircle2,
  ExternalLink,
  Mail,
  MapPin,
  Phone,
  Send,
  Warehouse,
} from 'lucide-react';
import { Locale, PotatoVariety } from '../types/variety';
import { getCopy } from '../data/translations';

interface ContactSectionProps {
  locale: Locale;
  varieties: PotatoVariety[];
  preselectedVariety: string;
}

export const ContactSection: React.FC<ContactSectionProps> = ({
  locale,
  varieties,
  preselectedVariety,
}) => {
  const t = getCopy(locale).contactSection;
  const [activeTab, setActiveTab] = useState<'seed' | 'ware'>('seed');
  const [variety, setVariety] = useState<string>(preselectedVariety || '');
  const [packaging, setPackaging] = useState<string>(t.form.packOptions[0]);
  const [volume, setVolume] = useState<string>('');
  const [wareType, setWareType] = useState<string>(t.form.wareOptions[0]);
  const [company, setCompany] = useState<string>('');
  const [email, setEmail] = useState<string>('');
  const [phone, setPhone] = useState<string>('');
  const [delivery, setDelivery] = useState<string>(t.form.deliveryOptions[0]);
  const [note, setNote] = useState<string>('');
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  useEffect(() => {
    if (preselectedVariety) {
      setActiveTab('seed');
      setVariety(preselectedVariety);
      setSubmittedRef(null);
    }
  }, [preselectedVariety]);

  useEffect(() => {
    setPackaging(t.form.packOptions[0]);
    setWareType(t.form.wareOptions[0]);
    setDelivery(t.form.deliveryOptions[0]);
  }, [locale]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const refId = `TR-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`;
    setSubmittedRef(refId);
  };

  return (
    <section id="kontakt" className="py-14 sm:py-20 bg-[#FFFFFF] border-b border-[#DCD9D0]">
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

        <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left 7 Cols: Interactive Order & B2B Inquiry Form */}
          <div className="lg:col-span-7 border border-[#DCD9D0] bg-[#F7F6F2]">
            {/* Tab Header */}
            <div className="grid grid-cols-2 border-b border-[#DCD9D0]">
              <button
                type="button"
                onClick={() => {
                  setActiveTab('seed');
                  setSubmittedRef(null);
                }}
                className={`px-4 py-4 text-left font-display font-semibold text-[15px] transition-colors cursor-pointer ${
                  activeTab === 'seed'
                    ? 'bg-white text-[#1E4D32] border-b-2 border-b-[#1E4D32]'
                    : 'bg-[#F7F6F2] text-[#535852] hover:text-[#1A1D1A]'
                }`}
              >
                {t.tabs.seed}
              </button>
              <button
                type="button"
                onClick={() => {
                  setActiveTab('ware');
                  setSubmittedRef(null);
                }}
                className={`px-4 py-4 text-left font-display font-semibold text-[15px] border-l border-[#DCD9D0] transition-colors cursor-pointer ${
                  activeTab === 'ware'
                    ? 'bg-white text-[#1E4D32] border-b-2 border-b-[#1E4D32]'
                    : 'bg-[#F7F6F2] text-[#535852] hover:text-[#1A1D1A]'
                }`}
              >
                {t.tabs.ware}
              </button>
            </div>

            {submittedRef ? (
              <div className="p-8 sm:p-10 bg-white">
                <div className="inline-flex items-center gap-2 font-mono text-[12px] text-[#1E4D32] bg-[#EAF2EC] px-3 py-1">
                  <CheckCircle2 className="w-4 h-4" />
                  <span>REF: {submittedRef}</span>
                </div>
                <h3 className="mt-4 font-display font-bold text-[24px] text-[#1A1D1A]">
                  {t.form.successTitle}
                </h3>
                <p className="mt-2.5 text-[15px] leading-[1.6] text-[#535852]">
                  {t.form.successDesc}
                </p>

                <div className="mt-6 p-4 bg-[#F7F6F2] border border-[#DCD9D0] text-[13px] space-y-1 tabular-nums">
                  <div>
                    <span className="text-[#535852]">{t.form.company.replace(/ \*$/, '')}:</span>{' '}
                    <span className="font-semibold text-[#1A1D1A]">{company}</span>
                  </div>
                  {activeTab === 'seed' && (
                    <div>
                      <span className="text-[#535852]">{t.form.variety}:</span>{' '}
                      <span className="font-semibold text-[#1E4D32]">
                        {variety || t.form.anyVariety}
                      </span>
                    </div>
                  )}
                  <div>
                    <span className="text-[#535852]">{t.form.phone.replace(/ \*$/, '')}:</span>{' '}
                    <span className="font-mono font-medium">{phone}</span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setSubmittedRef(null)}
                  className="mt-6 border border-[#1A1D1A] bg-white hover:bg-[#F7F6F2] text-[#1A1D1A] px-5 py-2.5 text-[14px] font-medium cursor-pointer"
                >
                  {t.form.newInquiry}
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="p-6 sm:p-8 bg-white space-y-5">
                {activeTab === 'seed' ? (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block font-mono text-[11px] uppercase tracking-wider text-[#535852] mb-1.5">
                        {t.form.variety}
                      </label>
                      <select
                        value={variety}
                        onChange={(e) => setVariety(e.target.value)}
                        className="w-full bg-[#F7F6F2] border border-[#DCD9D0] focus:border-[#1E4D32] focus:outline-none px-3.5 py-2.5 text-[14px] text-[#1A1D1A]"
                      >
                        <option value="">{t.form.anyVariety}</option>
                        {varieties.map((v) => (
                          <option key={v.id} value={v.name}>
                            {v.name} ({v.maturityLabel[locale]} · Typ {v.cookingType})
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="block font-mono text-[11px] uppercase tracking-wider text-[#535852] mb-1.5">
                        {t.form.packaging}
                      </label>
                      <select
                        value={packaging}
                        onChange={(e) => setPackaging(e.target.value)}
                        className="w-full bg-[#F7F6F2] border border-[#DCD9D0] focus:border-[#1E4D32] focus:outline-none px-3.5 py-2.5 text-[14px] text-[#1A1D1A]"
                      >
                        {t.form.packOptions.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>
                ) : (
                  <div>
                    <label className="block font-mono text-[11px] uppercase tracking-wider text-[#535852] mb-1.5">
                      {t.form.wareType}
                    </label>
                    <select
                      value={wareType}
                      onChange={(e) => setWareType(e.target.value)}
                      className="w-full bg-[#F7F6F2] border border-[#DCD9D0] focus:border-[#1E4D32] focus:outline-none px-3.5 py-2.5 text-[14px] text-[#1A1D1A]"
                    >
                      {t.form.wareOptions.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block font-mono text-[11px] uppercase tracking-wider text-[#535852] mb-1.5">
                      {t.form.volume}
                    </label>
                    <input
                      type="text"
                      value={volume}
                      onChange={(e) => setVolume(e.target.value)}
                      placeholder={t.form.volumePlaceholder}
                      className="w-full bg-[#F7F6F2] border border-[#DCD9D0] focus:border-[#1E4D32] focus:outline-none px-3.5 py-2.5 text-[14px] text-[#1A1D1A]"
                    />
                  </div>

                  <div>
                    <label className="block font-mono text-[11px] uppercase tracking-wider text-[#535852] mb-1.5">
                      {t.form.delivery}
                    </label>
                    <select
                      value={delivery}
                      onChange={(e) => setDelivery(e.target.value)}
                      className="w-full bg-[#F7F6F2] border border-[#DCD9D0] focus:border-[#1E4D32] focus:outline-none px-3.5 py-2.5 text-[14px] text-[#1A1D1A]"
                    >
                      {t.form.deliveryOptions.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="sm:col-span-3">
                    <label className="block font-mono text-[11px] uppercase tracking-wider text-[#535852] mb-1.5">
                      {t.form.company}
                    </label>
                    <input
                      type="text"
                      required
                      value={company}
                      onChange={(e) => setCompany(e.target.value)}
                      className="w-full bg-[#F7F6F2] border border-[#DCD9D0] focus:border-[#1E4D32] focus:outline-none px-3.5 py-2.5 text-[14px] text-[#1A1D1A]"
                    />
                  </div>

                  <div className="sm:col-span-2">
                    <label className="block font-mono text-[11px] uppercase tracking-wider text-[#535852] mb-1.5">
                      {t.form.email}
                    </label>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full bg-[#F7F6F2] border border-[#DCD9D0] focus:border-[#1E4D32] focus:outline-none px-3.5 py-2.5 text-[14px] text-[#1A1D1A]"
                    />
                  </div>

                  <div>
                    <label className="block font-mono text-[11px] uppercase tracking-wider text-[#535852] mb-1.5">
                      {t.form.phone}
                    </label>
                    <input
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+421 9XX XXX XXX"
                      className="w-full bg-[#F7F6F2] border border-[#DCD9D0] focus:border-[#1E4D32] focus:outline-none px-3.5 py-2.5 text-[14px] text-[#1A1D1A]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block font-mono text-[11px] uppercase tracking-wider text-[#535852] mb-1.5">
                    {t.form.note}
                  </label>
                  <textarea
                    rows={3}
                    value={note}
                    onChange={(e) => setNote(e.target.value)}
                    className="w-full bg-[#F7F6F2] border border-[#DCD9D0] focus:border-[#1E4D32] focus:outline-none px-3.5 py-2.5 text-[14px] text-[#1A1D1A]"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center gap-2.5 bg-[#1E4D32] hover:bg-[#153824] text-white font-medium text-[15px] px-6 py-3.5 transition-colors cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                  <span>{activeTab === 'seed' ? t.form.submitSeed : t.form.submitWare}</span>
                </button>
              </form>
            )}
          </div>

          {/* Right 5 Cols: Real Verified TRIANA Contacts, Warehouse & HQ */}
          <div className="lg:col-span-5 space-y-5">
            {/* Key Contacts */}
            <div className="border border-[#DCD9D0] bg-[#F7F6F2] p-6">
              <div className="font-mono text-[11px] uppercase tracking-[0.1em] text-[#B63E26] font-semibold">
                {t.cards.peopleTitle}
              </div>

              <div className="mt-4 divide-y divide-[#DCD9D0]">
                <div className="pb-4">
                  <div className="font-display font-bold text-[18px] text-[#1A1D1A]">
                    Ing. Veronika Bezáková
                  </div>
                  <div className="text-[13px] text-[#535852]">{t.cards.salesRole}</div>
                  <div className="mt-2.5 flex flex-col gap-1.5 text-[13px] font-mono tabular-nums">
                    <a
                      href="tel:+421903715342"
                      className="inline-flex items-center gap-2 text-[#1E4D32] font-semibold hover:underline"
                    >
                      <Phone className="w-3.5 h-3.5" />
                      +421 903 715 342
                    </a>
                    <a
                      href="mailto:objednavky@triana.sk"
                      className="inline-flex items-center gap-2 text-[#1A1D1A] hover:text-[#1E4D32] hover:underline"
                    >
                      <Mail className="w-3.5 h-3.5" />
                      objednavky@triana.sk
                    </a>
                  </div>
                </div>

                <div className="pt-4">
                  <div className="font-display font-bold text-[18px] text-[#1A1D1A]">
                    Bc. Viliam Bezák ml.
                  </div>
                  <div className="text-[13px] text-[#535852]">{t.cards.directorRole}</div>
                  <div className="mt-2.5 flex flex-col gap-1.5 text-[13px] font-mono tabular-nums">
                    <a
                      href="tel:+421903777342"
                      className="inline-flex items-center gap-2 text-[#1E4D32] font-semibold hover:underline"
                    >
                      <Phone className="w-3.5 h-3.5" />
                      +421 903 777 342
                    </a>
                    <a
                      href="mailto:bezak.jr@triana.sk"
                      className="inline-flex items-center gap-2 text-[#1A1D1A] hover:text-[#1E4D32] hover:underline"
                    >
                      <Mail className="w-3.5 h-3.5" />
                      bezak.jr@triana.sk
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Warehouse Čierny Brod */}
            <div className="border border-[#DCD9D0] bg-white p-6">
              <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.1em] text-[#1E4D32] font-semibold">
                <Warehouse className="w-4 h-4" />
                <span>{t.cards.warehouseTitle}</span>
              </div>
              <div className="mt-2.5 font-display font-bold text-[18px] text-[#1A1D1A]">
                TRIANA — Čierny Brod 450
              </div>
              <div className="text-[14px] text-[#535852]">925 08 Čierny Brod, okr. Galanta</div>

              <div className="mt-3.5 p-3.5 bg-[#F9ECE8] border border-[#ECC8BF] text-[13px] leading-snug text-[#7D2616]">
                {t.cards.pickupNotice}
              </div>

              <a
                href="https://www.google.com/maps/search/?api=1&query=48.145198,17.654768"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#1E4D32] hover:underline"
              >
                <MapPin className="w-3.5 h-3.5" />
                <span>{t.cards.mapLink}</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>

            {/* Bratislava Billing HQ */}
            <div className="border border-[#DCD9D0] bg-[#F7F6F2] p-6">
              <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.1em] text-[#535852] font-semibold">
                <Building2 className="w-4 h-4" />
                <span>{t.cards.hqTitle}</span>
              </div>
              <div className="mt-2.5 text-[14px] text-[#1A1D1A] space-y-1 tabular-nums">
                <div className="font-bold">TRIANA spol. s r.o.</div>
                <div>Bartókova 6, 811 02 Bratislava</div>
                <div className="font-mono text-[13px] text-[#535852] pt-1">
                  IČO: 31386792 · IČ DPH: SK2020311436
                </div>
                <div className="pt-1">
                  <a
                    href="mailto:info@triana.sk"
                    className="font-mono text-[13px] text-[#1E4D32] hover:underline"
                  >
                    info@triana.sk
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
