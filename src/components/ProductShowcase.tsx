import {useEffect, useMemo, useState} from 'react';
import {ArrowRight, MapPin, MessageCircle, X} from 'lucide-react';
import {
  CATEGORIES,
  CategoryId,
  STORE_CONFIG,
  STORE_SHOWCASE_ITEMS,
  ShowcaseItem,
} from '../data/storeData';
import {SmartImage} from './SmartImage';

interface ProductShowcaseProps {
  activeCategory: CategoryId;
  onSelectCategory: (category: CategoryId) => void;
}

export function ProductShowcase({
  activeCategory,
  onSelectCategory,
}: ProductShowcaseProps) {
  const [selectedItem, setSelectedItem] = useState<ShowcaseItem | null>(null);

  const filterTabs: Array<{id: CategoryId; label: string}> = useMemo(
    () => [
      {id: 'all', label: 'Tümü'},
      ...CATEGORIES.map((c) => ({id: c.id as CategoryId, label: c.shortTitle})),
    ],
    []
  );

  const visibleItems = useMemo(() => {
    if (activeCategory === 'all') {
      return STORE_SHOWCASE_ITEMS;
    }
    return STORE_SHOWCASE_ITEMS.filter((item) => item.category === activeCategory);
  }, [activeCategory]);

  useEffect(() => {
    if (!selectedItem) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedItem(null);
      }
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [selectedItem]);

  return (
    <section
      id="urun-vitrini"
      aria-labelledby="urun-vitrini-heading"
      className="bg-[#171717] py-20 text-[#FFFFFF] lg:py-28"
    >
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-10">
        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="mb-3 text-[12px] font-semibold tracking-[0.18em] uppercase text-[#C8A97E]">
              Spor Ayakkabı Vitrini
            </p>
            <h2
              id="urun-vitrini-heading"
              className="font-display text-balance text-[clamp(2rem,3.2vw,3rem)] leading-[1.1] font-bold text-[#FFFFFF]"
            >
              Tarzınıza Uygun Spor Ayakkabı Modelleri
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed text-[#E5E7EB]/82">
              Günlük kullanımınıza ve tarzınıza uygun farklı spor ayakkabı seçeneklerini
              Nazarım Ayakkabı&apos;da keşfedin.
            </p>
          </div>
          <p className="max-w-xs text-[13px] leading-relaxed text-[#E5E7EB]/62">
            Görseller mağazamızdaki genel ürün türlerini temsil eder. Modelleri yakından
            denemek için mağazamıza bekleriz.
          </p>
        </div>

        {/* Interactive Category Filter Tabs */}
        <div
          role="tablist"
          aria-label="Spor ayakkabı kategorisine göre filtrele"
          className="no-scrollbar mt-10 flex items-center gap-1 overflow-x-auto border-b border-[#FFFFFF]/12"
        >
          {filterTabs.map((tab) => {
            const isActive = activeCategory === tab.id;
            return (
              <button
                key={tab.id}
                role="tab"
                type="button"
                aria-selected={isActive}
                onClick={() => onSelectCategory(tab.id)}
                className={`relative min-h-[44px] shrink-0 whitespace-nowrap px-4 py-2.5 text-[13px] font-semibold transition-colors duration-200 ${
                  isActive
                    ? 'text-[#C8A97E]'
                    : 'text-[#E5E7EB]/65 hover:text-[#FFFFFF]'
                }`}
              >
                {tab.label}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 bottom-0 h-[2px] bg-[#C8A97E]"
                  />
                )}
              </button>
            );
          })}
        </div>

        {/* Dark Elevated 3x2 Sneaker Showcase Grid */}
        {visibleItems.length === 0 ? (
          <div className="mt-12 border border-[#FFFFFF]/12 bg-[#202226] p-12 text-center">
            <p className="text-base text-[#E5E7EB]/80">
              Bu kategoride gösterilecek seçenek bulunamadı.
            </p>
            <button
              type="button"
              onClick={() => onSelectCategory('all')}
              className="mt-4 inline-flex items-center gap-2 bg-[#C8A97E] px-5 py-2.5 text-sm font-bold text-[#171717]"
            >
              Tüm Kategorileri Göster
            </button>
          </div>
        ) : (
          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
            {visibleItems.map((item) => (
              <article
                key={item.key}
                className="group flex flex-col border border-[#FFFFFF]/10 bg-[#202226] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#C8A97E]/70"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#2B2D32]">
                  <SmartImage
                    src={item.image}
                    alt={`${item.categoryLabel} — temsilî görsel`}
                    fallbackTitle={item.categoryLabel}
                    className={`h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04] ${
                      item.imagePosition || 'object-center'
                    }`}
                  />
                </div>

                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <h3 className="font-display text-[21px] font-bold leading-snug text-[#FFFFFF]">
                      {item.categoryLabel}
                    </h3>
                    <p className="mt-2.5 text-[14px] leading-relaxed text-[#E5E7EB]/78">
                      {item.description}
                    </p>
                  </div>

                  <div className="mt-6 border-t border-[#FFFFFF]/10 pt-4">
                    <button
                      type="button"
                      onClick={() => setSelectedItem(item)}
                      className="inline-flex min-h-[40px] w-full items-center justify-between text-[13px] font-semibold text-[#C8A97E] transition-colors duration-200 hover:text-[#FFFFFF]"
                    >
                      <span>Mağazada İncele</span>
                      <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>

      {/* Accessible In-Store Preview Modal */}
      {selectedItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="showcase-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0F0F0F]/75 p-4 backdrop-blur-xs"
          onClick={() => setSelectedItem(null)}
        >
          <div
            className="relative grid w-full max-w-3xl grid-cols-1 overflow-hidden bg-[#1D1F23] text-[#FFFFFF] md:grid-cols-2"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              aria-label="Pencereyi kapat"
              onClick={() => setSelectedItem(null)}
              className="absolute right-3 top-3 z-10 inline-flex h-10 w-10 items-center justify-center bg-[#141518]/85 text-[#FFFFFF] transition-colors hover:bg-[#C8A97E] hover:text-[#141518]"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="relative aspect-[4/3] w-full bg-[#2B2D32] md:aspect-auto md:h-full">
              <SmartImage
                src={selectedItem.image}
                alt={`${selectedItem.categoryLabel} — temsilî görsel`}
                fallbackTitle={selectedItem.categoryLabel}
                className={`h-full w-full object-cover ${
                  selectedItem.imagePosition || 'object-center'
                }`}
              />
            </div>

            <div className="flex flex-col justify-between p-6 sm:p-8">
              <div>
                <p className="text-[12px] font-semibold tracking-[0.14em] uppercase text-[#C8A97E]">
                  Mağaza Vitrini
                </p>

                <h3
                  id="showcase-modal-title"
                  className="font-display mt-2 text-2xl font-bold text-[#FFFFFF]"
                >
                  {selectedItem.categoryLabel}
                </h3>

                <p className="mt-4 text-[15px] leading-relaxed text-[#E5E7EB]/88">
                  {selectedItem.description}
                </p>

                <p className="mt-4 border-t border-[#FFFFFF]/12 pt-4 text-[13px] leading-relaxed text-[#E5E7EB]/70">
                  {selectedItem.inStoreNote}
                </p>
              </div>

              <div className="mt-7 flex flex-col gap-2.5">
                {STORE_CONFIG.whatsappNumber && (
                  <a
                    href={`https://wa.me/${STORE_CONFIG.whatsappNumber}?text=${encodeURIComponent(
                      `Merhaba, NAZARIM AYAKKABI mağazanızdaki "${selectedItem.categoryLabel}" seçenekleri hakkında bilgi almak istiyorum.`
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 bg-[#25D366] px-5 py-3 text-sm font-bold text-[#FFFFFF] transition-colors hover:bg-[#1fb858]"
                  >
                    <MessageCircle className="h-4 w-4" />
                    WhatsApp ile Bilgi Al
                  </a>
                )}
                <a
                  href={STORE_CONFIG.directionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 bg-[#C8A97E] px-5 py-3 text-sm font-bold text-[#141518] transition-colors hover:bg-[#d8be98]"
                >
                  <MapPin className="h-4 w-4" />
                  Mağazamıza Yol Tarifi
                </a>
                <p className="text-center text-[12px] text-[#E5E7EB]/60">
                  {STORE_CONFIG.address.full}
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
