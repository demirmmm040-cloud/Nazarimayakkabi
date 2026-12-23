import {ExternalLink, MapPin} from 'lucide-react';
import {STORE_CONFIG} from '../data/storeData';
import {StoreMap} from './StoreMap';

export function StoreLocationSection() {
  return (
    <section
      id="magazamiz"
      aria-labelledby="magazamiz-heading"
      className="bg-[#E8E6E1] py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-10">
        <div className="flex flex-col justify-between gap-6 pb-8 md:flex-row md:items-end">
          <div className="max-w-xl">
            <p className="mb-3 text-[12px] font-bold tracking-[0.18em] uppercase text-[#171717]/65">
              Harita ve Yol Tarifi
            </p>
            <h2
              id="magazamiz-heading"
              className="font-display text-balance text-[clamp(1.9rem,3vw,2.75rem)] leading-[1.1] font-bold text-[#171717]"
            >
              Bizi Haritada Bulun
            </h2>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row">
            <a
              href={STORE_CONFIG.directionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[48px] items-center justify-center gap-2 whitespace-nowrap bg-[#141518] px-6 py-3 text-sm font-semibold text-[#FFFFFF] transition-colors hover:bg-[#C8A97E] hover:text-[#141518]"
            >
              Yol Tarifi Al
              <ExternalLink className="h-4 w-4" />
            </a>
            <a
              href={STORE_CONFIG.socialLinks.googleMaps}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[48px] items-center justify-center whitespace-nowrap border border-[#141518]/25 bg-[#FFFFFF] px-6 py-3 text-sm font-semibold text-[#141518] transition-colors hover:border-[#141518]"
            >
              Google Haritalar&apos;da Aç
            </a>
          </div>
        </div>

        {/* Full-Width Dedicated Interactive Google Map */}
        <StoreMap />

        <div className="mt-5 flex flex-wrap items-center gap-2 text-[13px] font-medium text-[#171717]/75">
          <MapPin aria-hidden="true" className="h-4 w-4 text-[#171717]" />
          <span>{STORE_CONFIG.address.full}</span>
        </div>
      </div>
    </section>
  );
}
