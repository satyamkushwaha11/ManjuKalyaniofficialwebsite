import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Calendar as CalendarIcon, Clock, MapPin, X } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

type EventCategoryId = 'all' | 'bhagwat' | 'ram' | 'bhajan' | 'special';

interface EventItem {
  id: number;
  categoryId: Exclude<EventCategoryId, 'all'>;
  categoryKey: string;
  titleKey: string;
  dateKey: string;
  timeKey: string;
  locKey: string;
  descKey: string;
}

interface EventCalendarProps {
  onBookEvent?: (eventTitle: string) => void;
}

const EVENTS: EventItem[] = [
  {
    id: 1,
    categoryId: 'bhagwat',
    categoryKey: 'cat_bhagwat',
    titleKey: 'event_1_title',
    dateKey: 'event_1_date',
    timeKey: 'event_1_time',
    locKey: 'event_1_loc',
    descKey: 'event_1_desc',
  },
  {
    id: 2,
    categoryId: 'ram',
    categoryKey: 'cat_ram',
    titleKey: 'event_2_title',
    dateKey: 'event_2_date',
    timeKey: 'event_2_time',
    locKey: 'event_2_loc',
    descKey: 'event_2_desc',
  },
  {
    id: 3,
    categoryId: 'bhajan',
    categoryKey: 'cat_bhajan',
    titleKey: 'event_3_title',
    dateKey: 'event_3_date',
    timeKey: 'event_3_time',
    locKey: 'event_3_loc',
    descKey: 'event_3_desc',
  },
  {
    id: 4,
    categoryId: 'special',
    categoryKey: 'cat_special',
    titleKey: 'event_4_title',
    dateKey: 'event_4_date',
    timeKey: 'event_4_time',
    locKey: 'event_4_loc',
    descKey: 'event_4_desc',
  },
  {
    id: 5,
    categoryId: 'bhagwat',
    categoryKey: 'cat_bhagwat',
    titleKey: 'event_5_title',
    dateKey: 'event_5_date',
    timeKey: 'event_5_time',
    locKey: 'event_5_loc',
    descKey: 'event_5_desc',
  },
];

const CATEGORIES: { id: EventCategoryId; labelKey: string }[] = [
  { id: 'all', labelKey: 'cat_all' },
  { id: 'bhagwat', labelKey: 'cat_bhagwat' },
  { id: 'ram', labelKey: 'cat_ram' },
  { id: 'bhajan', labelKey: 'cat_bhajan' },
  { id: 'special', labelKey: 'cat_special' },
];

const EventCalendar: React.FC<EventCalendarProps> = ({ onBookEvent }) => {
  const { t } = useLanguage();
  const [activeCategory, setActiveCategory] = useState<EventCategoryId>('all');
  const [selectedEvent, setSelectedEvent] = useState<EventItem | null>(null);

  const filteredEvents =
    activeCategory === 'all'
      ? EVENTS
      : EVENTS.filter((event) => event.categoryId === activeCategory);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedEvent(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleBook = (event: EventItem) => {
    const title = t(event.titleKey);
    setSelectedEvent(null);
    if (onBookEvent) {
      onBookEvent(title);
    }
    const contactEl = document.getElementById('contact');
    contactEl?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="events" className="py-16 sm:py-20 lg:py-24 bg-white overflow-x-clip">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-12">
          <p className="text-xs sm:text-sm font-semibold uppercase tracking-[0.16em] text-saffron mb-3">
            {t('event_badge')}
          </p>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display-serif font-bold text-maroon mb-4">
            {t('event_title')}
          </h2>
          <p className="text-stone-600 text-base sm:text-lg leading-relaxed">
            {t('event_desc')}
          </p>
        </div>

        {/* Responsive Segmented Filter Tabs */}
        <div
          className="flex items-center sm:justify-center gap-2 overflow-x-auto pb-2 mb-8 sm:mb-10 -mx-4 px-4 sm:mx-0 sm:px-0 sm:flex-wrap"
          role="tablist"
          aria-label={t('event_title')}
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
                  : 'bg-[#FCF9F4] border-stone-200 text-stone-700 hover:border-saffron hover:text-maroon'
              }`}
            >
              {t(category.labelKey)}
            </button>
          ))}
        </div>

        {/* Events List */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.2 }}
            className="space-y-4 sm:space-y-5"
          >
            {filteredEvents.map((event) => (
              <article
                key={event.id}
                className="bg-[#FCF9F4] border border-maroon/10 rounded-2xl p-5 sm:p-7 hover:shadow-md transition-shadow duration-200 flex flex-col md:flex-row md:items-center gap-5 sm:gap-6"
              >
                <div className="hidden sm:flex w-16 h-16 bg-white rounded-xl items-center justify-center text-maroon shrink-0 border border-saffron/25">
                  <CalendarIcon size={26} aria-hidden="true" />
                </div>

                <div className="flex-grow min-w-0">
                  <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-saffron mb-1.5">
                    <span className="uppercase tracking-wider font-semibold">
                      {t(event.categoryKey)}
                    </span>
                  </div>

                  <h3 className="text-xl sm:text-2xl font-display-serif font-bold text-stone-900 mb-3">
                    {t(event.titleKey)}
                  </h3>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 sm:gap-4 text-sm text-stone-600">
                    <div className="flex items-center gap-2">
                      <CalendarIcon size={16} className="text-saffron shrink-0" aria-hidden="true" />
                      <span className="tabular-nums">{t(event.dateKey)}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Clock size={16} className="text-saffron shrink-0" aria-hidden="true" />
                      <span className="tabular-nums">{t(event.timeKey)}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <MapPin size={16} className="text-saffron shrink-0" aria-hidden="true" />
                      <span>{t(event.locKey)}</span>
                    </div>
                  </div>
                </div>

                <div className="shrink-0 pt-1 md:pt-0">
                  <button
                    type="button"
                    onClick={() => setSelectedEvent(event)}
                    className="w-full md:w-auto min-h-[44px] px-6 py-2.5 bg-maroon text-white rounded-xl font-semibold text-sm hover:bg-stone-900 transition-colors duration-150 whitespace-nowrap cursor-pointer"
                  >
                    {t('event_details_btn')}
                  </button>
                </div>
              </article>
            ))}

            {filteredEvents.length === 0 && (
              <div className="text-center py-12 text-stone-500 text-base">
                {t('event_no_events')}
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Event Details Modal */}
      <AnimatePresence>
        {selectedEvent && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/70 backdrop-blur-xs"
            onClick={() => setSelectedEvent(null)}
            role="dialog"
            aria-modal="true"
            aria-labelledby="event-modal-title"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 10 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white rounded-2xl max-w-lg w-full p-6 sm:p-8 shadow-2xl border border-stone-200 relative"
            >
              <button
                type="button"
                onClick={() => setSelectedEvent(null)}
                aria-label={t('katha_modal_close')}
                className="absolute top-4 right-4 min-h-[44px] min-w-[44px] rounded-full text-stone-500 hover:text-stone-900 hover:bg-stone-100 flex items-center justify-center transition-colors cursor-pointer"
              >
                <X size={20} />
              </button>

              <p className="text-xs font-semibold uppercase tracking-wider text-saffron mb-2 pr-10">
                {t(selectedEvent.categoryKey)}
              </p>

              <h3
                id="event-modal-title"
                className="text-2xl font-display-serif font-bold text-maroon mb-4 pr-8"
              >
                {t(selectedEvent.titleKey)}
              </h3>

              <div className="space-y-2.5 text-sm text-stone-700 bg-[#FCF9F4] p-4 rounded-xl border border-maroon/10 mb-5">
                <div className="flex items-center gap-2.5">
                  <CalendarIcon size={16} className="text-saffron shrink-0" aria-hidden="true" />
                  <span className="tabular-nums">{t(selectedEvent.dateKey)}</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <Clock size={16} className="text-saffron shrink-0" aria-hidden="true" />
                  <span className="tabular-nums">{t(selectedEvent.timeKey)}</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <MapPin size={16} className="text-saffron shrink-0" aria-hidden="true" />
                  <span>{t(selectedEvent.locKey)}</span>
                </div>
              </div>

              <p className="text-stone-600 text-base leading-relaxed mb-6">
                {t(selectedEvent.descKey)}
              </p>

              <div className="flex flex-col sm:flex-row gap-3">
                <button
                  type="button"
                  onClick={() => handleBook(selectedEvent)}
                  className="min-h-[44px] px-6 py-2.5 bg-maroon text-white rounded-xl font-semibold text-sm hover:bg-stone-900 transition-colors cursor-pointer"
                >
                  {t('event_book_btn')}
                </button>
                <button
                  type="button"
                  onClick={() => setSelectedEvent(null)}
                  className="min-h-[44px] px-5 py-2.5 border border-stone-200 text-stone-700 rounded-xl font-medium text-sm hover:bg-stone-50 transition-colors cursor-pointer"
                >
                  {t('katha_modal_close')}
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default EventCalendar;
