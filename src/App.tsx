import {useState} from 'react';
import {CategoryId} from './data/storeData';
import {Header} from './components/Header';
import {Hero} from './components/Hero';
import {ManufacturerTrust} from './components/ManufacturerTrust';
import {Categories} from './components/Categories';
import {ProductShowcase} from './components/ProductShowcase';
import {WhyNazarim} from './components/WhyNazarim';
import {ReviewsCarousel} from './components/ReviewsCarousel';
import {BrandStory} from './components/BrandStory';
import {ExactLocationSection} from './components/ExactLocationSection';
import {StoreLocationSection} from './components/StoreLocationSection';
import {ContactSection} from './components/ContactSection';
import {Footer} from './components/Footer';
import {FloatingWhatsApp} from './components/FloatingWhatsApp';
import {FloatingInstagram} from './components/FloatingInstagram';
import {InstagramBanner} from './components/InstagramBanner';

export default function App() {
  const [activeCategory, setActiveCategory] = useState<CategoryId>('all');

  const handleExploreClick = () => {
    const target = document.getElementById('urun-vitrini');
    if (target) {
      target.scrollIntoView({behavior: 'smooth', block: 'start'});
    }
  };

  return (
    <div className="min-h-screen bg-[#FFFFFF] text-[#171717]">
      <a
        href="#ana-icerik"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:bg-[#111111] focus:px-4 focus:py-2 focus:text-sm focus:text-[#FFFFFF]"
      >
        Ana içeriğe geç
      </a>

      <Header onSelectCategory={setActiveCategory} />

      <main id="ana-icerik">
        <Hero onExploreClick={handleExploreClick} />
        <ManufacturerTrust />
        <Categories onSelectCategory={setActiveCategory} />
        <ProductShowcase
          activeCategory={activeCategory}
          onSelectCategory={setActiveCategory}
        />
        <WhyNazarim />
        <ReviewsCarousel />
        <BrandStory />
        <ExactLocationSection />
        <StoreLocationSection />
        <InstagramBanner />
        <ContactSection />
      </main>

      <Footer onSelectCategory={setActiveCategory} />
      <FloatingInstagram />
      <FloatingWhatsApp />
    </div>
  );
}
