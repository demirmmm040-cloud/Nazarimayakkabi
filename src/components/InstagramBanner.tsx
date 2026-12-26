import {STORE_CONFIG} from '../data/storeData';
import {InstagramButton, InstagramLogo} from './InstagramButton';

export function InstagramBanner() {
  if (!STORE_CONFIG.socialLinks.instagram) {
    return null;
  }

  return (
    <section
      aria-label="Instagram Hesabımız"
      className="relative overflow-hidden bg-[#141518] py-14 text-[#FFFFFF] sm:py-16"
    >
      {/* Subtle signature Instagram ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-[#E1306C]/22 blur-[110px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-[#833AB4]/20 blur-[110px]"
      />

      <div className="relative z-10 mx-auto flex max-w-[1360px] flex-col items-start justify-between gap-7 px-5 sm:px-8 lg:flex-row lg:items-center lg:px-10">
        <div className="flex items-start gap-4 sm:items-center sm:gap-5">
          <div className="inline-flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-gradient-to-tr from-[#F77737] via-[#E1306C] to-[#833AB4] text-[#FFFFFF] shadow-[0_14px_30px_-10px_rgba(225,48,108,0.65)] sm:h-16 sm:w-16">
            <InstagramLogo className="h-7 w-7 sm:h-8 sm:w-8" />
          </div>
          <div>
            <p className="text-[12px] font-semibold tracking-[0.16em] uppercase text-[#F472B6]">
              Sosyal Medya
            </p>
            <h2 className="font-display mt-1 text-balance text-[clamp(1.5rem,2.6vw,2.15rem)] leading-[1.15] font-bold text-[#FFFFFF]">
              {STORE_CONFIG.instagramHandle}
            </h2>
            <p className="mt-1.5 max-w-xl text-[14px] leading-relaxed text-[#E5E7EB]/82 sm:text-[15px]">
              Güncel spor ayakkabı modellerimizi ve mağaza duyurularımızı Instagram hesabımızdan takip edin.
            </p>
          </div>
        </div>

        <InstagramButton
          variant="large"
          showHandle
          className="w-full sm:w-auto"
        />
      </div>
    </section>
  );
}
