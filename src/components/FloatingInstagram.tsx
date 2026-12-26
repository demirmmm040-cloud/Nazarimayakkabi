import {STORE_CONFIG} from '../data/storeData';
import {InstagramLogo} from './InstagramButton';

export function FloatingInstagram() {
  const href = STORE_CONFIG.socialLinks.instagram;
  if (!href) {
    return null;
  }

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      title={`Instagram'da Bizi Takip Edin (${STORE_CONFIG.instagramHandle})`}
      aria-label={`Instagram'da Bizi Takip Edin (${STORE_CONFIG.instagramHandle})`}
      className="group fixed right-6 bottom-[88px] z-40 inline-flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-tr from-[#F77737] via-[#E1306C] to-[#833AB4] text-[#FFFFFF] shadow-lg shadow-[#E1306C]/35 transition-all duration-200 hover:-translate-y-0.5 hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#171717] sm:bottom-[92px] sm:w-auto sm:gap-2.5 sm:px-5"
    >
      <InstagramLogo className="h-5.5 w-5.5 shrink-0" />
      <span className="hidden whitespace-nowrap text-[13px] font-bold tracking-[0.01em] sm:inline">
        Instagram&apos;da Bizi Takip Edin
      </span>
    </a>
  );
}
