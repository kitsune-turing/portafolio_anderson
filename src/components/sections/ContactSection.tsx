'use client';

import { motion, useInView } from 'framer-motion';
import { useRef, useState } from 'react';
import { useTranslations } from 'next-intl';
import { EnvelopeSimpleIcon as EnvelopeSimple, GithubLogoIcon as GithubLogo, LinkedinLogoIcon as LinkedinLogo } from '@phosphor-icons/react';
import VerticalLabel from '@/components/shared/VerticalLabel';

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { type: 'spring' as const, stiffness: 80, damping: 20 },
  },
};

export default function ContactSection() {
  const t = useTranslations('contact');
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle');
  const [form, setForm] = useState({ name: '', email: '', message: '' });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('sending');
    await new Promise((r) => setTimeout(r, 1200));
    setStatus('success');
  };

  return (
    <section id="contact" ref={ref} className="py-24 md:py-0 md:min-h-[100dvh] md:flex md:items-center">
      <div className="max-w-[1400px] mx-auto px-6 md:px-12 w-full">
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-16 items-start"
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
        >
          {/* Left — form */}
          <div>
            <div className="flex items-start gap-5 mb-10">
              <VerticalLabel text="聯絡" className="hidden md:inline" />
              <div>
                <motion.span
                  variants={itemVariants}
                  className="font-outfit text-xs text-ink-secondary tracking-[0.25em] uppercase block mb-3"
                >
                  {t('section_title')}
                </motion.span>
                <motion.h2
                  variants={itemVariants}
                  className="font-playfair text-4xl md:text-5xl text-ink-primary tracking-tight leading-none"
                >
                  聯絡
                </motion.h2>
              </div>
            </div>

            {status === 'success' ? (
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="font-outfit text-sm text-ink-secondary border border-ink-border p-6 leading-relaxed"
              >
                {t('form_success')}
              </motion.p>
            ) : (
              <motion.form
                variants={itemVariants}
                onSubmit={handleSubmit}
                className="flex flex-col gap-6"
                noValidate
              >
                {(['name', 'email'] as const).map((field) => (
                  <div key={field} className="flex flex-col gap-2">
                    <label
                      htmlFor={field}
                      className="font-outfit text-xs text-ink-secondary tracking-widest uppercase"
                    >
                      {t(`form_${field}`)}
                    </label>
                    <input
                      id={field}
                      type={field === 'email' ? 'email' : 'text'}
                      required
                      value={form[field]}
                      onChange={(e) =>
                        setForm((prev) => ({ ...prev, [field]: e.target.value }))
                      }
                      className="font-outfit text-sm text-ink-primary bg-transparent border border-ink-border focus:border-transparent outline-none py-3 min-h-[44px] transition-colors duration-200"
                    />
                  </div>
                ))}

                <div className="flex flex-col gap-2">
                  <label
                    htmlFor="message"
                    className="font-outfit text-xs text-ink-secondary tracking-widest uppercase"
                  >
                    {t('form_message')}
                  </label>
                  <textarea
                    id="message"
                    required
                    rows={5}
                    value={form.message}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, message: e.target.value }))
                    }
                    className="font-outfit text-sm text-ink-primary bg-transparent border-b border-ink-border focus:border-ink-primary outline-none py-3 resize-none transition-colors duration-200"
                  />
                </div>

                {status === 'error' && (
                  <p className="font-outfit text-xs text-ink-secondary" role="alert">
                    {t('form_error')}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={status === 'sending'}
                  className="font-outfit text-sm px-8 py-3 border border-ink-primary text-ink-primary hover:bg-ink-primary hover:text-parchment transition-all duration-300 active:-translate-y-[1px] disabled:opacity-50 self-start"
                >
                  {status === 'sending' ? t('form_sending') : t('form_submit')}
                </button>
              </motion.form>
            )}
          </div>

          {/* Right — contact info */}
          <motion.div
            variants={itemVariants}
            className="flex flex-col gap-8 pt-8 border-t border-ink-border md:border-0 md:pt-28"
          >
            <div>
              <span className="font-outfit text-xs text-ink-secondary tracking-[0.25em] uppercase block mb-1">
                {t('availability')}
              </span>
              <span className="font-playfair text-xl text-ink-primary italic">
                {t('available')}
              </span>
            </div>

            <div className="flex flex-col gap-5">
              <a
                href="mailto:tobongoomez809@gmail.com"
                className="flex items-center gap-3 font-outfit text-sm text-ink-secondary hover:text-ink-primary transition-colors duration-200 group"
              >
                <EnvelopeSimple size={16} weight="light" />
                <span className="group-hover:underline underline-offset-4">
                  tobongoomez809@gmail.com
                </span>
              </a>
              <a
                href="https://github.com/kitsune-turing"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 font-outfit text-sm text-ink-secondary hover:text-ink-primary transition-colors duration-200 group"
              >
                <GithubLogo size={16} weight="light" />
                <span className="group-hover:underline underline-offset-4">
                  kitsune Turing
                </span>
              </a>
              <a
                href="https://linkedin.com/in/anderson-g-t"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 font-outfit text-sm text-ink-secondary hover:text-ink-primary transition-colors duration-200 group"
              >
                <LinkedinLogo size={16} weight="light" />
                <span className="group-hover:underline underline-offset-4">
                  Anderson Gomez Tobon
                </span>
              </a>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
