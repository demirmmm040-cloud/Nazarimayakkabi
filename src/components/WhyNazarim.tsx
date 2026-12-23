import {ADVANTAGES} from '../data/storeData';

export function WhyNazarim() {
  return (
    <section
      id="neden-nazarim"
      aria-labelledby="neden-nazarim-heading"
      className="bg-[#C8A97E] py-20 text-[#171717] lg:py-28"
    >
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-6">
            <p className="mb-3 text-[12px] font-bold tracking-[0.18em] uppercase text-[#171717]/75">
              Neden Nazarım?
            </p>
            <h2
              id="neden-nazarim-heading"
              className="font-display text-balance text-[clamp(2rem,3.2vw,3rem)] leading-[1.1] font-bold text-[#171717]"
            >
              Rahat, Saygılı ve Bütçe Dostu Alışveriş
            </h2>
          </div>
          <div className="lg:col-span-6 lg:pl-8">
            <p className="max-w-[58ch] text-[15px] font-medium leading-[1.7] text-[#171717]/85">
              Amacımız her ziyaretçimizin modelleri acele etmeden, özgürce inceleyebildiği;
              bilgiye şeffaf şekilde ulaşabildiği saygılı bir mağaza deneyimi sunmaktır.
            </p>
          </div>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-px border border-[#171717]/20 bg-[#171717]/20 sm:grid-cols-2 lg:grid-cols-4">
          {ADVANTAGES.map((item) => (
            <div
              key={item.index}
              className="flex flex-col justify-between bg-[#C8A97E] p-7 transition-colors duration-200 hover:bg-[#be9d70] lg:p-8"
            >
              <span className="font-display text-3xl font-bold text-[#171717] tabular-nums">
                {item.index}.
              </span>
              <div className="mt-10">
                <h3 className="font-display text-[20px] font-bold text-[#171717]">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-[14px] font-medium leading-relaxed text-[#171717]/85">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
