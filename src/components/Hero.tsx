import {ArrowRight, MapPin} from 'lucide-react';
import {IMAGES, STORE_CONFIG} from '../data/storeData';
import {SmartImage} from './SmartImage';

interface HeroProps {
  onExploreClick: () => void;
}

export function Hero({onExploreClick}: HeroProps) {
  return (
    <section
      id="ana-sayfa"
      className="relative flex min-h-[600px] w-full items-center overflow-hidden bg-[#171717] sm:min-h-[660px] lg:min-h-[760px]"
    >
      {/* Background Sneaker Display Photography */}
      <div className="absolute inset-0">
        <SmartImage
          src={IMAGES.hero}
          alt="Nazarım Ayakkabı mağazasını temsil eden beyaz, siyah, gri ve bej modern spor ayakkabı ve sneaker modelleri"
          loading="eager"
          className="h-full w-full object-cover object-[76%_center] lg:object-right"
        />
        {/* Wide smooth gradient scrim blends the dark left canvas seamlessly into the sneaker display on the right */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#171717] from-0% via-[#171717]/92 via-42% to-[#171717]/15 to-76% lg:from-28% lg:via-[#171717]/88 lg:via-50% lg:to-transparent lg:to-80%"
        />
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#171717]/65 to-transparent"
        />
      </div>

      {/* Hero Foreground Content */}
      <div className="relative z-10 mx-auto w-full max-w-[1360px] px-5 py-20 sm:px-8 lg:px-10 lg:py-28">
        <div className="max-w-[650px]">
          <p className="mb-5 text-[12px] font-semibold tracking-[0.18em] uppercase text-[#C8A97E] sm:text-[13px]">
            {STORE_CONFIG.distinctionLabel}
          </p>

          <h1 className="font-display text-balance text-[clamp(2.35rem,4.8vw,4.35rem)] leading-[1.04] font-bold tracking-[-0.025em] text-[#FFFFFF]">
            Her Adımda Tarzınız, Her Bütçeye Uygun Seçenekler.
          </h1>

          <p className="mt-6 max-w-[54ch] text-[15px] leading-[1.7] text-[#E5E7EB]/92 sm:text-[17px]">
            Kadın, erkek ve çocuk spor ayakkabı modellerinde geniş sneaker seçeneklerini
            Nazarım Ayakkabı&apos;da keşfedin.
          </p>

          <div className="mt-9 flex flex-col gap-3.5 sm:flex-row sm:items-center sm:gap-4">
            <button
              type="button"
              onClick={onExploreClick}
              className="inline-flex min-h-[50px] shrink-0 items-center justify-center gap-2.5 whitespace-nowrap bg-[#C8A97E] px-7 py-3.5 text-sm font-bold text-[#111111] transition-all duration-200 hover:bg-[#d8be98]"
            >
              Modelleri Keşfet
              <ArrowRight className="h-4 w-4" />
            </button>

            <a
              href={STORE_CONFIG.directionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[50px] shrink-0 items-center justify-center gap-2 whitespace-nowrap border border-[#FFFFFF]/45 bg-[#111111]/40 px-7 py-3.5 text-sm font-semibold text-[#FFFFFF] backdrop-blur-xs transition-colors duration-200 hover:border-[#C8A97E] hover:text-[#C8A97E]"
            >
              <MapPin className="h-4 w-4" />
              Mağazamıza Yol Tarifi
            </a>
          </div>

          <div className="mt-10 flex flex-wrap items-center gap-x-3 gap-y-1 border-t border-[#FFFFFF]/15 pt-5 text-[13px] text-[#F8F7F4]/80">
            <span>
              {STORE_CONFIG.address.neighborhood}, {STORE_CONFIG.address.street}
            </span>
            <span aria-hidden="true" className="text-[#C8A97E]">
              ·
            </span>
            <span>
              {STORE_CONFIG.address.postalCode} {STORE_CONFIG.address.district}/
              {STORE_CONFIG.address.city}
            </span>
            <span aria-hidden="true" className="text-[#C8A97E]">
              ·
            </span>
            <span className="tabular-nums">Açılış: {STORE_CONFIG.openingHours.opensAt}</span>
          </div>
        </div>
      </div>
    </section>
  );
}
