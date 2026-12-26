import {BadgeCheck, Factory, Tag} from 'lucide-react';

const TRUST_ITEMS = [
  {
    id: 'kendi-uretimimiz',
    icon: Factory,
    title: 'Kendi Üretimimiz',
    description: 'Ayakkabılarımızı kendi imalatımızla üretiyoruz.',
  },
  {
    id: 'kaliteli-iscilik',
    icon: BadgeCheck,
    title: 'Kaliteli İşçilik',
    description: 'Her detayda kaliteyi ve özeni ön planda tutuyoruz.',
  },
  {
    id: 'avantajli-fiyat',
    icon: Tag,
    title: 'Avantajlı Fiyat',
    description: 'Aracısız satış sayesinde avantajlı fiyatlar sunuyoruz.',
  },
] as const;

export function ManufacturerTrust() {
  return (
    <section
      id="ureticiden-direkt"
      aria-labelledby="ureticiden-direkt-heading"
      className="border-t border-[#FFFFFF]/10 bg-[#16171B] text-[#FFFFFF]"
    >
      <div className="mx-auto max-w-[1360px] px-5 py-11 sm:px-8 sm:py-12 lg:px-10 lg:py-14">
        {/* Compact Section Header */}
        <div className="flex flex-col gap-2 pb-7 md:flex-row md:items-end md:justify-between md:gap-8">
          <h2
            id="ureticiden-direkt-heading"
            className="font-display text-balance text-[clamp(1.45rem,2.5vw,2rem)] leading-[1.12] font-extrabold tracking-[-0.015em] text-[#FFFFFF]"
          >
            ÜRETİCİDEN DİREKT SİZE!
          </h2>
          <p className="max-w-lg text-[14px] leading-relaxed text-[#E5E7EB]/78 sm:text-[15px] md:text-right">
            Kendi imalatımız, kendi kalitemiz. Aracısız alışverişin avantajını keşfedin.
          </p>
        </div>

        {/* Three Balanced Trust Pillars */}
        <div className="grid grid-cols-1 divide-y divide-[#FFFFFF]/10 border-t border-[#FFFFFF]/10 md:grid-cols-3 md:divide-x md:divide-y-0">
          {TRUST_ITEMS.map(({id, icon: Icon, title, description}, index) => (
            <div
              key={id}
              className={`flex items-start gap-4 py-5 md:py-0 md:pt-7 ${
                index === 0
                  ? 'md:pr-7 lg:pr-10'
                  : index === 1
                    ? 'md:px-7 lg:px-10'
                    : 'pb-0 md:pl-7 lg:pl-10'
              }`}
            >
              <span
                aria-hidden="true"
                className="inline-flex h-11 w-11 shrink-0 items-center justify-center border border-[#C8A97E]/35 bg-[#C8A97E]/10 text-[#C8A97E]"
              >
                <Icon className="h-5 w-5" strokeWidth={2} />
              </span>
              <div className="min-w-0">
                <h3 className="font-display text-[17px] leading-snug font-bold text-[#FFFFFF]">
                  {title}
                </h3>
                <p className="mt-1 text-[13.5px] leading-relaxed text-[#E5E7EB]/74">
                  {description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
