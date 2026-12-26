import {useState} from 'react';
import {Check, Clock, Copy, MapPin, Navigation, Phone} from 'lucide-react';
import {STORE_CONFIG} from '../data/storeData';

export function ExactLocationSection() {
  const [copied, setCopied] = useState(false);

  const handleCopyAddress = async () => {
    try {
      await navigator.clipboard.writeText(STORE_CONFIG.address.full);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      setCopied(false);
    }
  };

  const handleJumpToMap = () => {
    const target = document.getElementById('magazamiz');
    if (target) {
      target.scrollIntoView({behavior: 'smooth', block: 'start'});
    }
  };

  return (
    <section
      id="adres-rehberi"
      aria-labelledby="adres-rehberi-heading"
      className="bg-[#141518] py-20 text-[#FFFFFF] lg:py-28"
    >
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left: Prominent Full Exact Address */}
          <div className="flex flex-col justify-between lg:col-span-7">
            <div>
              <p className="mb-3 text-[12px] font-semibold tracking-[0.18em] uppercase text-[#C8A97E]">
                Açık Adres ve Konum Bilgisi
              </p>
              <h2
                id="adres-rehberi-heading"
                className="font-display text-balance text-[clamp(2rem,3.5vw,3.15rem)] leading-[1.08] font-bold text-[#FFFFFF]"
              >
                Dükkanımızın Tam Yeri
              </h2>
              <p className="mt-5 max-w-[58ch] text-[16px] leading-[1.7] text-[#E5E7EB]/85">
                Orijinal <strong className="font-semibold text-[#FFFFFF]">{STORE_CONFIG.brandName}</strong>{' '}
                mağazamız, Gaziantep&apos;in Şahinbey ilçesine bağlı{' '}
                <strong className="font-semibold text-[#FFFFFF]">
                  {STORE_CONFIG.address.neighborhood}
                </strong>{' '}
                semtinde,{' '}
                <strong className="font-semibold text-[#FFFFFF]">
                  {STORE_CONFIG.address.street}
                </strong>{' '}
                üzerinde yer almaktadır.
              </p>

              {/* Structured Address Breakdown Grid */}
              <div className="mt-10 grid grid-cols-1 gap-px border border-[#FFFFFF]/12 bg-[#FFFFFF]/12 sm:grid-cols-2">
                <div className="bg-[#1C1E22] p-6">
                  <span className="block text-[11px] font-semibold tracking-[0.14em] uppercase text-[#C8A97E]">
                    Mahalle
                  </span>
                  <span className="font-display mt-2 block text-[22px] font-semibold text-[#FFFFFF]">
                    {STORE_CONFIG.address.neighborhood}
                  </span>
                </div>

                <div className="bg-[#1C1E22] p-6">
                  <span className="block text-[11px] font-semibold tracking-[0.14em] uppercase text-[#C8A97E]">
                    Sokak ve Bina No
                  </span>
                  <span className="font-display mt-2 block text-[22px] font-semibold leading-snug text-[#FFFFFF]">
                    {STORE_CONFIG.address.street}
                  </span>
                </div>

                <div className="bg-[#1C1E22] p-6">
                  <span className="block text-[11px] font-semibold tracking-[0.14em] uppercase text-[#C8A97E]">
                    İlçe / Şehir
                  </span>
                  <span className="font-display mt-2 block text-[22px] font-semibold text-[#FFFFFF]">
                    {STORE_CONFIG.address.district} / {STORE_CONFIG.address.city}
                  </span>
                </div>

                <div className="bg-[#1C1E22] p-6">
                  <span className="block text-[11px] font-semibold tracking-[0.14em] uppercase text-[#C8A97E]">
                    Posta Kodu ve Açılış
                  </span>
                  <span className="font-display mt-2 block text-[22px] font-semibold text-[#FFFFFF] tabular-nums">
                    {STORE_CONFIG.address.postalCode} · {STORE_CONFIG.openingHours.opensAt}
                  </span>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="mt-8 flex flex-col gap-3.5 sm:flex-row sm:items-center">
              <button
                type="button"
                onClick={handleCopyAddress}
                className="inline-flex min-h-[48px] shrink-0 items-center justify-center gap-2 whitespace-nowrap bg-[#C8A97E] px-6 py-3 text-sm font-bold text-[#141518] transition-colors hover:bg-[#d8be98]"
              >
                {copied ? (
                  <>
                    <Check className="h-4 w-4" />
                    Açık Adres Kopyalandı
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4" />
                    Açık Adresi Kopyala
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={handleJumpToMap}
                className="inline-flex min-h-[48px] shrink-0 items-center justify-center gap-2 whitespace-nowrap border border-[#FFFFFF]/25 px-6 py-3 text-sm font-semibold text-[#FFFFFF] transition-colors hover:border-[#C8A97E] hover:text-[#C8A97E]"
              >
                <Navigation className="h-4 w-4" />
                Aşağıda Haritada Gör
              </button>
            </div>
          </div>

          {/* Right: Original Store Distinction & Visiting Info Card */}
          <div className="flex flex-col justify-between bg-[#1E2025] p-7 sm:p-9 lg:col-span-5">
            <div>
              <div className="flex items-center gap-2.5 text-[#C8A97E]">
                <MapPin className="h-5 w-5 shrink-0" aria-hidden="true" />
                <span className="text-[12px] font-semibold tracking-[0.14em] uppercase">
                  Doğru Mağazaya Ulaşın
                </span>
              </div>

              <h3 className="font-display mt-4 text-2xl font-bold leading-snug text-[#FFFFFF]">
                Benzer İsimli Mağazalarla Karıştırmayın
              </h3>

              <p className="mt-4 text-[15px] leading-[1.7] text-[#E5E7EB]/82">
                Gaziantep&apos;te benzer isimleri kullanan farklı ayakkabı mağazaları
                bulunmaktadır. Bu web sitesi yalnızca aşağıdaki adreste hizmet veren{' '}
                <strong className="font-semibold text-[#FFFFFF]">
                  {STORE_CONFIG.brandName}
                </strong>{' '}
                mağazasına aittir.
              </p>

              <div className="mt-6 border border-[#C8A97E]/35 bg-[#141518] p-5">
                <p className="text-[11px] font-semibold tracking-[0.12em] uppercase text-[#C8A97E]">
                  Tam Adres
                </p>
                <p className="mt-1.5 text-[15px] font-semibold leading-relaxed text-[#FFFFFF]">
                  {STORE_CONFIG.address.full}
                </p>
              </div>
            </div>

            <div className="mt-8 space-y-5 border-t border-[#FFFFFF]/12 pt-6">
              <div className="flex items-start gap-3">
                <Clock
                  aria-hidden="true"
                  className="mt-0.5 h-5 w-5 shrink-0 text-[#C8A97E]"
                />
                <div>
                  <p className="text-[13px] font-semibold text-[#FFFFFF] tabular-nums">
                    Açılış Saati: {STORE_CONFIG.openingHours.opensAt}
                  </p>
                  <p className="mt-1 text-[13px] leading-relaxed text-[#E5E7EB]/68">
                    {STORE_CONFIG.openingHours.daysNote}
                  </p>
                </div>
              </div>

              {STORE_CONFIG.phone && (
                <div className="flex items-center gap-3">
                  <Phone
                    aria-hidden="true"
                    className="h-5 w-5 shrink-0 text-[#C8A97E]"
                  />
                  <a
                    href={`tel:${STORE_CONFIG.phone.replace(/\s+/g, '')}`}
                    className="text-[14px] font-semibold text-[#FFFFFF] tabular-nums transition-colors hover:text-[#C8A97E]"
                  >
                    {STORE_CONFIG.phone}
                  </a>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
