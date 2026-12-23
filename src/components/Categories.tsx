import {ArrowUpRight} from 'lucide-react';
import {CATEGORIES, CategoryId} from '../data/storeData';
import {SmartImage} from './SmartImage';

interface CategoriesProps {
  onSelectCategory: (category: CategoryId) => void;
}

export function Categories({onSelectCategory}: CategoriesProps) {
  const handleCardClick = (categoryId: Exclude<CategoryId, 'all'>) => {
    onSelectCategory(categoryId);
    const target = document.getElementById('urun-vitrini');
    if (target) {
      target.scrollIntoView({behavior: 'smooth', block: 'start'});
    }
  };

  return (
    <section
      id="kategoriler"
      aria-labelledby="kategoriler-heading"
      className="bg-[#FFFFFF] py-20 lg:py-28"
    >
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-10">
        <div className="flex flex-col justify-between gap-4 border-b border-[#EEEEEE] pb-8 md:flex-row md:items-end">
          <div className="max-w-xl">
            <p className="mb-3 text-[12px] font-semibold tracking-[0.16em] uppercase text-[#C8A97E]">
              Kategoriler
            </p>
            <h2
              id="kategoriler-heading"
              className="font-display text-balance text-[clamp(2rem,3.2vw,3rem)] leading-[1.08] font-bold text-[#171717]"
            >
              Spor Ayakkabı ve Günlük Modeller
            </h2>
          </div>
          <p className="max-w-sm text-[14px] leading-relaxed text-[#171717]/70">
            Kadın, erkek ve çocuklar için beyaz, siyah, gri ve farklı renklerde günlük
            spor ayakkabı, sneaker, sandalet ve terlik seçenekleri.
          </p>
        </div>

        {/* Balanced 3x2 Priority Category Grid */}
        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-7">
          {CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => handleCardClick(cat.id)}
              className="group relative flex flex-col overflow-hidden bg-[#F8F7F4] text-left transition-transform duration-300 hover:-translate-y-0.5 focus-visible:outline-offset-4"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#F8F7F4]">
                <SmartImage
                  src={cat.image}
                  alt={`${cat.title} — temsilî görsel`}
                  fallbackTitle={cat.title}
                  className={`h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04] ${
                    cat.imagePosition || 'object-center'
                  }`}
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#171717]/80 via-[#171717]/15 to-transparent"
                />
                <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-6">
                  <div>
                    <h3 className="font-display text-xl font-semibold leading-snug text-[#FFFFFF] sm:text-2xl">
                      {cat.title}
                    </h3>
                    <p className="mt-1 line-clamp-2 text-[13px] leading-snug text-[#F8F7F4]/86">
                      {cat.subtitle}
                    </p>
                  </div>
                  <span
                    aria-hidden="true"
                    className="inline-flex h-10 w-10 shrink-0 items-center justify-center border border-[#FFFFFF]/40 text-[#FFFFFF] transition-colors duration-200 group-hover:border-[#C8A97E] group-hover:bg-[#C8A97E] group-hover:text-[#171717]"
                  >
                    <ArrowUpRight className="h-4 w-4" />
                  </span>
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
