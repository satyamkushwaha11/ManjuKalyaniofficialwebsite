import React, { useState, useEffect } from 'react';
import { Youtube, Phone, MapPin, Send, CheckCircle2, AlertCircle, MessageCircle } from 'lucide-react';
import { motion } from 'motion/react';
import { useLanguage } from '../contexts/LanguageContext';

interface ContactProps {
  prefilledSubject?: string;
}

const Contact: React.FC<ContactProps> = ({ prefilledSubject = '' }) => {
  const { t } = useLanguage();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState(prefilledSubject);
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState<'idle' | 'success' | 'error'>('idle');

  useEffect(() => {
    if (prefilledSubject) {
      setSubject(prefilledSubject);
      setStatus('idle');
    }
  }, [prefilledSubject]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const isEmailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
    if (!name.trim() || !isEmailValid || !message.trim()) {
      setStatus('error');
      return;
    }
    setStatus('success');
    setName('');
    setEmail('');
    setSubject('');
    setMessage('');
  };

  const contactItems = [
    {
      icon: <Phone size={20} aria-hidden="true" />,
      label: t('contact_phone'),
      value: '+91 87369 51527',
      href: 'tel:+918736951527',
    },
    {
      icon: <Youtube size={20} aria-hidden="true" />,
      label: t('contact_email'),
      value: '@ManjuKalyaniOfficial',
      href: 'https://youtube.com/@manjukalyaniofficial?si=rISm1Nekn5hsCrsx',
      external: true,
    },
    {
      icon: <MessageCircle size={20} aria-hidden="true" />,
      label: t('contact_whatsapp'),
      value: 'WhatsApp Official',
      href: 'https://wa.me/qr/UXBZMN3KOEIRM1',
      external: true,
    },
    {
      icon: <MapPin size={20} aria-hidden="true" />,
      label: t('contact_address'),
      value: t('contact_address_val'),
    },
  ];

  return (
    <section
      id="contact"
      className="py-16 sm:py-20 lg:py-24 bg-stone-900 text-white overflow-x-clip"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Contact Details */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5"
          >
            <p className="text-xs sm:text-sm font-semibold uppercase tracking-[0.16em] text-amber-400 mb-3">
              {t('contact_badge')}
            </p>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display-serif font-bold text-white mb-5">
              {t('contact_title')}
            </h2>
            <p className="text-stone-300 mb-8 sm:mb-10 text-base sm:text-lg leading-relaxed">
              {t('contact_desc')}
            </p>

            <div className="space-y-5">
              {contactItems.map((item, i) => (
                <div key={i} className="flex items-start gap-4">
                  <div className="w-11 h-11 rounded-xl bg-amber-500/15 border border-amber-400/20 flex items-center justify-center text-amber-400 shrink-0">
                    {item.icon}
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs uppercase tracking-wider text-stone-400 font-semibold mb-0.5">
                      {item.label}
                    </p>
                    {item.href ? (
                      <a
                        href={item.href}
                        target={item.external ? '_blank' : undefined}
                        rel={item.external ? 'noopener noreferrer' : undefined}
                        className="text-base sm:text-lg text-white hover:text-amber-300 transition-colors break-all"
                      >
                        {item.value}
                      </a>
                    ) : (
                      <p className="text-base sm:text-lg text-white">{item.value}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Inquiry Form */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.5, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 bg-white/5 p-6 sm:p-8 lg:p-10 rounded-2xl border border-white/10"
          >
            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              <div className="grid sm:grid-cols-2 gap-5">
                <div className="space-y-1.5">
                  <label
                    htmlFor="contact-name"
                    className="block text-xs uppercase tracking-wider text-stone-300 font-semibold"
                  >
                    {t('contact_form_name')}
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={name}
                    onChange={(e) => {
                      setName(e.target.value);
                      if (status !== 'idle') setStatus('idle');
                    }}
                    className="w-full min-h-[46px] bg-white/8 border border-white/15 rounded-xl px-4 py-2.5 text-base text-white placeholder:text-stone-400 focus:outline-none focus:border-amber-400 transition-colors"
                    placeholder={t('contact_form_name_ph')}
                  />
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="contact-email"
                    className="block text-xs uppercase tracking-wider text-stone-300 font-semibold"
                  >
                    {t('contact_form_email')}
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (status !== 'idle') setStatus('idle');
                    }}
                    className="w-full min-h-[46px] bg-white/8 border border-white/15 rounded-xl px-4 py-2.5 text-base text-white placeholder:text-stone-400 focus:outline-none focus:border-amber-400 transition-colors"
                    placeholder={t('contact_form_email_ph')}
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="contact-subject"
                  className="block text-xs uppercase tracking-wider text-stone-300 font-semibold"
                >
                  {t('contact_form_subject')}
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  className="w-full min-h-[46px] bg-white/8 border border-white/15 rounded-xl px-4 py-2.5 text-base text-white placeholder:text-stone-400 focus:outline-none focus:border-amber-400 transition-colors"
                  placeholder={t('contact_form_subject_ph')}
                />
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="contact-message"
                  className="block text-xs uppercase tracking-wider text-stone-300 font-semibold"
                >
                  {t('contact_form_message')}
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  value={message}
                  onChange={(e) => {
                    setMessage(e.target.value);
                    if (status !== 'idle') setStatus('idle');
                  }}
                  className="w-full bg-white/8 border border-white/15 rounded-xl px-4 py-3 text-base text-white placeholder:text-stone-400 focus:outline-none focus:border-amber-400 transition-colors resize-y"
                  placeholder={t('contact_form_message_ph')}
                />
              </div>

              {status === 'success' && (
                <div
                  role="status"
                  className="flex items-start gap-2.5 p-3.5 rounded-xl bg-emerald-950/70 border border-emerald-500/40 text-emerald-200 text-sm"
                >
                  <CheckCircle2 size={18} className="shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{t('contact_form_success')}</span>
                </div>
              )}

              {status === 'error' && (
                <div
                  role="alert"
                  className="flex items-start gap-2.5 p-3.5 rounded-xl bg-red-950/70 border border-red-500/40 text-red-200 text-sm"
                >
                  <AlertCircle size={18} className="shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{t('contact_form_error')}</span>
                </div>
              )}

              <button
                type="submit"
                className="w-full min-h-[48px] py-3.5 px-6 bg-amber-500 text-stone-950 rounded-xl font-bold text-base hover:bg-amber-400 transition-colors duration-150 flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>{t('contact_form_btn')}</span>
                <Send size={18} aria-hidden="true" />
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
