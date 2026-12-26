import {STORE_CONFIG} from '../data/storeData';

export function FloatingWhatsApp() {
  if (!STORE_CONFIG.whatsappNumber) {
    return null;
  }

  const href = `https://wa.me/${STORE_CONFIG.whatsappNumber}?text=${encodeURIComponent(
    STORE_CONFIG.whatsappDefaultMessage
  )}`;

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`WhatsApp üzerinden iletişime geç (${STORE_CONFIG.phone ?? ''})`.trim()}
      className="group fixed bottom-5 right-5 z-40 inline-flex h-14 items-center gap-2.5 rounded-full bg-[#25D366] px-4 text-[#FFFFFF] shadow-lg shadow-black/25 transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#1fb858] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#171717] sm:bottom-6 sm:right-6 sm:px-5"
    >
      <svg
        viewBox="0 0 24 24"
        fill="currentColor"
        aria-hidden="true"
        className="h-6 w-6 shrink-0"
      >
        <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2Zm5.82 14.12c-.24.68-1.42 1.3-1.95 1.38-.5.07-1.13.1-1.82-.12-.42-.13-.96-.31-1.65-.61-2.91-1.26-4.81-4.19-4.96-4.38-.14-.19-1.18-1.57-1.18-3 0-1.42.75-2.12 1.01-2.41.27-.29.58-.36.77-.36.19 0 .39 0 .56.01.18.01.42-.07.66.5.24.58.82 2 .89 2.15.07.14.12.31.02.5-.1.19-.15.31-.29.48-.15.17-.31.38-.44.51-.15.15-.3.31-.13.6.17.29.75 1.24 1.62 2.01 1.11.99 2.05 1.3 2.34 1.44.29.15.46.12.63-.07.17-.19.72-.84.91-1.13.19-.29.39-.24.65-.15.27.1 1.69.8 1.98.94.29.15.48.22.55.34.08.12.08.7-.16 1.38Z" />
      </svg>
      <span className="hidden whitespace-nowrap text-sm font-bold tracking-[0.01em] sm:inline">
        WhatsApp
      </span>
    </a>
  );
}
