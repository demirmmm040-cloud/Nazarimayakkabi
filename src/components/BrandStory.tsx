import {MapPin} from 'lucide-react';
import {IMAGES, STORE_CONFIG} from '../data/storeData';
import {SmartImage} from './SmartImage';

export function BrandStory() {
  return (
    <section
      id="hakkimizda"
      aria-labelledby="marka-hikayesi-heading"
      className="border-t border-[#EEEEEE] bg-[#FFFFFF] py-20 lg:py-28"
    >
      <div className="mx-auto grid max-w-[1360px] grid-cols-1 items-stretch gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-16 lg:px-10">
        {/* Editorial Visual Pair */}
        <div className="grid grid-cols-12 gap-4 lg:col-span-6">
          <div className="col-span-7 overflow-hidden bg-[#F8F7F4]">
            <SmartImage
              src={IMAGES.sportRunner}
              alt="Nazarım Ayakkabı mağazasını temsil eden krem ve bej modern spor ayakkabı modeli"
              fallbackTitle="NAZARIM AYAKKABI"
              className="h-full min-h-[280px] w-full object-cover lg:min-h-[420px]"
            />
          </div>
          <div className="col-span-5 flex flex-col gap-4">
            <div className="flex-1 overflow-hidden bg-[#F8F7F4]">
              <SmartImage
                src={IMAGES.dailySneakers}
                alt="Beyaz, gri ve mavi-gri tonlarda günlük sneaker modelleri"
                fallbackTitle="Günlük Sneaker"
                className="h-full min-h-[160px] w-full object-cover"
              />
            </div>
            <div className="bg-[#171717] p-5 text-[#FFFFFF] sm:p-6">
              <p className="text-[11px] font-semibold tracking-[0.14em] uppercase text-[#C8A97E]">
                Orijinal Mağaza Adresi
              </p>
              <p className="mt-2 text-[13px] leading-relaxed text-[#F8F7F4]/88">
                {STORE_CONFIG.address.neighborhood}, {STORE_CONFIG.address.street},{' '}
                {STORE_CONFIG.address.district}/{STORE_CONFIG.address.city}
              </p>
            </div>
          </div>
        </div>

        {/* Brand Story Copy */}
        <div className="flex flex-col justify-center lg:col-span-6">
          <p className="mb-3 text-[12px] font-semibold tracking-[0.16em] uppercase text-[#C8A97E]">
            Marka Hikâyemiz
          </p>
          <h2
            id="marka-hikayesi-heading"
            className="font-display text-balance text-[clamp(2rem,3.2vw,3rem)] leading-[1.08] font-bold text-[#171717]"
          >
            Her Bütçeye Uygun, Her Tarza Yakın.
          </h2>

          <p className="mt-6 max-w-[56ch] text-[16px] leading-[1.75] text-[#171717]/85">
            Nazarım Ayakkabı olarak kadın, erkek ve çocuklara yönelik ağırlıklı spor
            ayakkabı ve günlük sneaker seçeneklerini bir araya getiriyoruz. Farklı renk
            ve tarzdaki modellerimizi yakından keşfetmeniz için sizi mağazamıza
            bekliyoruz.
          </p>

          <p className="mt-4 max-w-[56ch] text-[15px] leading-[1.75] text-[#171717]/70">
            Gaziantep&apos;te benzer isimli farklı mağazalar bulunduğunu biliyoruz. Bu web
            sitesi yalnızca Kepenek, Kabasakal Paşa Cami Sokak No:14 adresinde hizmet
            veren orijinal <strong>{STORE_CONFIG.brandName}</strong> mağazasına aittir.
            Mağazamızda ürünleri yakından ve özgürce inceleyebilir, bütçenize uygun
            modelleri rahatça seçebilirsiniz.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-6 border-t border-[#E5E2DB] pt-7">
            <div>
              <span className="block text-[12px] text-[#171717]/55">Konum</span>
              <span className="mt-0.5 block text-[14px] font-bold text-[#171717]">
                Şahinbey / Gaziantep
              </span>
            </div>
            <div className="h-8 w-px bg-[#E5E2DB]" aria-hidden="true" />
            <div>
              <span className="block text-[12px] text-[#171717]/55">Açılış Saati</span>
              <span className="mt-0.5 block text-[14px] font-bold text-[#171717] tabular-nums">
                {STORE_CONFIG.openingHours.opensAt}
              </span>
            </div>
            <div className="h-8 w-px bg-[#E5E2DB]" aria-hidden="true" />
            <a
              href="#adres-rehberi"
              className="inline-flex items-center gap-1.5 text-[14px] font-bold text-[#171717] underline decoration-[#C8A97E] underline-offset-4 transition-colors hover:text-[#C8A97E]"
            >
              <MapPin className="h-4 w-4 text-[#C8A97E]" />
              Dükkanın Tam Yeri
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
