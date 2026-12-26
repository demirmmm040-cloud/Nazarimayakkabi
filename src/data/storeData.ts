/**
 * NAZARIM AYAKKABI — Merkezi İçerik ve Mağaza Yapılandırma Dosyası
 *
 * Mağaza sahibi telefon numarası, WhatsApp hattı, çalışma saatleri,
 * sosyal medya bağlantıları ve mağaza vitrini içeriklerini yalnızca bu dosyadan güncelleyebilir.
 * Bu dijital vitrinde fiyat, marka adı, stok bilgisi veya ürün kodu yer almaz.
 */

/**
 * İşletmeye ait TEK ve SABİT konum yapılandırması.
 * Kaynak konum: 37°03'47.7"N 37°22'44.7"E (37.0632546, 37.3790689)
 * Hiçbir isim araması veya Places API sorgusu kullanılmaz.
 */
export const BUSINESS_LOCATION = {
  BUSINESS_NAME: 'Nazarım Ayakkabı',
  BUSINESS_MAP_URL:
    "https://www.google.com/maps/place/37%C2%B003'47.7%22N+37%C2%B022'44.7%22E/@37.0632546,37.3790689,18z/data=!4m4!3m3!8m2!3d37.0632546!4d37.3790689?hl=tr",
  BUSINESS_LATITUDE: 37.0632546,
  BUSINESS_LONGITUDE: 37.3790689,
} as const;

export type CategoryId =
  | 'all'
  | 'kadin-spor'
  | 'erkek-spor'
  | 'gunluk-sneaker'
  | 'cocuk-spor'
  | 'gunluk-rahat'
  | 'sandalet-terlik';

export interface StoreConfig {
  brandName: string;
  shortBrand: string;
  distinctionLabel: string;
  address: {
    street: string;
    neighborhood: string;
    district: string;
    city: string;
    postalCode: string;
    full: string;
  };
  coordinates: {
    lat: number;
    lng: number;
  };
  mapsQuery: string;
  directionsUrl: string;
  /** Doğrulanmış telefon numarası girildiğinde aktif olur (ör. "+90 342 000 00 00"). */
  phone: string | null;
  /** Doğrulanmış WhatsApp numarası (yalnızca rakam, ülke kodu ile ör. "905xxxxxxxxx"). */
  whatsappNumber: string | null;
  whatsappDefaultMessage: string;
  /** Doğrulanmış e-posta adresi girildiğinde görünür. */
  email: string | null;
  openingHours: {
    opensAt: string;
    closesAt: string | null;
    daysNote: string;
  };
  instagramHandle: string;
  socialLinks: {
    instagram: string | null;
    facebook: string | null;
    googleMaps: string;
  };
}

export const STORE_CONFIG: StoreConfig = {
  brandName: 'NAZARIM AYAKKABI',
  shortBrand: 'NAZARIM',
  distinctionLabel: "GAZİANTEP'İN ORİJİNAL NAZARIM AYAKKABI MAĞAZASI",
  address: {
    street: 'Kabasakal Paşa Cami Sk. No:14',
    neighborhood: 'Kepenek',
    district: 'Şahinbey',
    city: 'Gaziantep',
    postalCode: '27100',
    full: 'Kepenek, Kabasakal Paşa Cami Sk. No:14, 27100 Şahinbey/Gaziantep',
  },
  coordinates: {
    lat: BUSINESS_LOCATION.BUSINESS_LATITUDE,
    lng: BUSINESS_LOCATION.BUSINESS_LONGITUDE,
  },
  mapsQuery: `${BUSINESS_LOCATION.BUSINESS_LATITUDE},${BUSINESS_LOCATION.BUSINESS_LONGITUDE}`,
  directionsUrl: BUSINESS_LOCATION.BUSINESS_MAP_URL,
  phone: '+90 554 104 94 23',
  whatsappNumber: '905541049423',
  whatsappDefaultMessage:
    'Merhaba, NAZARIM AYAKKABI mağazanızdaki spor ayakkabı çeşitleri ve ziyaret saatleri hakkında bilgi almak istiyorum.',
  email: null,
  openingHours: {
    opensAt: '09:30',
    closesAt: null,
    daysNote: 'Kapanış saati ve tatil günleri mağaza tarafından güncellenecektir.',
  },
  instagramHandle: '@nazarim_ayakkabi',
  socialLinks: {
    instagram: 'https://www.instagram.com/nazarim_ayakkabi/',
    facebook: null,
    googleMaps: BUSINESS_LOCATION.BUSINESS_MAP_URL,
  },
};

export const IMAGES = {
  hero: '/src/assets/images/hero_flash_trio_1798294411414.jpg',
  womenSneakers: '/src/assets/images/cat_women_sneakers_1798062099634.jpg',
  menSneakers: '/src/assets/images/cat_men_sneakers_1798062100268.jpg',
  dailySneakers: '/src/assets/images/cat_daily_sneakers_1798062099927.jpg',
  kidsSneakers: '/src/assets/images/cat_kids_unbranded_1798061965845.jpg',
  casualComfort: '/src/assets/images/cat_casual_comfort_1798062100252.jpg',
  sandals: '/src/assets/images/cat_sandals_unbranded_1798061965925.jpg',
  sportRunner: '/src/assets/images/cat_sport_sneakers_1798061668846.jpg',
} as const;

export interface CategoryItem {
  id: Exclude<CategoryId, 'all'>;
  title: string;
  shortTitle: string;
  subtitle: string;
  image: string;
  imagePosition?: string;
}

export const CATEGORIES: CategoryItem[] = [
  {
    id: 'kadin-spor',
    title: 'Kadın Spor Ayakkabıları',
    shortTitle: 'Kadın Spor',
    subtitle: 'Beyaz, bej ve gri tonlarında modern kadın spor modelleri',
    image: IMAGES.womenSneakers,
    imagePosition: 'object-center',
  },
  {
    id: 'erkek-spor',
    title: 'Erkek Spor Ayakkabıları',
    shortTitle: 'Erkek Spor',
    subtitle: 'Siyah, gri ve farklı renklerde günlük erkek spor seçenekleri',
    image: IMAGES.menSneakers,
    imagePosition: 'object-center',
  },
  {
    id: 'gunluk-sneaker',
    title: 'Günlük Sneaker Modelleri',
    shortTitle: 'Günlük Sneaker',
    subtitle: 'Her kombine uyum sağlayan sade ve modern sneaker alternatifleri',
    image: IMAGES.dailySneakers,
    imagePosition: 'object-center',
  },
  {
    id: 'cocuk-spor',
    title: 'Çocuk Spor Ayakkabıları',
    shortTitle: 'Çocuk Spor',
    subtitle: 'Okul ve günlük hareketlilik için hafif çocuk spor ayakkabıları',
    image: IMAGES.kidsSneakers,
    imagePosition: 'object-center',
  },
  {
    id: 'gunluk-rahat',
    title: 'Günlük Rahat Ayakkabılar',
    shortTitle: 'Günlük Rahat',
    subtitle: 'Nefes alabilen örme yüzeyli, hafif ve esnek yürüyüş modelleri',
    image: IMAGES.casualComfort,
    imagePosition: 'object-center',
  },
  {
    id: 'sandalet-terlik',
    title: 'Sandalet ve Terlikler',
    shortTitle: 'Sandalet & Terlik',
    subtitle: 'Sıcak günler ve ev içi kullanım için sade sandalet ve terlik çeşitleri',
    image: IMAGES.sandals,
    imagePosition: 'object-center',
  },
];

export interface ShowcaseItem {
  key: string;
  category: Exclude<CategoryId, 'all'>;
  categoryLabel: string;
  description: string;
  image: string;
  imagePosition?: string;
  inStoreNote: string;
}

/**
 * MAĞAZA VİTRİN SEÇENEKLERİ
 * Görseller markasız ve temsilîdir. Fiyat, marka adı, stok bilgisi veya ürün kodu içermez.
 */
export const STORE_SHOWCASE_ITEMS: ShowcaseItem[] = [
  {
    key: 'kadin-spor-secenek',
    category: 'kadin-spor',
    categoryLabel: 'Kadın Spor Ayakkabıları',
    description:
      'Açık renkli, hafif tabanlı ve gün boyu kullanıma uygun modern kadın spor ayakkabı modelleri.',
    image: IMAGES.womenSneakers,
    imagePosition: 'object-center',
    inStoreNote:
      'Kadın spor ayakkabı grubunda farklı renk ve kalıp seçeneklerini mağazamızda yakından inceleyebilirsiniz.',
  },
  {
    key: 'erkek-spor-secenek',
    category: 'erkek-spor',
    categoryLabel: 'Erkek Spor Ayakkabıları',
    description:
      'Siyah ve gri ağırlıklı, esnek tabanlı ve günlük tempoya eşlik eden erkek spor ayakkabı çeşitleri.',
    image: IMAGES.menSneakers,
    imagePosition: 'object-center',
    inStoreNote:
      'Farklı numara ve renk alternatifleri için Kepenek mağazamızı ziyaret ederek modelleri deneyebilirsiniz.',
  },
  {
    key: 'gunluk-sneaker-secenek',
    category: 'gunluk-sneaker',
    categoryLabel: 'Günlük Sneaker Modelleri',
    description:
      'Beyaz, gri ve sade renk tonlarıyla günlük giyime kolay uyum sağlayan düz tabanlı sneaker seçenekleri.',
    image: IMAGES.dailySneakers,
    imagePosition: 'object-center',
    inStoreNote:
      'Günlük kullanım için farklı taban ve üst yüzey yapılarına sahip sneaker çeşitleri mağazada yer almaktadır.',
  },
  {
    key: 'cocuk-spor-secenek',
    category: 'cocuk-spor',
    categoryLabel: 'Çocuk Spor Ayakkabıları',
    description:
      'Okul, oyun ve günlük kullanım için cırt cırtlı ve bağcıklı, rahat çocuk spor ayakkabı alternatifleri.',
    image: IMAGES.kidsSneakers,
    imagePosition: 'object-center',
    inStoreNote:
      'Çocuklar için farklı yaş gruplarına ve numara aralıklarına hitap eden spor modeller mağazamızda bulunmaktadır.',
  },
  {
    key: 'gunluk-rahat-secenek',
    category: 'gunluk-rahat',
    categoryLabel: 'Günlük Rahat Ayakkabılar',
    description:
      'Hafif köpük tabanlı ve nefes alabilen örme dokulu, uzun yürüyüşlere uygun rahat ayakkabı modelleri.',
    image: IMAGES.casualComfort,
    imagePosition: 'object-center',
    inStoreNote:
      'Günlük rahatlık arayan ziyaretçilerimiz modelleri mağazamızda acele etmeden özgürce deneyebilir.',
  },
  {
    key: 'sandalet-terlik-secenek',
    category: 'sandalet-terlik',
    categoryLabel: 'Sandalet ve Terlikler',
    description:
      'Sıcak havalar ve günlük ev içi kullanım için hafif, sade bantlı sandalet ve terlik çeşitleri.',
    image: IMAGES.sandals,
    imagePosition: 'object-center',
    inStoreNote:
      'Mevsime göre kadın, erkek ve çocuk için farklı sandalet ve terlik seçeneklerini mağazamızda görebilirsiniz.',
  },
];

export interface AdvantageItem {
  index: string;
  title: string;
  description: string;
}

export const ADVANTAGES: AdvantageItem[] = [
  {
    index: '01',
    title: 'Uygun Fiyatlar',
    description: 'Her bütçeye hitap eden seçenekler.',
  },
  {
    index: '02',
    title: 'Geniş Spor Çeşitliliği',
    description: 'Kadın, erkek ve çocuklar için farklı sneaker ve spor modeller.',
  },
  {
    index: '03',
    title: 'Her Tarza Uygun',
    description: 'Beyaz, siyah, gri ve farklı renklerde günlük alternatifler.',
  },
  {
    index: '04',
    title: 'Fiziksel Mağaza',
    description: 'Ürünleri yakından ve rahatça inceleyebileceğiniz alışveriş deneyimi.',
  },
];

export interface ReviewItem {
  id: string;
  quote: string;
  source: string;
}

/**
 * GERÇEK GOOGLE YORUMLARINDAN ALINTILAR
 * Doğrulanmamış isim, tarih veya yıldız puanı kesinlikle eklenmemiştir.
 */
export const CUSTOMER_REVIEWS: ReviewItem[] = [
  {
    id: 'rev-1',
    quote: "Gaziantep'in en uygun ayakkabı satan yeri, çeşidi de bol.",
    source: 'Google yorumları',
  },
  {
    id: 'rev-2',
    quote: 'Çok çeşidi var, fiyatları uygun.',
    source: 'Google yorumları',
  },
  {
    id: 'rev-3',
    quote: 'Çocuk, bayan, erkek, çanta, terlik her şey var.',
    source: 'Google yorumları',
  },
  {
    id: 'rev-4',
    quote: '7 sene önce aldığım ayakkabıları hâlâ giyiyorum.',
    source: 'Google yorumları',
  },
  {
    id: 'rev-5',
    quote: 'Fiyatlar uygun, kendinize göre ayakkabı bulabiliyorsunuz.',
    source: 'Google yorumları',
  },
  {
    id: 'rev-6',
    quote: 'Kibar ve saygılı davranıyorlar.',
    source: 'Google yorumları',
  },
];

export const NAV_LINKS: Array<{label: string; href: string; category?: CategoryId}> = [
  {label: 'Ana Sayfa', href: '#ana-sayfa'},
  {label: 'Kadın Spor', href: '#urun-vitrini', category: 'kadin-spor'},
  {label: 'Erkek Spor', href: '#urun-vitrini', category: 'erkek-spor'},
  {label: 'Sneaker', href: '#urun-vitrini', category: 'gunluk-sneaker'},
  {label: 'Çocuk Spor', href: '#urun-vitrini', category: 'cocuk-spor'},
  {label: 'Sandalet & Terlik', href: '#urun-vitrini', category: 'sandalet-terlik'},
  {label: 'Hakkımızda', href: '#hakkimizda'},
  {label: 'İletişim', href: '#iletisim'},
];
