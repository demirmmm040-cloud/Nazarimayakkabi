import {useState} from 'react';
import {ArrowUpRight} from 'lucide-react';
import {CATEGORIES, CategoryId, STORE_CONFIG} from '../data/storeData';

interface FooterProps {
  onSelectCategory: (category: CategoryId) => void;
}

export function Footer({onSelectCategory}: FooterProps) {
  const [socialNotice, setSocialNotice] = useState<string | null>(null);

  const handleCategoryClick = (categoryId: Exclude<CategoryId, 'all'>) => {
    onSelectCategory(categoryId);
    const target = document.getElementById('urun-vitrini');
    if (target) {
      target.scrollIntoView({behavior: 'smooth', block: 'start'});
    }
  };

  const handleUnconfiguredSocial = (platform: string) => {
    setSocialNotice(
      `${platform} bağlantısı mağaza tarafından eklendiğinde aktif olacaktır.`
    );
    window.setTimeout(() => setSocialNotice(null), 3500);
  };

  return (
    <footer className="bg-[#0F0F10] text-[#FFFFFF]">
      <div className="mx-auto max-w-[1360px] px-5 py-16 sm:px-8 lg:px-10 lg:py-20">
        <div className="grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-12">
          {/* Brand Description */}
          <div className="lg:col-span-4">
            <a
              href="#ana-sayfa"
              className="font-display inline-block text-2xl font-bold tracking-[0.04em] text-[#FFFFFF]"
            >
              {STORE_CONFIG.brandName}
            </a>
            <p className="mt-3 text-[12px] font-medium tracking-[0.12em] uppercase text-[#C8A97E]">
              {STORE_CONFIG.distinctionLabel}
            </p>
            <p className="mt-4 max-w-sm text-[14px] leading-relaxed text-[#F8F7F4]/72">
              Kadın, erkek ve çocuk spor ayakkabıları, günlük sneaker modelleri, sandalet
              ve terlik seçeneklerini fiziksel mağazamızda bir araya getiriyoruz.
            </p>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h3 className="text-[12px] font-semibold tracking-[0.14em] uppercase text-[#C8A97E]">
              Hızlı Bağlantılar
            </h3>
            <ul className="mt-5 space-y-3 text-[14px] text-[#F8F7F4]/78">
              <li>
                <a href="#ana-sayfa" className="transition-colors hover:text-[#C8A97E]">
                  Ana Sayfa
                </a>
              </li>
              <li>
                <a href="#kategoriler" className="transition-colors hover:text-[#C8A97E]">
                  Kategoriler
                </a>
              </li>
              <li>
                <a href="#urun-vitrini" className="transition-colors hover:text-[#C8A97E]">
                  Spor Ayakkabı Vitrini
                </a>
              </li>
              <li>
                <a href="#adres-rehberi" className="transition-colors hover:text-[#C8A97E]">
                  Dükkanın Tam Yeri
                </a>
              </li>
              <li>
                <a href="#yorumlar" className="transition-colors hover:text-[#C8A97E]">
                  Müşteri Yorumları
                </a>
              </li>
              <li>
                <a href="#iletisim" className="transition-colors hover:text-[#C8A97E]">
                  İletişim
                </a>
              </li>
            </ul>
          </div>

          {/* Categories */}
          <div className="lg:col-span-2">
            <h3 className="text-[12px] font-semibold tracking-[0.14em] uppercase text-[#C8A97E]">
              Kategoriler
            </h3>
            <ul className="mt-5 space-y-3 text-[14px] text-[#F8F7F4]/78">
              {CATEGORIES.map((cat) => (
                <li key={cat.id}>
                  <button
                    type="button"
                    onClick={() => handleCategoryClick(cat.id)}
                    className="text-left transition-colors hover:text-[#C8A97E]"
                  >
                    {cat.title}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Store Address & Socials */}
          <div className="lg:col-span-4">
            <h3 className="text-[12px] font-semibold tracking-[0.14em] uppercase text-[#C8A97E]">
              Mağaza ve İletişim
            </h3>
            <p className="mt-5 text-[14px] leading-relaxed text-[#F8F7F4]/82">
              {STORE_CONFIG.address.full}
            </p>
            <p className="mt-2 text-[13px] text-[#F8F7F4]/65 tabular-nums">
              Açılış Saati: {STORE_CONFIG.openingHours.opensAt}
            </p>
            <p className="mt-1 text-[13px] text-[#F8F7F4]/75">
              Telefon:{' '}
              {STORE_CONFIG.phone ? (
                <a
                  href={`tel:${STORE_CONFIG.phone.replace(/\s+/g, '')}`}
                  className="font-semibold text-[#FFFFFF] tabular-nums transition-colors hover:text-[#C8A97E]"
                >
                  {STORE_CONFIG.phone}
                </a>
              ) : (
                'Güncelleniyor'
              )}
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-4 text-[13px]">
              {STORE_CONFIG.whatsappNumber && (
                <a
                  href={`https://wa.me/${STORE_CONFIG.whatsappNumber}?text=${encodeURIComponent(
                    STORE_CONFIG.whatsappDefaultMessage
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-semibold text-[#25D366] underline decoration-[#25D366]/60 underline-offset-4 transition-colors hover:text-[#4ade80]"
                >
                  WhatsApp
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              )}
              <a
                href={STORE_CONFIG.socialLinks.googleMaps}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-[#FFFFFF] underline decoration-[#C8A97E] underline-offset-4 transition-colors hover:text-[#C8A97E]"
              >
                Google Haritalar
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>

              {STORE_CONFIG.socialLinks.instagram ? (
                <a
                  href={STORE_CONFIG.socialLinks.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#F8F7F4]/80 transition-colors hover:text-[#C8A97E]"
                >
                  Instagram
                </a>
              ) : (
                <button
                  type="button"
                  onClick={() => handleUnconfiguredSocial('Instagram')}
                  className="text-[#F8F7F4]/65 transition-colors hover:text-[#C8A97E]"
                >
                  Instagram
                </button>
              )}

              {STORE_CONFIG.socialLinks.facebook ? (
                <a
                  href={STORE_CONFIG.socialLinks.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#F8F7F4]/80 transition-colors hover:text-[#C8A97E]"
                >
                  Facebook
                </a>
              ) : (
                <button
                  type="button"
                  onClick={() => handleUnconfiguredSocial('Facebook')}
                  className="text-[#F8F7F4]/65 transition-colors hover:text-[#C8A97E]"
                >
                  Facebook
                </button>
              )}
            </div>
            {socialNotice && (
              <p role="status" className="mt-3 text-[12px] text-[#C8A97E]">
                {socialNotice}
              </p>
            )}
          </div>
        </div>

        <div className="mt-14 flex flex-col justify-between gap-4 border-t border-[#FFFFFF]/12 pt-8 text-[12px] text-[#F8F7F4]/55 sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} {STORE_CONFIG.brandName}. Tüm hakları saklıdır.</p>
          <p>
            Harita hizmeti{' '}
            <a
              href="https://cloud.google.com/maps-platform/terms?utm_campaign=gmp_mcp_codeassist_v1_aistudio"
              target="_blank"
              rel="noopener noreferrer"
              className="underline underline-offset-2 transition-colors hover:text-[#FFFFFF]"
            >
              Google Maps Platform
            </a>{' '}
            kullanılarak sağlanmaktadır.
          </p>
        </div>
      </div>
    </footer>
  );
}
