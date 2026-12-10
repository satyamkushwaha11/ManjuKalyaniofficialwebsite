import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Maximize2, ChevronLeft, ChevronRight } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import SmartImage from './SmartImage';
import heroTempleImg from '../assets/images/hero_temple_courtyard_1796830521531.jpg';
import ganeshImg from '../assets/images/darshan_ganesh_ji_1796830521297.jpg';
import radhaKrishnaImg from '../assets/images/darshan_radha_krishna_1796830521694.jpg';
import vyasaPeethImg from '../assets/images/katha_vyasa_peeth_1796830522228.jpg';
import bhajanSandhyaImg from '../assets/images/bhajan_sandhya_evening_1796830522887.jpg';
import krishna3D from '../assets/images/god_3d_krishna_1796884009370.jpg';

type GalleryCategoryId = 'all' | 'katha' | 'bhajan' | 'utsav' | 'darshan';

interface GalleryItem {
  id: number;
  src: string;
  titleKey: string;
  categoryId: Exclude<GalleryCategoryId, 'all'>;
  categoryKey: string;
}

const GALLERY_IMAGES: GalleryItem[] = [
  {
    id: 1,
    src: 'https://i.ytimg.com/vi/J8_G05JKhOg/hq720.jpg?sqp=-oaymwE7CK4FEIIDSFryq4qpAy0IARUAAAAAGAElAADIQj0AgKJD8AEB-AH-CYAC0AWKAgwIABABGE0gXChlMA8%3D&rs=AOn4CLDA2eQoDjhiEn1GkOZ5BZRHBx085g',
    titleKey: 'gallery_img_1',
    categoryId: 'katha',
    categoryKey: 'cat_katha',
  },
  {
    id: 2,
    src: 'https://i.ytimg.com/vi/xKHMnYaEacU/hq720.jpg?sqp=-oaymwE7CK4FEIIDSFryq4qpAy0IARUAAAAAGAElAADIQj0AgKJD8AEB-AH-CYAC0AWKAgwIABABGE4gWihlMA8%3D&rs=AOn4CLA7YCo2iDxzBTMScMmIBJRcwSIWdg',
    titleKey: 'gallery_img_2',
    categoryId: 'katha',
    categoryKey: 'cat_katha',
  },
  {
    id: 3,
    src: 'https://i.ytimg.com/vi/ccZPspJxROA/sddefault.jpg?v=6981adf5',
    titleKey: 'gallery_img_3',
    categoryId: 'katha',
    categoryKey: 'cat_katha',
  },
  {
    id: 4,
    src: vyasaPeethImg,
    titleKey: 'gallery_img_7',
    categoryId: 'utsav',
    categoryKey: 'cat_utsav',
  },
  {
    id: 5,
    src: bhajanSandhyaImg,
    titleKey: 'gallery_img_8',
    categoryId: 'bhajan',
    categoryKey: 'cat_bhajan',
  },
  {
    id: 6,
    src: heroTempleImg,
    titleKey: 'gallery_img_4',
    categoryId: 'utsav',
    categoryKey: 'cat_utsav',
  },
  {
    id: 7,
    src: ganeshImg,
    titleKey: 'gallery_img_5',
    categoryId: 'darshan',
    categoryKey: 'cat_darshan',
  },
  {
    id: 8,
    src: radhaKrishnaImg,
    titleKey: 'gallery_img_6',
    categoryId: 'darshan',
    categoryKey: 'cat_darshan',
  },
  {
    id: 9,
    src: krishna3D,
    titleKey: 'darshan_krishna_name',
    categoryId: 'darshan',
    categoryKey: 'cat_darshan',
  },
];

const CATEGORIES: { id: GalleryCategoryId; labelKey: string }[] = [
  { id: 'all', labelKey: 'cat_all' },
  { id: 'katha', labelKey: 'cat_katha' },
  { id: 'bhajan', labelKey: 'cat_bhajan' },
  { id: 'utsav', labelKey: 'cat_utsav' },
  { id: 'darshan', labelKey: 'cat_darshan' },
];

const Gallery = () => {
  const { t } = useLanguage();
  const [selectedImage, setSelectedImage] = useState<GalleryItem | null>(null);
  const [activeCategory, setActiveCategory] = useState<GalleryCategoryId>('all');
  const [carouselIndex, setCarouselIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const featuredSlides = GALLERY_IMAGES.slice(0, 6);

  const filteredImages =
    activeCategory === 'all'
      ? GALLERY_IMAGES
      : GALLERY_IMAGES.filter((img) => img.categoryId === activeCategory);

  useEffect(() => {
    if (isPaused) return;
    const interval = window.setInterval(() => {
      setCarouselIndex((prev) => (prev + 1) % featuredSlides.length);
    }, 4500);
    return () => window.clearInterval(interval);
  }, [isPaused, featuredSlides.length]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedImage(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const activeSlide = featuredSlides[carouselIndex];

  return (
    <section id="gallery" className="py-16 sm:py-20 lg:py-24 bg-cream/40 overflow-x-clip">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-12">
          <p className="text-xs sm:text-sm font-semibold uppercase tracking-[0.16em] text-saffron mb-3">
            {t('gallery_badge')}
          </p>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display-serif font-bold text-maroon mb-4">
            {t('gallery_title')}
          </h2>
          <p className="text-stone-600 text-base sm:text-lg leading-relaxed">
            {t('gallery_desc')}
          </p>
        </div>

        {/* Featured Auto-Advancing Photo Carousel */}
        <div
          className="relative max-w-5xl mx-auto mb-12 rounded-2xl overflow-hidden shadow-md border-4 border-white bg-stone-900"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          <div className="relative aspect-[16/9] sm:aspect-[21/9]">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeSlide.id}
                initial={{ opacity: 0, scale: 1.02 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.4 }}
                className="w-full h-full cursor-pointer"
                onClick={() => setSelectedImage(activeSlide)}
              >
                <SmartImage
                  src={activeSlide.src}
                  alt={t(activeSlide.titleKey)}
                  fallbackTitle={t(activeSlide.titleKey)}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                <div className="absolute bottom-4 left-4 right-16 sm:bottom-6 sm:left-8 sm:right-24">
                  <p className="text-xs uppercase tracking-wider text-amber-300 font-semibold mb-1">
                    {t(activeSlide.categoryKey)}
                  </p>
                  <h3 className="text-white text-lg sm:text-2xl font-display-serif font-bold line-clamp-1">
                    {t(activeSlide.titleKey)}
                  </h3>
                </div>
              </motion.div>
            </AnimatePresence>

            <button
              type="button"
              onClick={() =>
                setCarouselIndex((prev) => (prev - 1 + featuredSlides.length) % featuredSlides.length)
              }
              aria-label={t('gallery_carousel_prev')}
              className="absolute left-3 top-1/2 -translate-y-1/2 min-h-[44px] min-w-[44px] rounded-full bg-black/55 hover:bg-black/80 text-white flex items-center justify-center transition-colors cursor-pointer"
            >
              <ChevronLeft size={22} />
            </button>

            <button
              type="button"
              onClick={() => setCarouselIndex((prev) => (prev + 1) % featuredSlides.length)}
              aria-label={t('gallery_carousel_next')}
              className="absolute right-3 top-1/2 -translate-y-1/2 min-h-[44px] min-w-[44px] rounded-full bg-black/55 hover:bg-black/80 text-white flex items-center justify-center transition-colors cursor-pointer"
            >
              <ChevronRight size={22} />
            </button>
          </div>

          <div className="bg-stone-950/95 px-4 py-2.5 flex items-center justify-center gap-2">
            {featuredSlides.map((slide, idx) => (
              <button
                key={slide.id}
                type="button"
                onClick={() => setCarouselIndex(idx)}
                aria-label={t(slide.titleKey)}
                className={`h-2 rounded-full transition-all duration-200 cursor-pointer ${
                  idx === carouselIndex ? 'w-7 bg-amber-400' : 'w-2 bg-white/35 hover:bg-white/60'
                }`}
              />
            ))}
          </div>
        </div>

        {/* Responsive Filter Tabs */}
        <div
          className="flex items-center sm:justify-center gap-2 overflow-x-auto pb-2 mb-8 sm:mb-10 -mx-4 px-4 sm:mx-0 sm:px-0 sm:flex-wrap"
          role="tablist"
          aria-label={t('gallery_title')}
        >
          {CATEGORIES.map((category) => (
            <button
              key={category.id}
              type="button"
              role="tab"
              aria-selected={activeCategory === category.id}
              onClick={() => setActiveCategory(category.id)}
              className={`min-h-[44px] px-5 py-2 rounded-lg text-sm font-semibold whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer border ${
                activeCategory === category.id
                  ? 'bg-maroon border-maroon text-white shadow-xs'
                  : 'bg-white border-stone-200 text-stone-700 hover:border-saffron hover:text-maroon'
              }`}
            >
              {t(category.labelKey)}
            </button>
          ))}
        </div>

        {/* Gallery Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.2 }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6"
          >
            {filteredImages.map((image) => (
              <button
                key={image.id}
                type="button"
                onClick={() => setSelectedImage(image)}
                className="relative group aspect-[4/3] overflow-hidden rounded-2xl shadow-sm border-4 border-white bg-white cursor-pointer text-left focus-visible:outline-2 focus-visible:outline-maroon"
              >
                <SmartImage
                  src={image.src}
                  alt={t(image.titleKey)}
                  fallbackTitle={t(image.titleKey)}
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent sm:opacity-0 sm:group-hover:opacity-100 transition-opacity duration-200 flex flex-col justify-end p-4 sm:p-5">
                  <div className="flex justify-between items-end gap-3">
                    <div className="min-w-0">
                      <p className="text-[11px] uppercase tracking-wider text-amber-200 font-medium mb-0.5">
                        {t(image.categoryKey)}
                      </p>
                      <p className="text-white font-semibold text-sm sm:text-base line-clamp-2">
                        {t(image.titleKey)}
                      </p>
                    </div>
                    <Maximize2 size={18} className="text-white/85 shrink-0 mb-0.5" aria-hidden="true" />
                  </div>
                </div>
              </button>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/92 backdrop-blur-xs"
            onClick={() => setSelectedImage(null)}
            role="dialog"
            aria-modal="true"
            aria-label={t(selectedImage.titleKey)}
          >
            <button
              type="button"
              onClick={() => setSelectedImage(null)}
              aria-label={t('katha_modal_close')}
              className="absolute top-4 right-4 min-h-[44px] min-w-[44px] rounded-full bg-white/15 hover:bg-white/25 text-white flex items-center justify-center transition-colors z-[110] cursor-pointer"
            >
              <X size={24} />
            </button>

            <motion.div
              initial={{ scale: 0.96, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.96, opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="relative max-w-4xl w-full flex flex-col items-center"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="w-full max-h-[75vh] overflow-hidden rounded-xl border border-white/15 bg-stone-950 flex items-center justify-center">
                <SmartImage
                  src={selectedImage.src}
                  alt={t(selectedImage.titleKey)}
                  fallbackTitle={t(selectedImage.titleKey)}
                  className="max-h-[75vh] w-auto max-w-full object-contain"
                />
              </div>

              <div className="mt-4 text-center px-2">
                <p className="text-xs uppercase tracking-widest text-amber-300 font-semibold mb-1">
                  {t(selectedImage.categoryKey)}
                </p>
                <h3 className="text-lg sm:text-2xl font-display-serif font-bold text-white">
                  {t(selectedImage.titleKey)}
                </h3>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Gallery;
