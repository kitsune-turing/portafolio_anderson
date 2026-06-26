'use client';

import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { useTranslations } from 'next-intl';
import { DownloadSimple, FilePdf } from '@phosphor-icons/react';
import VerticalLabel from '@/components/shared/VerticalLabel';

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { type: 'spring' as const, stiffness: 80, damping: 20 },
  },
};

export default function CVSection() {
  const t = useTranslations('cv');
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section id="cv" ref={ref} className="">
      <div className="max-w-[1400px] mx-auto px-6 md:px-12 w-full">
        <motion.div
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.1 } } }}
        >
          <div className="flex items-start gap-5 mb-14">
            <VerticalLabel text="履歷" />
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
                履歷
              </motion.h2>
            </div>
          </div>

          <motion.div
            variants={itemVariants}
            className="flex flex-col md:flex-row items-start md:items-center gap-10 border border-ink-border p-8 md:p-12"
          >
            {/* Icon + metadata */}
            <div className="flex items-center gap-5 flex-1">
              <FilePdf size={48} weight="thin" className="text-ink-secondary shrink-0" />
              <div className="flex flex-col gap-1">
                <span className="font-playfair text-xl text-ink-primary">
                  Anderson Gomez Tobon
                </span>
                <span className="font-outfit text-xs text-ink-secondary tracking-widest uppercase">
                  {t('format')}
                </span>
                <span className="font-outfit text-[11px] text-ink-secondary/50">
                  {t('updated')}
                </span>
              </div>
            </div>

            {/* Download button */}
            <motion.a
              href="/assets/cv.pdf"
              download="Anderson_Gomez_Tobon_CV.pdf"
              className="flex items-center gap-3 font-outfit text-sm px-8 py-4 border border-ink-primary text-ink-primary hover:bg-ink-primary hover:text-parchment transition-all duration-300 active:-translate-y-[1px] shrink-0"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              transition={{ type: 'spring', stiffness: 400, damping: 20 }}
            >
              <DownloadSimple size={16} weight="light" />
              {t('download')}
            </motion.a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
