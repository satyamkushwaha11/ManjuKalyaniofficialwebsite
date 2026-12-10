import React, { useState, useRef, useEffect } from 'react';
import { Menu, X, Globe, ChevronDown } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useLanguage, LANGUAGE_OPTIONS } from '../contexts/LanguageContext';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isLangOpen, setIsLangOpen] = useState(false);
  const { language, setLanguage, t } = useLanguage();
  const langDropdownRef = useRef<HTMLDivElement>(null);

  const desktopLinks = [
    { id: 'darshan', name: t('nav_darshan'), href: '#darshan' },
    { id: 'about', name: t('nav_about'), href: '#about' },
    { id: 'videos', name: t('nav_videos'), href: '#videos' },
    { id: 'events', name: t('nav_events'), href: '#events' },
    { id: 'contact', name: t('nav_contact'), href: '#contact' },
  ];

  const mobileLinks = [
    { id: 'home', name: t('nav_home'), href: '#home' },
    { id: 'darshan', name: t('nav_darshan'), href: '#darshan' },
    { id: 'about', name: t('nav_about'), href: '#about' },
    { id: 'katha', name: t('nav_katha'), href: '#katha' },
    { id: 'videos', name: t('nav_videos'), href: '#videos' },
    { id: 'events', name: t('nav_events'), href: '#events' },
    { id: 'gallery', name: t('nav_gallery'), href: '#gallery' },
    { id: 'contact', name: t('nav_contact'), href: '#contact' },
  ];

  const currentLang = LANGUAGE_OPTIONS.find((l) => l.code === language) || LANGUAGE_OPTIONS[0];

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (langDropdownRef.current && !langDropdownRef.current.contains(e.target as Node)) {
        setIsLangOpen(false);
      }
    };
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsLangOpen(false);
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleEscape);
    };
  }, []);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-[#FCF9F4]/92 backdrop-blur-md border-b border-maroon/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16 md:h-20 gap-4">
          {/* Zone 1: Brand Wordmark */}
          <a
            href="#home"
            className="flex items-center gap-2.5 shrink-0 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-maroon rounded-lg py-1"
          >
            <span
              className="w-9 h-9 md:w-10 md:h-10 bg-maroon text-cream rounded-full flex items-center justify-center font-display-serif text-lg md:text-xl shrink-0"
              aria-hidden="true"
            >
              ॐ
            </span>
            <span className="text-lg sm:text-xl md:text-2xl font-display-serif font-bold text-maroon tracking-tight">
              {t('brand_name')}
            </span>
          </a>

          {/* Zone 2: Desktop Single-Line Navigation (5 concise links) */}
          <nav className="hidden lg:flex items-center gap-7" aria-label="Primary Navigation">
            {desktopLinks.map((link) => (
              <a
                key={link.id}
                href={link.href}
                className="relative py-2 text-stone-700 hover:text-maroon transition-colors duration-200 font-medium text-sm xl:text-base whitespace-nowrap shrink-0 after:content-[''] after:absolute after:left-0 after:bottom-1 after:w-0 after:h-[1.5px] after:bg-maroon hover:after:w-full after:transition-all after:duration-200"
              >
                {link.name}
              </a>
            ))}
          </nav>

          {/* Zone 3: Language Switcher & Mobile Menu Toggle */}
          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            <div className="relative" ref={langDropdownRef}>
              <button
                type="button"
                onClick={() => setIsLangOpen((prev) => !prev)}
                aria-expanded={isLangOpen}
                aria-haspopup="listbox"
                aria-label={t('nav_select_lang')}
                className="min-h-[44px] px-3 py-2 rounded-lg border border-maroon/15 bg-white/85 hover:bg-white text-stone-800 hover:text-maroon flex items-center gap-1.5 text-sm font-medium transition-colors duration-150 whitespace-nowrap cursor-pointer"
              >
                <Globe size={16} className="text-saffron shrink-0" aria-hidden="true" />
                <span>{currentLang.name}</span>
                <ChevronDown
                  size={14}
                  className={`text-stone-500 transition-transform duration-150 ${
                    isLangOpen ? 'rotate-180' : ''
                  }`}
                  aria-hidden="true"
                />
              </button>

              <AnimatePresence>
                {isLangOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 6 }}
                    transition={{ duration: 0.15 }}
                    role="listbox"
                    aria-label={t('nav_select_lang')}
                    className="absolute right-0 mt-2 w-52 bg-white border border-stone-200 rounded-xl shadow-lg py-1.5 z-50 max-h-[70vh] overflow-y-auto"
                  >
                    {LANGUAGE_OPTIONS.map((lang) => (
                      <button
                        key={lang.code}
                        type="button"
                        role="option"
                        aria-selected={language === lang.code}
                        onClick={() => {
                          setLanguage(lang.code);
                          setIsLangOpen(false);
                        }}
                        className={`w-full px-4 py-2.5 text-left text-sm flex items-center justify-between transition-colors cursor-pointer min-h-[44px] ${
                          language === lang.code
                            ? 'bg-cream text-maroon font-semibold'
                            : 'text-stone-700 hover:bg-stone-50'
                        }`}
                      >
                        <span>{lang.name}</span>
                        <span className="text-xs uppercase text-stone-400 font-sans">
                          {lang.code}
                        </span>
                      </button>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <button
              type="button"
              onClick={() => setIsOpen((prev) => !prev)}
              aria-expanded={isOpen}
              aria-label={isOpen ? t('nav_close_menu') : t('nav_open_menu')}
              className="lg:hidden min-h-[44px] min-w-[44px] flex items-center justify-center rounded-lg text-stone-700 hover:text-maroon hover:bg-stone-100/80 transition-colors cursor-pointer"
            >
              {isOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18 }}
            className="lg:hidden bg-[#FCF9F4] border-b border-maroon/10 shadow-lg max-h-[calc(100vh-4rem)] overflow-y-auto"
          >
            <nav className="px-4 py-4 space-y-1" aria-label="Mobile Navigation">
              {mobileLinks.map((link) => (
                <a
                  key={link.id}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className="flex items-center min-h-[44px] px-3 py-2.5 text-base font-medium text-stone-800 hover:text-maroon hover:bg-cream rounded-lg transition-colors"
                >
                  {link.name}
                </a>
              ))}

              <div className="pt-4 mt-3 border-t border-stone-200/80">
                <p className="px-3 text-xs font-semibold text-stone-500 uppercase tracking-wider mb-2.5">
                  {t('nav_select_lang')}
                </p>
                <div className="grid grid-cols-2 gap-2 px-1">
                  {LANGUAGE_OPTIONS.map((lang) => (
                    <button
                      key={lang.code}
                      type="button"
                      onClick={() => {
                        setLanguage(lang.code);
                        setIsOpen(false);
                      }}
                      className={`min-h-[44px] px-3 py-2 text-left rounded-lg text-sm transition-colors cursor-pointer ${
                        language === lang.code
                          ? 'bg-maroon text-white font-semibold'
                          : 'bg-white border border-stone-200/80 text-stone-700 hover:border-saffron'
                      }`}
                    >
                      {lang.name}
                    </button>
                  ))}
                </div>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Navbar;
