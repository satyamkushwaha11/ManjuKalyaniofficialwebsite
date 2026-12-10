import React from 'react';
import { Youtube, Instagram, Facebook, Heart, MessageCircle } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

const Footer = () => {
  const { t } = useLanguage();

  const quickLinks = [
    { href: '#home', label: t('nav_home') },
    { href: '#darshan', label: t('nav_darshan') },
    { href: '#about', label: t('nav_about') },
    { href: '#videos', label: t('nav_videos') },
    { href: '#events', label: t('nav_events') },
    { href: '#gallery', label: t('nav_gallery') },
    { href: '#contact', label: t('nav_contact') },
  ];

  return (
    <footer className="bg-stone-950 text-white py-12 sm:py-14 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-8">
          <div className="flex items-start sm:items-center gap-3.5">
            <div
              className="w-10 h-10 bg-maroon text-cream rounded-full flex items-center justify-center font-display-serif text-xl shrink-0"
              aria-hidden="true"
            >
              ॐ
            </div>
            <div>
              <span className="text-xl sm:text-2xl font-display-serif font-bold text-amber-400 tracking-tight block">
                {t('brand_name')}
              </span>
              <p className="text-stone-400 text-sm mt-1 max-w-md">{t('footer_desc')}</p>
            </div>
          </div>

          <nav
            aria-label={t('footer_quick_links')}
            className="flex flex-wrap gap-x-5 gap-y-2 text-sm text-stone-300"
          >
            {quickLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="py-1 hover:text-amber-400 transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2.5">
            <a
              href="https://youtube.com/@manjukalyaniofficial?si=rISm1Nekn5hsCrsx"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="YouTube"
              className="min-h-[44px] min-w-[44px] rounded-lg bg-white/5 hover:bg-white/10 text-stone-300 hover:text-amber-400 flex items-center justify-center transition-colors"
            >
              <Youtube size={20} />
            </a>
            <a
              href="https://www.instagram.com/manju_kalyani_official"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="min-h-[44px] min-w-[44px] rounded-lg bg-white/5 hover:bg-white/10 text-stone-300 hover:text-amber-400 flex items-center justify-center transition-colors"
            >
              <Instagram size={20} />
            </a>
            <a
              href="https://www.facebook.com/share/19kqtednv4/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook"
              className="min-h-[44px] min-w-[44px] rounded-lg bg-white/5 hover:bg-white/10 text-stone-300 hover:text-amber-400 flex items-center justify-center transition-colors"
            >
              <Facebook size={20} />
            </a>
            <a
              href="https://wa.me/qr/UXBZMN3KOEIRM1"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp"
              className="min-h-[44px] min-w-[44px] rounded-lg bg-white/5 hover:bg-white/10 text-stone-300 hover:text-amber-400 flex items-center justify-center transition-colors"
            >
              <MessageCircle size={20} />
            </a>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-white/10 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 text-stone-400 text-xs sm:text-sm">
          <p>{t('footer_copy')}</p>
          <p className="flex items-center gap-1.5">
            <span>{t('footer_devoted')}</span>
            <Heart size={14} className="text-amber-500 fill-amber-500" aria-hidden="true" />
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
