import {ArrowRight, MapPin, Zap} from 'lucide-react';
import {IMAGES, STORE_CONFIG} from '../data/storeData';
import {SmartImage} from './SmartImage';
import {InstagramButton} from './InstagramButton';

interface HeroProps {
  onExploreClick: () => void;
}

export function Hero({onExploreClick}: HeroProps) {
  return (
    <section
      id="ana-sayfa"
      aria-label="Flash İndirim Kampanyası"
      className="relative flex w-full flex-col justify-center overflow-hidden bg-[#0B0C0E] lg:min-h-[760px]"
    >
      {/* Desktop Full-Bleed Three-Sneaker Studio Backdrop */}
      <div className="pointer-events-none absolute inset-0 hidden lg:block">
        <SmartImage
          src={IMAGES.hero}
          alt="Nazarım Ayakkabı Flash İndirim kampanyasını temsil eden beyaz, siyah ve bej üç modern spor ayakkabı modeli"
          loading="eager"
          className="h-full w-full object-cover object-[74%_center]"
        />
        {/* Seamless obsidian scrim protecting campaign typography on the left */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#0B0C0E] from-0% via-[#0B0C0E]/92 via-36% to-transparent to-62%"
        />
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#0B0C0E]/85 to-transparent"
        />
      </div>

      {/* Subtle Ambient Crimson Flash Accent on Mobile/Desktop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -left-24 h-72 w-72 rounded-full bg-[#DC2626]/18 blur-[110px] lg:h-96 lg:w-96"
      />

      {/* Foreground Campaign Content */}
      <div className="relative z-10 mx-auto w-full max-w-[1360px] px-5 pt-12 pb-6 sm:px-8 sm:pt-16 lg:px-10 lg:py-20">
        <div className="max-w-[660px]">
          {/* Flash Sale Eyebrow Bar */}
          <div className="mb-6 flex flex-wrap items-center gap-x-4 gap-y-2.5 sm:mb-7">
            <div className="inline-flex items-center gap-2 bg-[#DC2626] px-4 py-2 text-[#FFFFFF] shadow-[0_10px_28px_-8px_rgba(220,38,38,0.75)]">
              <Zap className="h-4 w-4 shrink-0 fill-current" aria-hidden="true" />
              <span className="font-display text-[13px] font-black tracking-[0.2em] uppercase leading-none sm:text-[14px]">
                FLASH İNDİRİM
              </span>
            </div>
            <span className="text-[11px] font-semibold tracking-[0.16em] uppercase text-[#C8A97E] sm:text-[12px]">
              {STORE_CONFIG.brandName} · Gaziantep
            </span>
          </div>

          {/* Dominant Campaign Headline */}
          <h1 className="font-display text-[clamp(3.85rem,14vw,7.4rem)] leading-[0.88] font-black tracking-[-0.04em] uppercase">
            <span className="block text-[#FFFFFF]">3 AL</span>
            <span className="mt-1 block text-[#F5B942] drop-shadow-[0_10px_30px_rgba(245,185,66,0.25)]">
              1 ÖDE
            </span>
          </h1>

          {/* High-Impact Price Plaque */}
          <div className="mt-7 inline-flex items-stretch overflow-hidden bg-[#FFFFFF] shadow-[0_24px_54px_-16px_rgba(220,38,38,0.5)] sm:mt-8">
            <div className="flex flex-col justify-center bg-[#DC2626] px-4 py-3 text-[#FFFFFF] sm:px-6">
              <span className="font-display text-[12px] leading-none font-black tracking-[0.22em] uppercase sm:text-[13px]">
                SADECE
              </span>
            </div>
            <div className="flex items-baseline gap-2 px-5 py-2.5 sm:gap-2.5 sm:px-8 sm:py-3.5">
              <span className="font-display text-[clamp(2.55rem,7.2vw,4.35rem)] leading-none font-black tracking-[-0.035em] text-[#111111] tabular-nums">
                999
              </span>
              <span className="font-display text-[clamp(1.35rem,3.4vw,2.1rem)] leading-none font-black tracking-[-0.02em] text-[#DC2626]">
                TL
              </span>
            </div>
          </div>

          {/* Primary Campaign Actions */}
          <div className="mt-8 flex flex-col gap-3 sm:mt-10 sm:flex-row sm:items-center sm:gap-4">
            <button
              type="button"
              onClick={onExploreClick}
              className="inline-flex min-h-[52px] shrink-0 items-center justify-center gap-2.5 whitespace-nowrap bg-[#F5B942] px-8 py-3.5 text-[15px] font-extrabold text-[#111111] shadow-[0_12px_28px_-12px_rgba(245,185,66,0.65)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#fbca63]"
            >
              Modelleri Keşfet
              <ArrowRight className="h-4.5 w-4.5" />
            </button>

            <a
              href={STORE_CONFIG.directionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[52px] shrink-0 items-center justify-center gap-2 whitespace-nowrap border border-[#FFFFFF]/35 bg-[#141518]/75 px-7 py-3.5 text-[14px] font-semibold text-[#FFFFFF] backdrop-blur-xs transition-colors duration-200 hover:border-[#F5B942] hover:text-[#F5B942]"
            >
              <MapPin className="h-4 w-4 shrink-0" />
              Mağazamıza Yol Tarifi
            </a>
          </div>
        </div>

        {/* Mobile / Tablet Dedicated Uncropped Trio Sneaker Showcase */}
        <div className="relative mt-8 overflow-hidden border border-[#FFFFFF]/10 bg-[#0B0C0E] lg:hidden">
          <div className="aspect-[16/9] w-full overflow-hidden">
            <SmartImage
              src={IMAGES.hero}
              alt="Nazarım Ayakkabı Flash İndirim kampanyasını temsil eden beyaz, siyah ve bej üç modern spor ayakkabı modeli"
              loading="eager"
              className="h-full w-full object-cover object-[76%_center]"
            />
          </div>
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#0B0C0E]/55 via-transparent to-transparent"
          />
        </div>

        {/* Store Location Meta & Quick Instagram Follow */}
        <div className="mt-7 flex flex-col gap-4 border-t border-[#FFFFFF]/14 pt-5 lg:mt-11 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[13px] text-[#F8F7F4]/78">
            <span>
              {STORE_CONFIG.address.neighborhood}, {STORE_CONFIG.address.street}
            </span>
            <span aria-hidden="true" className="text-[#F5B942]">
              ·
            </span>
            <span>
              {STORE_CONFIG.address.postalCode} {STORE_CONFIG.address.district}/
              {STORE_CONFIG.address.city}
            </span>
            <span aria-hidden="true" className="text-[#F5B942]">
              ·
            </span>
            <span className="tabular-nums">Açılış: {STORE_CONFIG.openingHours.opensAt}</span>
          </div>

          <InstagramButton variant="compact" className="self-start lg:self-auto" />
        </div>
      </div>
    </section>
  );
}
