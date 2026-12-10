import React from 'react';
import { motion } from 'motion/react';
import { useLanguage } from '../contexts/LanguageContext';
import SmartImage from './SmartImage';
import ganeshDarshan from '../assets/images/darshan_ganesh_ji_1796830521297.jpg';
import radhaKrishnaDarshan from '../assets/images/darshan_radha_krishna_1796830521694.jpg';

const About = () => {
  const { t } = useLanguage();

  return (
    <section id="about" className="py-16 sm:py-20 lg:py-24 bg-cream/60 overflow-x-clip">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Staggered Devotional Imagery */}
          <motion.div
            className="lg:col-span-5 order-2 lg:order-1"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="grid grid-cols-2 gap-4 sm:gap-5 max-w-md mx-auto lg:max-w-none">
              <div className="pt-6 sm:pt-10">
                <div className="rounded-2xl overflow-hidden shadow-md border-4 border-white aspect-[3/4] bg-white">
                  <SmartImage
                    src={ganeshDarshan}
                    alt={t('gallery_img_5')}
                    fallbackTitle={t('gallery_img_5')}
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
              <div>
                <div className="rounded-2xl overflow-hidden shadow-md border-4 border-white aspect-[3/4] bg-white">
                  <SmartImage
                    src={radhaKrishnaDarshan}
                    alt={t('gallery_img_6')}
                    fallbackTitle={t('gallery_img_6')}
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>
          </motion.div>

          {/* Editorial Bio & Stats */}
          <motion.div
            className="lg:col-span-7 order-1 lg:order-2"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.5, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
          >
            <p className="text-xs sm:text-sm font-semibold uppercase tracking-[0.16em] text-saffron mb-3">
              {t('about_badge')}
            </p>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display-serif font-bold text-maroon mb-6 leading-tight">
              {t('about_title')}
            </h2>

            <div className="space-y-4 text-stone-700 leading-relaxed text-base sm:text-lg">
              <p>{t('about_p1')}</p>
              <p>{t('about_p2')}</p>
            </div>

            <div className="grid grid-cols-2 gap-6 sm:gap-10 pt-8 mt-8 border-t border-maroon/10">
              <div>
                <p className="text-3xl sm:text-4xl font-display-serif font-bold text-maroon tabular-nums">
                  {t('about_stat_exp_num')}
                </p>
                <p className="text-xs sm:text-sm uppercase tracking-wider text-stone-600 font-medium mt-1">
                  {t('about_stat_exp')}
                </p>
              </div>
              <div>
                <p className="text-3xl sm:text-4xl font-display-serif font-bold text-maroon tabular-nums">
                  {t('about_stat_events_num')}
                </p>
                <p className="text-xs sm:text-sm uppercase tracking-wider text-stone-600 font-medium mt-1">
                  {t('about_stat_events')}
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
