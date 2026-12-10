import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Youtube, Play, ChevronLeft, ChevronRight, X, ExternalLink } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import SmartImage from './SmartImage';

type VideoCategoryId = 'all' | 'bhajan' | 'leela' | 'katha';

interface YouTubeVideoItem {
  id: string;
  titleKey: string;
  date: string;
  categoryId: Exclude<VideoCategoryId, 'all'>;
  categoryKey: string;
}

const YOUTUBE_CHANNEL_URL = 'https://youtube.com/@manjukalyaniofficial?si=rISm1Nekn5hsCrsx';

const CHANNEL_VIDEOS: YouTubeVideoItem[] = [
  {
    id: 'q8C_45RheUI',
    titleKey: 'vid_1_title',
    date: '09 Dec 2026',
    categoryId: 'bhajan',
    categoryKey: 'videos_cat_bhajan',
  },
  {
    id: 'poX1vrgw-dY',
    titleKey: 'vid_2_title',
    date: '08 Dec 2026',
    categoryId: 'leela',
    categoryKey: 'videos_cat_leela',
  },
  {
    id: 'F7eMSkRT4gQ',
    titleKey: 'vid_3_title',
    date: '07 Dec 2026',
    categoryId: 'katha',
    categoryKey: 'videos_cat_katha',
  },
  {
    id: 'eh-AM3rI594',
    titleKey: 'vid_4_title',
    date: '06 Dec 2026',
    categoryId: 'leela',
    categoryKey: 'videos_cat_leela',
  },
  {
    id: 'Krm5_SILI0Y',
    titleKey: 'vid_5_title',
    date: '05 Dec 2026',
    categoryId: 'bhajan',
    categoryKey: 'videos_cat_bhajan',
  },
  {
    id: '2bVdRpwzxE8',
    titleKey: 'vid_6_title',
    date: '04 Dec 2026',
    categoryId: 'leela',
    categoryKey: 'videos_cat_leela',
  },
  {
    id: '9J3W8QtDHtk',
    titleKey: 'vid_7_title',
    date: '29 Nov 2026',
    categoryId: 'katha',
    categoryKey: 'videos_cat_katha',
  },
  {
    id: 'nct9ScvPUsk',
    titleKey: 'vid_8_title',
    date: '29 Nov 2026',
    categoryId: 'leela',
    categoryKey: 'videos_cat_leela',
  },
  {
    id: 'J8_G05JKhOg',
    titleKey: 'vid_9_title',
    date: '2026',
    categoryId: 'katha',
    categoryKey: 'videos_cat_katha',
  },
];

const CATEGORIES: { id: VideoCategoryId; labelKey: string }[] = [
  { id: 'all', labelKey: 'videos_cat_all' },
  { id: 'bhajan', labelKey: 'videos_cat_bhajan' },
  { id: 'leela', labelKey: 'videos_cat_leela' },
  { id: 'katha', labelKey: 'videos_cat_katha' },
];

const VideoCarousel = () => {
  const { t } = useLanguage();
  const [activeCategory, setActiveCategory] = useState<VideoCategoryId>('all');
  const [page, setPage] = useState(0);
  const [playingVideo, setPlayingVideo] = useState<YouTubeVideoItem | null>(null);

  const filteredVideos =
    activeCategory === 'all'
      ? CHANNEL_VIDEOS
      : CHANNEL_VIDEOS.filter((v) => v.categoryId === activeCategory);

  const itemsPerPage = 3;
  const totalPages = Math.max(1, Math.ceil(filteredVideos.length / itemsPerPage));
  const safePage = Math.min(page, totalPages - 1);
  const visibleVideos = filteredVideos.slice(
    safePage * itemsPerPage,
    safePage * itemsPerPage + itemsPerPage
  );

  useEffect(() => {
    setPage(0);
  }, [activeCategory]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setPlayingVideo(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <section id="videos" className="py-16 sm:py-20 lg:py-24 bg-white overflow-x-clip">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header + Channel CTA */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 sm:mb-12">
          <div className="max-w-2xl">
            <p className="text-xs sm:text-sm font-semibold uppercase tracking-[0.16em] text-saffron mb-3">
              {t('videos_badge')}
            </p>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display-serif font-bold text-maroon mb-3">
              {t('videos_title')}
            </h2>
            <p className="text-stone-600 text-base sm:text-lg leading-relaxed">
              {t('videos_desc')}
            </p>
          </div>

          <a
            href={YOUTUBE_CHANNEL_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="min-h-[48px] px-6 py-3 bg-maroon text-white rounded-xl font-semibold text-sm sm:text-base hover:bg-stone-900 transition-colors inline-flex items-center justify-center gap-2.5 shrink-0 whitespace-nowrap"
          >
            <Youtube size={20} aria-hidden="true" />
            <span>{t('videos_subscribe')}</span>
            <ExternalLink size={15} aria-hidden="true" />
          </a>
        </div>

        {/* Category Filter Tabs + Carousel Controls */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
          <div
            className="flex items-center gap-2 overflow-x-auto pb-1 -mx-4 px-4 sm:mx-0 sm:px-0 sm:flex-wrap"
            role="tablist"
            aria-label={t('videos_title')}
          >
            {CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={activeCategory === cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`min-h-[44px] px-4 py-2 rounded-lg text-sm font-semibold whitespace-nowrap shrink-0 transition-colors border cursor-pointer ${
                  activeCategory === cat.id
                    ? 'bg-maroon border-maroon text-white'
                    : 'bg-[#FCF9F4] border-stone-200 text-stone-700 hover:border-saffron hover:text-maroon'
                }`}
              >
                {t(cat.labelKey)}
              </button>
            ))}
          </div>

          {totalPages > 1 && (
            <div className="hidden md:flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => setPage((p) => (p - 1 + totalPages) % totalPages)}
                aria-label={t('videos_prev')}
                className="min-h-[44px] min-w-[44px] rounded-xl border border-stone-200 bg-[#FCF9F4] hover:border-maroon text-stone-700 hover:text-maroon flex items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronLeft size={20} />
              </button>
              <span className="text-sm font-medium text-stone-500 tabular-nums px-2">
                {safePage + 1} / {totalPages}
              </span>
              <button
                type="button"
                onClick={() => setPage((p) => (p + 1) % totalPages)}
                aria-label={t('videos_next')}
                className="min-h-[44px] min-w-[44px] rounded-xl border border-stone-200 bg-[#FCF9F4] hover:border-maroon text-stone-700 hover:text-maroon flex items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronRight size={20} />
              </button>
            </div>
          )}
        </div>

        {/* Mobile: Smooth Horizontal Snap Carousel | Desktop: Paginated 3-Card Carousel */}
        <div className="md:hidden flex gap-4 overflow-x-auto snap-x snap-mandatory pb-4 -mx-4 px-4">
          {filteredVideos.map((video) => (
            <article
              key={video.id}
              className="snap-start shrink-0 w-[82vw] max-w-[320px] bg-[#FCF9F4] rounded-2xl overflow-hidden border border-maroon/10 shadow-xs flex flex-col"
            >
              <button
                type="button"
                onClick={() => setPlayingVideo(video)}
                className="relative aspect-video w-full overflow-hidden bg-stone-900 text-left cursor-pointer"
                aria-label={`${t('videos_play')}: ${t(video.titleKey)}`}
              >
                <SmartImage
                  src={`https://i.ytimg.com/vi/${video.id}/hqdefault.jpg`}
                  alt={t(video.titleKey)}
                  fallbackTitle={t(video.titleKey)}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-black/25 flex items-center justify-center">
                  <span className="w-12 h-12 rounded-full bg-maroon/95 text-white flex items-center justify-center shadow-lg">
                    <Play size={20} fill="currentColor" aria-hidden="true" />
                  </span>
                </div>
              </button>
              <div className="p-4 flex flex-col flex-grow">
                <div className="flex items-center gap-2 text-xs text-stone-500 mb-1.5">
                  <span className="text-saffron font-semibold">{t(video.categoryKey)}</span>
                  <span aria-hidden="true">·</span>
                  <span className="tabular-nums">{video.date}</span>
                </div>
                <h3 className="text-base font-display-serif font-bold text-stone-900 line-clamp-2 mb-3 flex-grow">
                  {t(video.titleKey)}
                </h3>
                <button
                  type="button"
                  onClick={() => setPlayingVideo(video)}
                  className="min-h-[44px] text-sm font-semibold text-maroon inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <Play size={15} fill="currentColor" aria-hidden="true" />
                  <span>{t('videos_play')}</span>
                </button>
              </div>
            </article>
          ))}
        </div>

        {/* Desktop Carousel Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={`${activeCategory}-${safePage}`}
            initial={{ opacity: 0, x: 16 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -16 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="hidden md:grid md:grid-cols-3 gap-6"
          >
            {visibleVideos.map((video) => (
              <article
                key={video.id}
                className="group bg-[#FCF9F4] rounded-2xl overflow-hidden border border-maroon/10 shadow-xs hover:shadow-md transition-all duration-200 flex flex-col"
              >
                <button
                  type="button"
                  onClick={() => setPlayingVideo(video)}
                  className="relative aspect-video w-full overflow-hidden bg-stone-900 text-left cursor-pointer"
                  aria-label={`${t('videos_play')}: ${t(video.titleKey)}`}
                >
                  <SmartImage
                    src={`https://i.ytimg.com/vi/${video.id}/hqdefault.jpg`}
                    alt={t(video.titleKey)}
                    fallbackTitle={t(video.titleKey)}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-black/25 group-hover:bg-black/40 transition-colors flex items-center justify-center">
                    <span className="w-13 h-13 rounded-full bg-maroon/95 text-white flex items-center justify-center shadow-lg transition-transform duration-200 group-hover:scale-110">
                      <Play size={22} fill="currentColor" aria-hidden="true" />
                    </span>
                  </div>
                </button>

                <div className="p-5 flex flex-col flex-grow">
                  <div className="flex items-center gap-2 text-xs text-stone-500 mb-2">
                    <span className="text-saffron font-semibold">{t(video.categoryKey)}</span>
                    <span aria-hidden="true">·</span>
                    <span className="tabular-nums">{video.date}</span>
                  </div>
                  <h3 className="text-lg font-display-serif font-bold text-stone-900 line-clamp-2 mb-4 flex-grow">
                    {t(video.titleKey)}
                  </h3>
                  <div className="pt-3 border-t border-stone-200/70 flex items-center justify-between">
                    <button
                      type="button"
                      onClick={() => setPlayingVideo(video)}
                      className="min-h-[44px] text-sm font-semibold text-maroon hover:text-saffron transition-colors inline-flex items-center gap-1.5 cursor-pointer"
                    >
                      <Play size={15} fill="currentColor" aria-hidden="true" />
                      <span>{t('videos_play')}</span>
                    </button>
                    <a
                      href={`https://www.youtube.com/watch?v=${video.id}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="min-h-[44px] px-2 text-xs font-medium text-stone-500 hover:text-maroon inline-flex items-center gap-1"
                    >
                      <span>YouTube</span>
                      <ExternalLink size={13} aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </motion.div>
        </AnimatePresence>

        {/* Desktop Carousel Dot Pagination */}
        {totalPages > 1 && (
          <div className="hidden md:flex items-center justify-center gap-2 mt-8">
            {Array.from({ length: totalPages }).map((_, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => setPage(idx)}
                aria-label={`${idx + 1}`}
                className={`h-2.5 rounded-full transition-all duration-200 cursor-pointer ${
                  idx === safePage ? 'w-7 bg-maroon' : 'w-2.5 bg-stone-300 hover:bg-saffron'
                }`}
              />
            ))}
          </div>
        )}
      </div>

      {/* Embedded YouTube Player Modal */}
      <AnimatePresence>
        {playingVideo && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/85 backdrop-blur-xs"
            onClick={() => setPlayingVideo(null)}
            role="dialog"
            aria-modal="true"
            aria-label={t(playingVideo.titleKey)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 10 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-stone-950 rounded-2xl max-w-4xl w-full overflow-hidden shadow-2xl border border-white/15"
            >
              <div className="flex items-center justify-between gap-3 px-4 sm:px-6 py-3.5 border-b border-white/10">
                <h3 className="text-white font-display-serif font-semibold text-base sm:text-lg truncate">
                  {t(playingVideo.titleKey)}
                </h3>
                <button
                  type="button"
                  onClick={() => setPlayingVideo(null)}
                  aria-label={t('katha_modal_close')}
                  className="min-h-[44px] min-w-[44px] rounded-full text-stone-300 hover:text-white hover:bg-white/10 flex items-center justify-center transition-colors shrink-0 cursor-pointer"
                >
                  <X size={20} />
                </button>
              </div>

              <div className="aspect-video w-full bg-black">
                <iframe
                  src={`https://www.youtube.com/embed/${playingVideo.id}?autoplay=1&rel=0`}
                  title={t(playingVideo.titleKey)}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  className="w-full h-full border-0"
                />
              </div>

              <div className="px-4 sm:px-6 py-3.5 flex flex-wrap items-center justify-between gap-3 bg-stone-900">
                <span className="text-xs text-stone-400 tabular-nums">{playingVideo.date}</span>
                <a
                  href={`https://www.youtube.com/watch?v=${playingVideo.id}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[44px] px-4 py-2 rounded-lg bg-amber-500 text-stone-950 font-semibold text-sm inline-flex items-center gap-2 hover:bg-amber-400 transition-colors"
                >
                  <Youtube size={16} aria-hidden="true" />
                  <span>{t('videos_open_yt')}</span>
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default VideoCarousel;
