import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Youtube, ExternalLink, X, MapPin, Calendar } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import SmartImage from './SmartImage';
import vyasaPeethImg from '../assets/images/katha_vyasa_peeth_1796830522228.jpg';

interface KathaItem {
  id: number;
  titleKey: string;
  locKey: string;
  dateKey: string;
  descKey: string;
  image: string;
  youtubeUrl: string;
}

const KATHAS: KathaItem[] = [
  {
    id: 1,
    titleKey: 'katha_1_title',
    locKey: 'katha_1_loc',
    dateKey: 'katha_1_date',
    descKey: 'katha_1_desc',
    image:
      'https://i.ytimg.com/vi/xKHMnYaEacU/hq720.jpg?sqp=-oaymwE7CK4FEIIDSFryq4qpAy0IARUAAAAAGAElAADIQj0AgKJD8AEB-AH-CYAC0AWKAgwIABABGE4gWihlMA8%3D&rs=AOn4CLA7YCo2iDxzBTMScMmIBJRcwSIWdg',
    youtubeUrl: 'https://www.youtube.com/watch?v=xKHMnYaEacU',
  },
  {
    id: 2,
    titleKey: 'katha_2_title',
    locKey: 'katha_2_loc',
    dateKey: 'katha_2_date',
    descKey: 'katha_2_desc',
    image: 'https://i.ytimg.com/vi/ccZPspJxROA/sddefault.jpg?v=6981adf5',
    youtubeUrl: 'https://www.youtube.com/watch?v=ccZPspJxROA',
  },
  {
    id: 3,
    titleKey: 'katha_3_title',
    locKey: 'katha_3_loc',
    dateKey: 'katha_3_date',
    descKey: 'katha_3_desc',
    image: vyasaPeethImg,
    youtubeUrl: 'https://www.youtube.com/watch?v=J8_G05JKhOg',
  },
];

const KathaSection = () => {
  const { t } = useLanguage();
  const [selectedKatha, setSelectedKatha] = useState<KathaItem | null>(null);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedKatha(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <section id="katha" className="py-16 sm:py-20 lg:py-24 bg-[#FCF9F4] overflow-x-clip">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-14">
          <p className="text-xs sm:text-sm font-semibold uppercase tracking-[0.16em] text-saffron mb-3">
            {t('katha_badge')}
          </p>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display-serif font-bold text-maroon mb-4">
            {t('katha_title')}
          </h2>
          <p className="text-stone-600 text-base sm:text-lg leading-relaxed">
            {t('katha_desc')}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {KATHAS.map((katha, index) => (
            <motion.article
              key={katha.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, delay: index * 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="group bg-white rounded-2xl overflow-hidden border border-maroon/10 shadow-sm hover:shadow-md transition-all duration-200 flex flex-col"
            >
              <button
                type="button"
                onClick={() => setSelectedKatha(katha)}
                className="relative aspect-video overflow-hidden w-full text-left cursor-pointer"
                aria-label={t(katha.titleKey)}
              >
                <SmartImage
                  src={katha.image}
                  alt={t(katha.titleKey)}
                  fallbackTitle={t(katha.titleKey)}
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-black/25 group-hover:bg-black/40 transition-colors flex items-center justify-center">
                  <span className="w-12 h-12 bg-maroon/90 text-white rounded-full flex items-center justify-center shadow-md transition-transform duration-200 group-hover:scale-105">
                    <Youtube size={22} aria-hidden="true" />
                  </span>
                </div>
              </button>

              <div className="p-6 flex flex-col flex-grow">
                <div className="flex items-center gap-2 text-xs text-stone-500 mb-2">
                  <span>{t(katha.dateKey)}</span>
                  <span aria-hidden="true">·</span>
                  <span className="truncate">{t(katha.locKey)}</span>
                </div>

                <h3 className="text-xl sm:text-2xl font-display-serif font-bold text-stone-900 mb-2.5">
                  {t(katha.titleKey)}
                </h3>

                <p className="text-sm sm:text-base text-stone-600 leading-relaxed mb-5 flex-grow">
                  {t(katha.descKey)}
                </p>

                <div className="pt-4 border-t border-stone-100">
                  <button
                    type="button"
                    onClick={() => setSelectedKatha(katha)}
                    className="min-h-[44px] inline-flex items-center gap-2 text-sm sm:text-base font-semibold text-maroon hover:text-saffron transition-colors cursor-pointer"
                  >
                    <span>{t('katha_watch_btn')}</span>
                    <ExternalLink size={16} aria-hidden="true" />
                  </button>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      {/* Katha Detail Modal */}
      <AnimatePresence>
        {selectedKatha && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/75 backdrop-blur-xs"
            onClick={() => setSelectedKatha(null)}
            role="dialog"
            aria-modal="true"
            aria-labelledby="katha-modal-title"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 10 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white rounded-2xl max-w-xl w-full overflow-hidden shadow-2xl border border-stone-200 max-h-[90vh] flex flex-col"
            >
              <div className="relative aspect-video bg-stone-900 shrink-0">
                <SmartImage
                  src={selectedKatha.image}
                  alt={t(selectedKatha.titleKey)}
                  fallbackTitle={t(selectedKatha.titleKey)}
                  className="w-full h-full object-cover"
                />
                <button
                  type="button"
                  onClick={() => setSelectedKatha(null)}
                  aria-label={t('katha_modal_close')}
                  className="absolute top-3 right-3 min-h-[44px] min-w-[44px] rounded-full bg-black/70 text-white hover:bg-black flex items-center justify-center transition-colors cursor-pointer"
                >
                  <X size={20} />
                </button>
              </div>

              <div className="p-6 overflow-y-auto space-y-4">
                <h3
                  id="katha-modal-title"
                  className="text-2xl font-display-serif font-bold text-maroon"
                >
                  {t(selectedKatha.titleKey)}
                </h3>

                <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-stone-600">
                  <span className="inline-flex items-center gap-1.5">
                    <Calendar size={15} className="text-saffron" aria-hidden="true" />
                    {t(selectedKatha.dateKey)}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin size={15} className="text-saffron" aria-hidden="true" />
                    {t(selectedKatha.locKey)}
                  </span>
                </div>

                <p className="text-stone-700 leading-relaxed text-base">
                  {t(selectedKatha.descKey)}
                </p>

                <div className="pt-3 flex flex-col sm:flex-row gap-3">
                  <a
                    href={selectedKatha.youtubeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="min-h-[44px] px-5 py-2.5 bg-maroon text-white rounded-xl font-semibold text-sm inline-flex items-center justify-center gap-2 hover:bg-stone-900 transition-colors"
                  >
                    <Youtube size={18} aria-hidden="true" />
                    <span>{t('katha_modal_youtube')}</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => setSelectedKatha(null)}
                    className="min-h-[44px] px-5 py-2.5 border border-stone-200 text-stone-700 rounded-xl font-medium text-sm hover:bg-stone-50 transition-colors cursor-pointer"
                  >
                    {t('katha_modal_close')}
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default KathaSection;
