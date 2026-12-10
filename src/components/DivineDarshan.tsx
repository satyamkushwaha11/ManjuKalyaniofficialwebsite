import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronLeft, ChevronRight, Flame, Sparkles } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import SmartImage from './SmartImage';
import krishna3D from '../assets/images/god_3d_krishna_1796884009370.jpg';
import ganesha3D from '../assets/images/god_3d_ganesha_1796884008991.jpg';
import shriram3D from '../assets/images/god_3d_shriram_1796884010666.jpg';

interface DivineDarshanProps {
  onFlowerShower: () => void;
}

interface DeitySlide {
  id: 'krishna' | 'ganesh' | 'ram';
  nameKey: string;
  titleKey: string;
  quoteKey: string;
  image: string;
  accentGradient: string;
}

const DEITIES: DeitySlide[] = [
  {
    id: 'krishna',
    nameKey: 'darshan_krishna_name',
    titleKey: 'darshan_krishna_title',
    quoteKey: 'darshan_krishna_quote',
    image: krishna3D,
    accentGradient: 'from-amber-200/50 via-orange-100/40 to-transparent',
  },
  {
    id: 'ganesh',
    nameKey: 'darshan_ganesh_name',
    titleKey: 'darshan_ganesh_title',
    quoteKey: 'darshan_ganesh_quote',
    image: ganesha3D,
    accentGradient: 'from-orange-200/50 via-amber-100/40 to-transparent',
  },
  {
    id: 'ram',
    nameKey: 'darshan_ram_name',
    titleKey: 'darshan_ram_title',
    quoteKey: 'darshan_ram_quote',
    image: shriram3D,
    accentGradient: 'from-yellow-200/50 via-amber-100/40 to-transparent',
  },
];

const DiyaFlame: React.FC<{ active: boolean }> = ({ active }) => (
  <div className="flex flex-col items-center select-none" aria-hidden="true">
    <motion.div
      animate={{
        scaleY: active ? [1, 1.24, 0.94, 1.18, 1] : [1, 1.1, 0.96, 1.06, 1],
        scaleX: active ? [1, 0.92, 1.06, 0.95, 1] : [1, 0.96, 1.03, 1],
        opacity: active ? [0.95, 1, 0.9, 1] : [0.78, 0.9, 0.8, 0.88],
      }}
      transition={{ duration: active ? 0.9 : 1.5, repeat: Infinity, ease: 'easeInOut' }}
      className="origin-bottom"
    >
      <svg width="26" height="34" viewBox="0 0 26 34" fill="none">
        <path
          d="M13 2C13 2 22 14 22 22C22 27 18 31 13 31C8 31 4 27 4 22C4 14 13 2 13 2Z"
          fill="#FF9933"
          opacity={active ? '0.95' : '0.8'}
        />
        <path
          d="M13 10C13 10 18 17.5 18 22.5C18 25.5 15.8 28 13 28C10.2 28 8 25.5 8 22.5C8 17.5 13 10 13 10Z"
          fill="#FEF08A"
        />
      </svg>
    </motion.div>
    <svg width="46" height="18" viewBox="0 0 46 18" fill="none" className="-mt-1.5">
      <path
        d="M4 4C4 4 12 16 23 16C34 16 42 4 42 4H4Z"
        fill="#B45309"
      />
      <ellipse cx="23" cy="4" rx="19" ry="3" fill="#D97706" />
    </svg>
  </div>
);

const DivineDarshan: React.FC<DivineDarshanProps> = ({ onFlowerShower }) => {
  const { t } = useLanguage();
  const [activeIndex, setActiveIndex] = useState(0);
  const [isAartiActive, setIsAartiActive] = useState(false);

  const activeDeity = DEITIES[activeIndex];

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + DEITIES.length) % DEITIES.length);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % DEITIES.length);
  };

  const handleTriggerAarti = () => {
    setIsAartiActive(true);
    onFlowerShower();
    window.setTimeout(() => {
      setIsAartiActive(false);
    }, 6500);
  };

  return (
    <section
      id="darshan"
      className="py-16 sm:py-20 lg:py-24 bg-gradient-to-b from-[#FCF9F4] via-cream/70 to-[#FCF9F4] overflow-x-clip relative"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-14">
          <p className="text-xs sm:text-sm font-semibold uppercase tracking-[0.16em] text-saffron mb-3">
            {t('darshan_badge')}
          </p>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display-serif font-bold text-maroon mb-4">
            {t('darshan_title')}
          </h2>
          <p className="text-stone-600 text-base sm:text-lg leading-relaxed">
            {t('darshan_desc')}
          </p>
        </div>

        {/* Deity Selector Tabs */}
        <div
          className="flex items-center justify-center gap-2 sm:gap-3 flex-wrap mb-8 sm:mb-10"
          role="tablist"
          aria-label={t('darshan_title')}
        >
          {DEITIES.map((deity, index) => (
            <button
              key={deity.id}
              type="button"
              role="tab"
              aria-selected={activeIndex === index}
              onClick={() => setActiveIndex(index)}
              className={`min-h-[44px] px-5 py-2 rounded-xl text-sm font-semibold transition-all duration-200 cursor-pointer border ${
                activeIndex === index
                  ? 'bg-maroon border-maroon text-white shadow-sm'
                  : 'bg-white border-maroon/15 text-stone-700 hover:border-saffron hover:text-maroon'
              }`}
            >
              {t(deity.nameKey)}
            </button>
          ))}
        </div>

        {/* Interactive 3D Animated Shrine Stage */}
        <div className="bg-white/85 backdrop-blur-sm border border-maroon/10 rounded-3xl p-6 sm:p-10 lg:p-12 shadow-sm max-w-5xl mx-auto">
          <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* Animated 3D Character + Rotating Mandala Halo */}
            <div className="lg:col-span-6 relative flex items-center justify-center py-4">
              {/* Rotating Sacred Lotus Chakra Mandala */}
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 42, repeat: Infinity, ease: 'linear' }}
                className="absolute w-[290px] h-[290px] sm:w-[370px] sm:h-[370px] pointer-events-none opacity-45"
                aria-hidden="true"
              >
                <svg viewBox="0 0 400 400" className="w-full h-full">
                  <circle
                    cx="200"
                    cy="200"
                    r="190"
                    fill="none"
                    stroke="#D97706"
                    strokeWidth="1.5"
                    strokeDasharray="6 8"
                  />
                  <circle
                    cx="200"
                    cy="200"
                    r="164"
                    fill="none"
                    stroke="#7A1212"
                    strokeWidth="1"
                    opacity="0.5"
                  />
                  {Array.from({ length: 16 }).map((_, i) => (
                    <ellipse
                      key={i}
                      cx="200"
                      cy="38"
                      rx="14"
                      ry="28"
                      fill="none"
                      stroke="#D97706"
                      strokeWidth="1.3"
                      transform={`rotate(${i * 22.5} 200 200)`}
                    />
                  ))}
                </svg>
              </motion.div>

              {/* Soft Glowing Aura */}
              <motion.div
                animate={{
                  scale: isAartiActive ? [1, 1.08, 1] : [1, 1.03, 1],
                  opacity: isAartiActive ? [0.6, 0.9, 0.6] : [0.35, 0.55, 0.35],
                }}
                transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
                className={`absolute w-64 h-64 sm:w-80 sm:h-80 rounded-full bg-gradient-radial ${activeDeity.accentGradient} blur-2xl pointer-events-none`}
                aria-hidden="true"
              />

              {/* Animated 3D Character Frame */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeDeity.id}
                  initial={{ opacity: 0, scale: 0.94, y: 12 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.94, y: -10 }}
                  transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                  className="relative z-10 w-60 h-60 sm:w-80 sm:h-80"
                >
                  <motion.div
                    animate={{ y: [0, -7, 0] }}
                    transition={{ duration: 4.8, repeat: Infinity, ease: 'easeInOut' }}
                    whileHover={{ scale: 1.02 }}
                    className="w-full h-full rounded-full overflow-hidden border-[6px] border-white shadow-xl ring-2 ring-saffron/40 bg-cream"
                  >
                    <SmartImage
                      src={activeDeity.image}
                      alt={t(activeDeity.nameKey)}
                      fallbackTitle={t(activeDeity.nameKey)}
                      className="w-full h-full object-cover"
                    />
                  </motion.div>

                  {/* Animated Circular Aarti Thali Path when Aarti is active */}
                  <AnimatePresence>
                    {isAartiActive && (
                      <motion.div
                        initial={{ opacity: 0, scale: 0.7 }}
                        animate={{ opacity: 1, scale: 1, rotate: 360 }}
                        exit={{ opacity: 0, scale: 0.7 }}
                        transition={{
                          rotate: { duration: 3.2, repeat: Infinity, ease: 'linear' },
                          opacity: { duration: 0.25 },
                        }}
                        className="absolute inset-0 pointer-events-none z-20"
                        aria-hidden="true"
                      >
                        <div className="absolute -top-3 left-1/2 -translate-x-1/2 flex items-center justify-center">
                          <div className="w-10 h-10 rounded-full bg-amber-400/35 blur-md absolute" />
                          <DiyaFlame active />
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              </AnimatePresence>

              {/* Twin Ceremonial Temple Diyas */}
              <div className="hidden sm:flex justify-between w-full max-w-[380px] absolute bottom-2 px-2 pointer-events-none z-20">
                <DiyaFlame active={isAartiActive} />
                <DiyaFlame active={isAartiActive} />
              </div>
            </div>

            {/* Deity Details, Mantra & Interactive Devotional Controls */}
            <div className="lg:col-span-6 text-center lg:text-left space-y-5">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeDeity.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.25 }}
                >
                  <p className="text-xs sm:text-sm font-semibold uppercase tracking-[0.14em] text-saffron mb-2">
                    {t(activeDeity.titleKey)}
                  </p>
                  <h3 className="text-2xl sm:text-3xl lg:text-4xl font-display-serif font-bold text-maroon mb-4">
                    {t(activeDeity.nameKey)}
                  </h3>
                  <p className="text-stone-700 text-base sm:text-lg leading-relaxed max-w-lg mx-auto lg:mx-0">
                    “{t(activeDeity.quoteKey)}”
                  </p>
                </motion.div>
              </AnimatePresence>

              {/* Aarti & Flower Shower Action Buttons */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center lg:justify-start gap-3 pt-2">
                <button
                  type="button"
                  onClick={handleTriggerAarti}
                  className={`min-h-[48px] px-6 py-3 rounded-xl font-semibold text-sm sm:text-base inline-flex items-center justify-center gap-2 transition-all duration-200 cursor-pointer shadow-sm ${
                    isAartiActive
                      ? 'bg-amber-500 text-stone-950'
                      : 'bg-maroon text-white hover:bg-stone-900'
                  }`}
                >
                  <Flame size={18} aria-hidden="true" />
                  <span>
                    {isAartiActive ? t('darshan_btn_aarti_stop') : t('darshan_btn_aarti')}
                  </span>
                </button>

                <button
                  type="button"
                  onClick={onFlowerShower}
                  className="min-h-[48px] px-6 py-3 bg-cream border border-saffron/40 text-maroon hover:bg-amber-50 rounded-xl font-semibold text-sm sm:text-base inline-flex items-center justify-center gap-2 transition-colors duration-200 cursor-pointer"
                >
                  <Sparkles size={18} className="text-saffron" aria-hidden="true" />
                  <span>{t('darshan_btn_flowers')}</span>
                </button>
              </div>

              {/* Carousel Prev / Dots / Next */}
              <div className="flex items-center justify-center lg:justify-start gap-4 pt-3">
                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label={t('darshan_prev')}
                  className="min-h-[44px] min-w-[44px] rounded-full border border-stone-200 bg-white hover:border-maroon text-stone-700 hover:text-maroon flex items-center justify-center transition-colors cursor-pointer"
                >
                  <ChevronLeft size={20} />
                </button>

                <div className="flex items-center gap-2">
                  {DEITIES.map((d, idx) => (
                    <button
                      key={d.id}
                      type="button"
                      onClick={() => setActiveIndex(idx)}
                      aria-label={t(d.nameKey)}
                      className={`h-2.5 rounded-full transition-all duration-200 cursor-pointer ${
                        idx === activeIndex ? 'w-7 bg-maroon' : 'w-2.5 bg-stone-300 hover:bg-saffron'
                      }`}
                    />
                  ))}
                </div>

                <button
                  type="button"
                  onClick={handleNext}
                  aria-label={t('darshan_next')}
                  className="min-h-[44px] min-w-[44px] rounded-full border border-stone-200 bg-white hover:border-maroon text-stone-700 hover:text-maroon flex items-center justify-center transition-colors cursor-pointer"
                >
                  <ChevronRight size={20} />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default DivineDarshan;
