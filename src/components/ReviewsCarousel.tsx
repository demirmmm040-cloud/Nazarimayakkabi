import {useRef} from 'react';
import {ChevronLeft, ChevronRight, Quote} from 'lucide-react';
import {CUSTOMER_REVIEWS, STORE_CONFIG} from '../data/storeData';

export function ReviewsCarousel() {
  const trackRef = useRef<HTMLDivElement>(null);

  const scrollByCard = (direction: 'prev' | 'next') => {
    const el = trackRef.current;
    if (!el) return;
    const distance = Math.max(300, Math.round(el.clientWidth * 0.72));
    el.scrollBy({
      left: direction === 'next' ? distance : -distance,
      behavior: 'smooth',
    });
  };

  return (
    <section
      id="yorumlar"
      aria-labelledby="yorumlar-heading"
      className="bg-[#1F2125] py-20 text-[#FFFFFF] lg:py-28"
    >
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-10">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div className="max-w-xl">
            <p className="mb-3 text-[12px] font-semibold tracking-[0.18em] uppercase text-[#C8A97E]">
              Müşteri Deneyimleri
            </p>
            <h2
              id="yorumlar-heading"
              className="font-display text-balance text-[clamp(2rem,3.2vw,3rem)] leading-[1.1] font-bold text-[#FFFFFF]"
            >
              Alışveriş Yapanlar Anlatıyor
            </h2>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => scrollByCard('prev')}
              aria-label="Önceki yorumları göster"
              className="inline-flex h-11 w-11 items-center justify-center border border-[#FFFFFF]/20 bg-[#282B31] text-[#FFFFFF] transition-colors duration-200 hover:border-[#C8A97E] hover:bg-[#C8A97E] hover:text-[#171717]"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={() => scrollByCard('next')}
              aria-label="Sonraki yorumları göster"
              className="inline-flex h-11 w-11 items-center justify-center border border-[#FFFFFF]/20 bg-[#282B31] text-[#FFFFFF] transition-colors duration-200 hover:border-[#C8A97E] hover:bg-[#C8A97E] hover:text-[#171717]"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Horizontal Scrollable Review Cards */}
        <div
          ref={trackRef}
          className="no-scrollbar mt-10 flex snap-x snap-mandatory gap-6 overflow-x-auto pb-2"
        >
          {CUSTOMER_REVIEWS.map((review) => (
            <article
              key={review.id}
              className="flex min-h-[220px] w-[85vw] shrink-0 snap-start flex-col justify-between border border-[#FFFFFF]/10 bg-[#282B31] p-7 sm:w-[360px] lg:w-[390px] lg:p-8"
            >
              <div>
                <Quote
                  aria-hidden="true"
                  className="mb-5 h-6 w-6 text-[#C8A97E]"
                />
                <blockquote className="font-display text-[20px] leading-[1.45] font-semibold text-[#FFFFFF]">
                  &ldquo;{review.quote}&rdquo;
                </blockquote>
              </div>

              <div className="mt-7 border-t border-[#FFFFFF]/10 pt-4 text-[12px] text-[#E5E7EB]/65">
                <span>Kaynak: {review.source}</span>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-8 flex flex-col justify-between gap-4 border-t border-[#FFFFFF]/12 pt-6 text-[13px] text-[#E5E7EB]/68 sm:flex-row sm:items-center">
          <p className="max-w-2xl leading-relaxed">
            Yorumlar mağazanın Google yorumlarından birebir derlenmiştir. Doğrulanmamış
            kullanıcı adı, tarih veya yıldız puanı paylaşılmamaktadır.
          </p>
          <a
            href={STORE_CONFIG.socialLinks.googleMaps}
            target="_blank"
            rel="noopener noreferrer"
            className="shrink-0 whitespace-nowrap font-semibold text-[#C8A97E] underline decoration-[#C8A97E]/70 underline-offset-4 transition-colors hover:text-[#FFFFFF]"
          >
            Google Haritalar&apos;da İncele
          </a>
        </div>
      </div>
    </section>
  );
}
