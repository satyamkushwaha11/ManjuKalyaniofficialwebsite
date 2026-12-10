import React from 'react';
import { motion } from 'motion/react';
import { Play, Calendar, Sparkles } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import SmartImage from './SmartImage';
import heroBackdrop from '../assets/images/hero_temple_courtyard_1796830521531.jpg';

const MANJU_PORTRAIT_URL =
  'https://i.ytimg.com/vi/J8_G05JKhOg/hq720.jpg?sqp=-oaymwE7CK4FEIIDSFryq4qpAy0IARUAAAAAGAElAADIQj0AgKJD8AEB-AH-CYAC0AWKAgwIABABGE0gXChlMA8%3D&rs=AOn4CLDA2eQoDjhiEn1GkOZ5BZRHBx085g';

interface HeroProps {
  onFlowerShower: () => void;
}

const Hero: React.FC<HeroProps> = ({ onFlowerShower }) => {
  const { t } = useLanguage();

  return (
    <section
      id="home"
      className="relative pt-24 pb-16 sm:pt-28 sm:pb-20 lg:pt-32 lg:pb-24 overflow-x-clip"
    >
      {/* Subtle temple courtyard background with contrast scrim */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <img
          src={heroBackdrop}
          alt=""
          aria-hidden="true"
          className="w-full h-full object-cover opacity-22"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#FCF9F4]/88 via-[#FCF9F4]/72 to-[#FCF9F4]" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column: Editorial Hierarchy */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 text-left"
          >
            <p className="text-xs sm:text-sm font-semibold uppercase tracking-[0.16em] text-saffron mb-4">
              {t('hero_badge')}
            </p>

            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-display-serif font-bold text-maroon leading-[1.12] tracking-tight mb-5">
              {t('hero_title_1')}{' '}
              <span className="text-saffron block sm:inline">{t('hero_title_2')}</span>
            </h1>

            <p className="text-base sm:text-lg lg:text-xl text-stone-700 max-w-xl mb-8 leading-relaxed">
              {t('hero_desc')}
            </p>

            <div className="flex flex-col sm:flex-row sm:flex-wrap gap-3 sm:gap-3.5">
              <a
                href="#videos"
                className="min-h-[48px] px-6 py-3.5 bg-maroon text-white rounded-xl font-semibold text-base hover:bg-stone-900 transition-colors duration-200 shadow-sm inline-flex items-center justify-center gap-2.5 whitespace-nowrap"
              >
                <Play size={18} fill="currentColor" aria-hidden="true" />
                <span>{t('hero_btn_listen')}</span>
              </a>
              <a
                href="#events"
                className="min-h-[48px] px-6 py-3.5 bg-white/95 border border-maroon/25 text-maroon rounded-xl font-semibold text-base hover:border-maroon hover:bg-white transition-colors duration-200 inline-flex items-center justify-center gap-2 whitespace-nowrap"
              >
                <Calendar size={18} aria-hidden="true" />
                <span>{t('hero_btn_events')}</span>
              </a>
              <button
                type="button"
                onClick={onFlowerShower}
                className="min-h-[48px] px-5 py-3.5 bg-cream border border-saffron/45 text-maroon rounded-xl font-semibold text-base hover:bg-amber-50 transition-colors duration-200 inline-flex items-center justify-center gap-2 whitespace-nowrap cursor-pointer"
              >
                <Sparkles size={18} className="text-saffron" aria-hidden="true" />
                <span>{t('hero_btn_flowers')}</span>
              </button>
            </div>
          </motion.div>

          {/* Right Column: Portrait Frame with Subtle Rotating Sacred Halo */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5"
          >
            <div className="relative max-w-sm sm:max-w-md mx-auto lg:max-w-none flex items-center justify-center">
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 50, repeat: Infinity, ease: 'linear' }}
                className="hidden sm:block absolute -inset-6 rounded-full border border-dashed border-saffron/30 -z-10 pointer-events-none"
                aria-hidden="true"
              />
              <motion.div
                animate={{ y: [0, -6, 0] }}
                transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
                className="w-full rounded-2xl overflow-hidden aspect-[4/5] shadow-xl border-4 sm:border-8 border-white bg-cream"
              >
                <SmartImage
                  src={MANJU_PORTRAIT_URL}
                  alt={t('hero_img_alt')}
                  fallbackTitle={t('brand_name')}
                  className="w-full h-full object-cover"
                />
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
