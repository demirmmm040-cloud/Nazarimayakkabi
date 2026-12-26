import {useEffect, useState} from 'react';
import {Menu, X, ArrowUpRight} from 'lucide-react';
import {CategoryId, NAV_LINKS, STORE_CONFIG} from '../data/storeData';
import {InstagramButton} from './InstagramButton';

interface HeaderProps {
  onSelectCategory: (category: CategoryId) => void;
}

export function Header({onSelectCategory}: HeaderProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 12);
    };
    window.addEventListener('scroll', handleScroll, {passive: true});
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isMenuOpen]);

  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string,
    category?: CategoryId
  ) => {
    setIsMenuOpen(false);
    if (category) {
      e.preventDefault();
      onSelectCategory(category);
      const target = document.getElementById('urun-vitrini');
      if (target) {
        target.scrollIntoView({behavior: 'smooth', block: 'start'});
      }
      return;
    }

    if (href.startsWith('#')) {
      e.preventDefault();
      const target = document.getElementById(href.slice(1));
      if (target) {
        target.scrollIntoView({behavior: 'smooth', block: 'start'});
      }
    }
  };

  return (
    <>
      <header
        className={`sticky top-0 z-40 w-full transition-colors duration-200 ${
          isScrolled
            ? 'border-b border-[#FFFFFF]/12 bg-[#111111]/95 backdrop-blur-md'
            : 'border-b border-[#FFFFFF]/10 bg-[#111111]'
        }`}
      >
        <div className="mx-auto flex h-16 max-w-[1360px] items-center justify-between gap-6 px-4 sm:px-6 lg:h-[72px] lg:gap-8 lg:px-10">
          {/* Brand Wordmark */}
          <a
            href="#ana-sayfa"
            onClick={(e) => handleNavClick(e, '#ana-sayfa')}
            className="font-display shrink-0 whitespace-nowrap text-lg font-bold tracking-[0.04em] text-[#FFFFFF] transition-opacity hover:opacity-85 sm:text-xl"
          >
            {STORE_CONFIG.brandName}
          </a>

          {/* Desktop Navigation */}
          <nav
            aria-label="Ana menü"
            className="hidden items-center gap-5 lg:flex xl:gap-6"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href, link.category)}
                className="group relative shrink-0 whitespace-nowrap py-1 text-[13px] font-medium text-[#E5E7EB]/85 transition-colors hover:text-[#FFFFFF]"
              >
                {link.label}
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 -bottom-0.5 h-[2px] origin-left scale-x-0 bg-[#C8A97E] transition-transform duration-200 group-hover:scale-x-100"
                />
              </a>
            ))}
          </nav>

          {/* Primary Action & Mobile Menu Trigger */}
          <div className="flex shrink-0 items-center gap-3">
            <a
              href="#adres-rehberi"
              onClick={(e) => handleNavClick(e, '#adres-rehberi')}
              className="hidden shrink-0 whitespace-nowrap bg-[#C8A97E] px-5 py-2.5 text-[13px] font-bold text-[#111111] transition-colors duration-200 hover:bg-[#d8be98] sm:inline-flex"
            >
              Mağazamıza Ulaşın
            </a>
            <button
              type="button"
              aria-label={isMenuOpen ? 'Menüyü kapat' : 'Menüyü aç'}
              aria-expanded={isMenuOpen}
              aria-controls="mobile-navigation"
              onClick={() => setIsMenuOpen((prev) => !prev)}
              className="inline-flex h-11 w-11 items-center justify-center border border-[#FFFFFF]/20 text-[#FFFFFF] transition-colors hover:bg-[#FFFFFF]/10 lg:hidden"
            >
              {isMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      {isMenuOpen && (
        <div
          id="mobile-navigation"
          role="dialog"
          aria-modal="true"
          aria-label="Mobil menü"
          className="fixed inset-0 z-50 flex flex-col bg-[#111111] text-[#FFFFFF] lg:hidden"
        >
          <div className="flex h-16 items-center justify-between border-b border-[#FFFFFF]/12 px-4 sm:px-6">
            <span className="font-display text-lg font-bold tracking-[0.04em] text-[#FFFFFF]">
              {STORE_CONFIG.brandName}
            </span>
            <button
              type="button"
              aria-label="Menüyü kapat"
              onClick={() => setIsMenuOpen(false)}
              className="inline-flex h-11 w-11 items-center justify-center border border-[#FFFFFF]/20 text-[#FFFFFF]"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <nav aria-label="Mobil bağlantılar" className="flex-1 overflow-y-auto px-6 py-8">
            <ul className="divide-y divide-[#FFFFFF]/10">
              {NAV_LINKS.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    onClick={(e) => handleNavClick(e, link.href, link.category)}
                    className="flex min-h-[52px] items-center justify-between py-3 text-lg font-semibold text-[#FFFFFF] transition-colors hover:text-[#C8A97E]"
                  >
                    <span>{link.label}</span>
                    <ArrowUpRight className="h-4 w-4 text-[#C8A97E]" />
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="border-t border-[#FFFFFF]/12 bg-[#1B1D22] p-6">
            <p className="mb-1 text-xs font-semibold tracking-[0.12em] uppercase text-[#C8A97E]">
              {STORE_CONFIG.distinctionLabel}
            </p>
            <p className="mb-4 text-sm leading-relaxed text-[#E5E7EB]/82">
              {STORE_CONFIG.address.full}
            </p>
            {STORE_CONFIG.phone && (
              <a
                href={`tel:${STORE_CONFIG.phone.replace(/\s+/g, '')}`}
                className="mb-4 block text-sm font-semibold text-[#FFFFFF] tabular-nums hover:text-[#C8A97E]"
              >
                {STORE_CONFIG.phone}
              </a>
            )}
            <div className="flex flex-col gap-2.5">
              <InstagramButton variant="gradient" fullWidth />
              {STORE_CONFIG.whatsappNumber && (
                <a
                  href={`https://wa.me/${STORE_CONFIG.whatsappNumber}?text=${encodeURIComponent(
                    STORE_CONFIG.whatsappDefaultMessage
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex min-h-[46px] w-full items-center justify-center gap-2 bg-[#25D366] px-6 py-3 text-sm font-bold text-[#FFFFFF]"
                >
                  WhatsApp ile Yazın
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              )}
              <a
                href={STORE_CONFIG.directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-[46px] w-full items-center justify-center gap-2 bg-[#C8A97E] px-6 py-3 text-sm font-bold text-[#111111]"
              >
                Mağazamıza Yol Tarifi
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
