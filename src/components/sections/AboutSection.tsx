'use client';

import { motion, useInView } from 'framer-motion';
import { useRef, useState } from 'react';
import { useTranslations } from 'next-intl';
import {
  DatabaseIcon as Database,
  CloudIcon as Cloud,
  LinkSimpleIcon as LinkSimple,
  GaugeIcon as Gauge,
  LockIcon as Lock,
  GitBranchIcon as GitBranch,
  FilePdfIcon as FilePdf,
} from '@phosphor-icons/react';
import VerticalLabel from '@/components/shared/VerticalLabel';
import SpecializationCell from '@/components/ui/SpecializationCell';
import CVModal from '@/components/ui/CVModal';

const SPEC_ICONS = [Database, Cloud, LinkSimple, Gauge, Lock, GitBranch] as const;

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

export default function AboutSection() {
  const t = useTranslations('about');
  const tCv = useTranslations('cv');
  const [cvOpen, setCvOpen] = useState(false);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });

  const specKeys = [
    { key: 'spec_backend', desc: 'spec_backend_desc' },
    { key: 'spec_cloud', desc: 'spec_cloud_desc' },
    { key: 'spec_api', desc: 'spec_api_desc' },
    { key: 'spec_performance', desc: 'spec_performance_desc' },
    { key: 'spec_security', desc: 'spec_security_desc' },
    { key: 'spec_oss', desc: 'spec_oss_desc' },
  ] as const;

  const philosophyItems = t.raw('philosophy_items') as string[];

  return (
    <>
    <section id="about" ref={ref} className="py-24 md:py-0 md:min-h-[100dvh] md:flex md:items-center">
      <div className="max-w-[1400px] mx-auto px-6 md:px-12 w-full">
        <div className="grid grid-cols-1 md:grid-cols-[40fr_60fr] gap-8 md:gap-16 items-start">

          {/* Left — Mission + Philosophy */}
          <motion.div
            className="flex flex-col gap-8"
            variants={containerVariants}
            initial="hidden"
            animate={isInView ? 'visible' : 'hidden'}
          >
            <div className="flex items-start gap-5">
              <VerticalLabel text="關於" className="hidden md:inline" />
              <div className="flex flex-col gap-3">
                <motion.span
                  variants={itemVariants}
                  className="font-outfit text-xs text-ink-secondary tracking-[0.25em] uppercase"
                >
                  {t('section_title')}
                </motion.span>
                <motion.h2
                  variants={itemVariants}
                  className="font-playfair text-4xl md:text-5xl text-ink-primary tracking-tight leading-none"
                >
                  {t('mission_title')}
                </motion.h2>
              </div>
            </div>

            <motion.p
              variants={itemVariants}
              className="font-outfit text-base text-ink-secondary leading-relaxed max-w-[55ch]"
            >
              {t('mission_body')}
            </motion.p>

            <motion.div variants={itemVariants} className="flex flex-col gap-4">
              <h3 className="font-outfit text-xs text-ink-secondary tracking-[0.25em] uppercase">
                {t('philosophy_title')}
              </h3>
              <ul className="flex flex-col gap-4">
                {philosophyItems.map((item, i) => (
                  <li
                    key={i}
                    className="flex items-start gap-3 font-outfit text-sm text-ink-secondary"
                  >
                    <span className="font-noto-sc text-[10px] text-ink-secondary/35 mt-0.5 shrink-0">
                      〇
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
            </motion.div>
          </motion.div>

          {/* Right — Specialization grid */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate={isInView ? 'visible' : 'hidden'}
          >
            <motion.span
              variants={itemVariants}
              className="block font-outfit text-xs text-ink-secondary tracking-[0.25em] uppercase mb-6"
            >
              {t('specialization_title')}
            </motion.span>
            <motion.div
              variants={itemVariants}
              className="grid grid-cols-2 md:grid-cols-3"
            >
              {specKeys.map(({ key, desc }, i) => (
                <SpecializationCell
                  key={key}
                  Icon={SPEC_ICONS[i]}
                  title={t(key)}
                  description={t(desc)}
                />
              ))}
            </motion.div>

            {/* CV download */}
            <motion.div
              variants={itemVariants}
              className="flex flex-wrap items-center justify-between gap-4 border border-ink-border px-5 py-4 mt-6"
            >
              <div className="flex items-center gap-4">
                <FilePdf size={24} weight="thin" className="text-ink-secondary shrink-0" />
                <div className="flex flex-col gap-0.5">
                  <span className="font-playfair text-base text-ink-primary leading-none">
                    Anderson Gomez Tobon
                  </span>
                  <span className="font-outfit text-[10px] text-ink-secondary tracking-widest uppercase">
                    {tCv('format')}
                  </span>
                </div>
              </div>
              <button
                onClick={() => setCvOpen(true)}
                className="flex items-center gap-2 font-outfit text-xs px-5 py-3 border border-ink-primary text-ink-primary hover:bg-ink-primary hover:text-parchment transition-all duration-300 active:-translate-y-[1px] shrink-0 cursor-none"
              >
                {tCv('download')}
              </button>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>

    <CVModal isOpen={cvOpen} onClose={() => setCvOpen(false)} />
    </>
  );
}
