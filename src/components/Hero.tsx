import React, { useEffect, useRef, useState } from 'react';
import { ArrowDownRight, ArrowRight, Check, Pause, Play } from 'lucide-react';
import { Locale } from '../types/variety';
import { getCopy } from '../data/translations';

interface HeroProps {
  locale: Locale;
}

export const Hero: React.FC<HeroProps> = ({ locale }) => {
  const t = getCopy(locale).hero;
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(true);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const videoEl = videoRef.current;
    if (!videoEl) return;

    if (prefersReducedMotion) {
      videoEl.pause();
      setIsPlaying(false);
    }
  }, []);

  const togglePlayback = () => {
    const videoEl = videoRef.current;
    if (!videoEl) return;

    if (videoEl.paused) {
      void videoEl.play();
      setIsPlaying(true);
    } else {
      videoEl.pause();
      setIsPlaying(false);
    }
  };

  return (
    <section aria-label={t.tagline}>
      {/* Full-Bleed Ambient Video Stage (Agrico Umbrella Architecture) */}
      <div className="relative overflow-hidden bg-[#1A1D1A] min-h-[540px] sm:min-h-[600px] lg:min-h-[650px] flex items-center">
        <video
          ref={videoRef}
          autoPlay
          loop
          muted
          playsInline
          poster={`${import.meta.env.BASE_URL}images/hero-field.jpg`}
          className="absolute inset-0 w-full h-full object-cover"
        >
          <source src={`${import.meta.env.BASE_URL}video/agrico-hero.mp4`} type="video/mp4" />
        </video>

        {/* Directional Dark-Soil Scrim for High-Contrast Editorial Readability */}
        <div
          aria-hidden="true"
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(95deg, rgba(18, 22, 18, 0.86) 0%, rgba(18, 22, 18, 0.58) 54%, rgba(18, 22, 18, 0.24) 100%)',
          }}
        />
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#121612]/55 to-transparent"
        />

        {/* Foreground Editorial Copy */}
        <div className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-10 pt-14 pb-24 sm:pt-20 sm:pb-28 lg:py-28 relative z-10 w-full">
          <div className="max-w-[780px]">
            <div className="inline-flex items-center gap-2.5 bg-[#1A1D1A]/80 border border-white/25 text-[#E5E3DC] font-mono text-[11px] uppercase tracking-[0.12em] px-3.5 py-1.5 mb-5">
              <span className="w-1.5 h-1.5 bg-[#B63E26] shrink-0" aria-hidden="true" />
              <span>{t.eyebrow}</span>
            </div>

            <h1 className="font-display font-bold uppercase text-[36px] sm:text-[52px] lg:text-[64px] leading-[0.98] tracking-[-0.025em] text-white">
              <span className="block">{t.headlineLines[0]}</span>
              <span className="block">{t.headlineLines[1]}</span>
              <span className="block text-[#D8E7DC]">{t.headlineLines[2]}</span>
            </h1>

            <p className="mt-4 font-display font-semibold text-[19px] sm:text-[24px] text-[#F2EFE7] tracking-[-0.01em]">
              {t.tagline}
            </p>

            <p className="mt-3 text-[15px] sm:text-[17px] leading-[1.6] text-[#D7DBD6] max-w-[56ch]">
              {t.subtitle}
            </p>

            <div className="mt-8 flex flex-col sm:flex-row gap-3.5">
              <a
                href="#odrody"
                className="inline-flex items-center justify-center gap-2.5 bg-[#1E4D32] hover:bg-[#153824] text-white border border-[#2D6E49] font-medium text-[15px] px-6 py-3.5 transition-colors"
              >
                <span>{t.primaryCta}</span>
                <ArrowDownRight className="w-4 h-4" />
              </a>
              <a
                href="#kontakt"
                className="inline-flex items-center justify-center gap-2.5 bg-white hover:bg-[#EFECE6] text-[#1A1D1A] font-medium text-[15px] px-6 py-3.5 transition-colors"
              >
                <span>{t.secondaryCta}</span>
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>

        {/* Accessible Ambient Video Control */}
        <button
          type="button"
          onClick={togglePlayback}
          aria-pressed={!isPlaying}
          aria-label={isPlaying ? t.pauseVideo : t.playVideo}
          className="absolute right-4 sm:right-8 bottom-16 sm:bottom-20 z-20 inline-flex items-center gap-2 bg-[#1A1D1A]/85 hover:bg-[#1A1D1A] text-[#F7F6F2] border border-white/25 px-3 py-1.5 font-mono text-[11px] uppercase tracking-wider cursor-pointer transition-colors"
        >
          {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
          <span className="hidden sm:inline">{isPlaying ? t.pauseVideo : t.playVideo}</span>
        </button>
      </div>

      {/* Signature 3-Column Overlapping Architectural USP Card */}
      <div className="bg-[#F7F6F2] border-b border-[#DCD9D0] pb-12 sm:pb-16">
        <div className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-10 relative z-20 -mt-10 sm:-mt-14">
          <div className="bg-white border border-[#DCD9D0] shadow-[0_14px_34px_rgba(26,29,26,0.07)] grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-[#DCD9D0]">
            {t.usps.map((item) => (
              <div key={item.title} className="p-6 sm:p-8 flex items-start gap-4">
                <div
                  className="w-10 h-10 bg-[#1E4D32] text-white flex items-center justify-center shrink-0 mt-0.5"
                  aria-hidden="true"
                >
                  <Check className="w-5 h-5" />
                </div>
                <div className="min-w-0">
                  <div className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#B63E26] font-semibold">
                    {item.tag}
                  </div>
                  <h2 className="mt-1 font-display font-bold text-[20px] leading-snug text-[#1A1D1A]">
                    {item.title}
                  </h2>
                  <p className="mt-2 text-[14px] leading-[1.55] text-[#535852]">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
