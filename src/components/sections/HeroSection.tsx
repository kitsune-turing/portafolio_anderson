'use client';

import { motion } from 'framer-motion';
import { useTranslations } from 'next-intl';
import Image from 'next/image';
import VerticalLabel from '@/components/shared/VerticalLabel';
import MetricBadge from '@/components/ui/MetricBadge';
import { scrollToSection } from '@/components/shared/HorizontalScroll';

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { type: 'spring' as const, stiffness: 80, damping: 20 },
  },
};


export default function HeroSection() {
  const t = useTranslations('hero');

  return (
    <section
      id="home"
      className="relative py-28 md:py-0 md:min-h-[100dvh] md:flex md:items-center overflow-hidden"
    >
      <div className="relative z-10 max-w-[1400px] mx-auto px-6 md:px-12 w-full">
        <div className="grid grid-cols-1 md:grid-cols-[45fr_55fr] gap-8 items-center md:min-h-[100dvh]">

          {/* Left column */}
          <motion.div
            className="flex flex-col gap-7"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            <div className="flex items-start gap-5">
              <VerticalLabel text="軟體工程師" className="hidden md:inline" />
              <div className="flex flex-col gap-7">
                <motion.span
                  variants={itemVariants}
                  className="font-outfit text-xs text-ink-secondary tracking-[0.25em] uppercase"
                >
                  {t('title')}
                </motion.span>

                <motion.h1
                  variants={itemVariants}
                  className="font-playfair text-[2.5rem] sm:text-5xl md:text-7xl tracking-tight leading-none text-ink-primary"
                >
                  Anderson
                  <br />
                  <em>Gomez</em>
                  <br />
                  Tobon
                </motion.h1>

                <motion.p
                  variants={itemVariants}
                  className="font-outfit text-base text-ink-secondary leading-relaxed max-w-[52ch]"
                >
                  {t('tagline')}
                </motion.p>

                {/* Metrics */}
                <motion.div
                  variants={itemVariants}
                  className="flex gap-8 flex-wrap"
                >
                  <MetricBadge value="5+" label={t('metric_years')} />
                  <MetricBadge value="31" label={t('metric_projects')} />
                  <MetricBadge value="18" label={t('metric_technologies')} />
                </motion.div>

                {/* CTAs */}
                <motion.div
                  variants={itemVariants}
                  className="flex gap-4 flex-wrap"
                >
                  <a
                    href="#cv"
                    onClick={(e) => { e.preventDefault(); scrollToSection(1, true); }}
                    className="font-outfit text-sm px-7 py-3 border border-ink-primary text-ink-primary hover:bg-ink-primary hover:text-parchment transition-all duration-300 active:-translate-y-[1px]"
                  >
                    {t('cta_work')}
                  </a>
                  <a
                    href="#contact"
                    onClick={(e) => { e.preventDefault(); scrollToSection(3, true); }}
                    className="font-outfit text-sm px-7 py-3 text-ink-secondary hover:text-ink-primary underline underline-offset-4 transition-colors duration-200"
                  >
                    {t('cta_contact')}
                  </a>
                </motion.div>


              </div>
            </div>
          </motion.div>

          {/* Right column — ink-wash image */}
          <motion.div
            className="relative hidden md:flex items-center justify-center h-[78vh]"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 2, ease: 'easeOut', delay: 0.4 }}
          >
            <Image
              src="/assets/ink-composition.png"
              alt="Chinese ink wash painting of a pagoda, pavilion and riverboat in atmospheric mist"
              fill
              priority
              sizes="(max-width: 768px) 0vw, 55vw"
              className="object-contain object-center"
              style={{
                maskImage:
                  'radial-gradient(ellipse 80% 90% at 55% 50%, black 40%, transparent 100%)',
                WebkitMaskImage:
                  'radial-gradient(ellipse 80% 90% at 55% 50%, black 40%, transparent 100%)',
              }}
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
