import {ArrowUpRight} from 'lucide-react';
import {STORE_CONFIG} from '../data/storeData';

interface InstagramButtonProps {
  variant?: 'gradient' | 'dark' | 'compact' | 'large';
  showHandle?: boolean;
  fullWidth?: boolean;
  className?: string;
}

export function InstagramLogo({className = 'h-5 w-5'}: {className?: string}) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <rect
        x="2.25"
        y="2.25"
        width="19.5"
        height="19.5"
        rx="5.5"
        stroke="currentColor"
        strokeWidth="2.1"
      />
      <circle cx="12" cy="12" r="4.5" stroke="currentColor" strokeWidth="2.1" />
      <circle cx="17.6" cy="6.4" r="1.3" fill="currentColor" />
    </svg>
  );
}

export function InstagramButton({
  variant = 'gradient',
  showHandle = false,
  fullWidth = false,
  className = '',
}: InstagramButtonProps) {
  const href = STORE_CONFIG.socialLinks.instagram;
  if (!href) {
    return null;
  }

  const widthClass = fullWidth ? 'w-full' : 'w-auto';

  if (variant === 'large') {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Instagram'da Bizi Takip Edin (${STORE_CONFIG.instagramHandle})`}
        className={`group inline-flex min-h-[58px] shrink-0 items-center justify-center gap-3 bg-gradient-to-r from-[#833AB4] via-[#C13584] to-[#E1306C] px-5 py-4 text-[15px] font-extrabold text-[#FFFFFF] shadow-[0_18px_38px_-12px_rgba(225,48,108,0.7)] transition-all duration-200 hover:-translate-y-0.5 hover:brightness-110 sm:gap-3.5 sm:px-8 sm:text-[16px] ${widthClass} ${className}`}
      >
        <InstagramLogo className="h-6 w-6 shrink-0" />
        <span className="flex min-w-0 flex-col text-left leading-tight">
          <span className="whitespace-nowrap">Instagram&apos;da Bizi Takip Edin</span>
          {showHandle && (
            <span className="mt-0.5 text-[13px] font-semibold text-[#FFFFFF]/90">
              {STORE_CONFIG.instagramHandle}
            </span>
          )}
        </span>
        <ArrowUpRight className="h-5 w-5 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
      </a>
    );
  }

  if (variant === 'compact') {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Instagram'da Bizi Takip Edin (${STORE_CONFIG.instagramHandle})`}
        className={`group inline-flex min-h-[44px] shrink-0 items-center gap-2.5 whitespace-nowrap bg-gradient-to-r from-[#833AB4] via-[#C13584] to-[#E1306C] px-4 py-2.5 text-[13px] font-bold text-[#FFFFFF] shadow-[0_10px_24px_-10px_rgba(225,48,108,0.65)] transition-all duration-200 hover:-translate-y-0.5 hover:brightness-110 ${widthClass} ${className}`}
      >
        <InstagramLogo className="h-4.5 w-4.5 shrink-0" />
        <span>Instagram&apos;da Bizi Takip Edin</span>
        <ArrowUpRight className="h-4 w-4 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
      </a>
    );
  }

  if (variant === 'dark') {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Instagram'da Bizi Takip Edin (${STORE_CONFIG.instagramHandle})`}
        className={`group inline-flex min-h-[52px] shrink-0 items-center justify-between gap-3 border border-[#FFFFFF]/22 bg-[#171717] px-5 py-3 text-sm font-bold text-[#FFFFFF] transition-all duration-200 hover:border-[#E1306C] hover:bg-[#1f1f23] ${widthClass} ${className}`}
      >
        <span className="inline-flex items-center gap-3">
          <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-md bg-gradient-to-tr from-[#F77737] via-[#E1306C] to-[#833AB4] text-[#FFFFFF]">
            <InstagramLogo className="h-5 w-5" />
          </span>
          <span className="flex flex-col text-left leading-tight">
            <span className="whitespace-nowrap">Instagram&apos;da Bizi Takip Edin</span>
            {showHandle && (
              <span className="mt-0.5 text-[12px] font-medium text-[#FFFFFF]/72">
                {STORE_CONFIG.instagramHandle}
              </span>
            )}
          </span>
        </span>
        <ArrowUpRight className="h-4 w-4 shrink-0 text-[#FFFFFF]/75 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#FFFFFF]" />
      </a>
    );
  }

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Instagram'da Bizi Takip Edin (${STORE_CONFIG.instagramHandle})`}
      className={`group inline-flex min-h-[52px] shrink-0 items-center justify-center gap-2.5 bg-gradient-to-r from-[#833AB4] via-[#C13584] to-[#E1306C] px-4 py-3.5 text-[14px] font-bold text-[#FFFFFF] shadow-[0_14px_30px_-12px_rgba(225,48,108,0.7)] transition-all duration-200 hover:-translate-y-0.5 hover:brightness-110 sm:gap-3 sm:px-6 sm:text-[15px] ${widthClass} ${className}`}
    >
      <InstagramLogo className="h-5.5 w-5.5 shrink-0" />
      <span className="flex min-w-0 flex-col text-left leading-tight">
        <span className="whitespace-nowrap">Instagram&apos;da Bizi Takip Edin</span>
        {showHandle && (
          <span className="mt-0.5 text-[12px] font-semibold text-[#FFFFFF]/90">
            {STORE_CONFIG.instagramHandle}
          </span>
        )}
      </span>
      <ArrowUpRight className="h-4.5 w-4.5 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
    </a>
  );
}
