'use client';

import { motion, useInView } from 'framer-motion';
import { useRef, useState } from 'react';
import { useTranslations } from 'next-intl';
import VerticalLabel from '@/components/shared/VerticalLabel';
import PublicationCard from '@/components/ui/PublicationCard';
import PublicationModal from '@/components/ui/PublicationModal';
import type { PublicationItem } from '@/types';

const WORKS: PublicationItem[] = [
  {
    title: 'Architecting Fault-Tolerant Distributed Systems at Scale',
    abstract:
      'An exploration of consensus algorithms, circuit breakers, and graceful degradation in systems processing millions of daily transactions.',
    keywords: ['Distributed Systems', 'Architecture', 'Resilience'],
    author: 'Anderson Gomez Tobon',
    year: 2024,
  },
  {
    title: 'Zero-Downtime Database Migrations with Blue-Green Deployments',
    abstract:
      'Practical strategies for schema evolution without service interruption across PostgreSQL and CockroachDB.',
    keywords: ['Cloud', 'Performance', 'PostgreSQL'],
    author: 'Anderson Gomez Tobon',
    year: 2023,
  },
  {
    title: 'Type-Safe API Contracts: From Design to Runtime Validation',
    abstract:
      'Leveraging TypeScript and Zod to enforce API contracts at the boundary between services.',
    keywords: ['TypeScript', 'API Design', 'Validation'],
    author: 'Anderson Gomez Tobon',
    year: 2023,
  },
  {
    title: 'Security-First Development: Threat Modeling for Backend Engineers',
    abstract:
      "A practitioner's framework for embedding security thinking into the software development lifecycle from day one.",
    keywords: ['Security', 'Architecture', 'DevSecOps'],
    author: 'Anderson Gomez Tobon',
    year: 2022,
  },
];

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } },
};

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { type: 'spring' as const, stiffness: 80, damping: 20 },
  },
};

export default function ResearchSection() {
  const t = useTranslations('research');
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });
  const [selected, setSelected] = useState<PublicationItem | null>(null);

  return (
    <>
      <section id="research" className="py-24 md:py-0 md:min-h-[100dvh] md:flex md:items-center">
        <div className="max-w-[1400px] mx-auto px-6 md:px-12 w-full">
          <div className="flex items-start gap-5 mb-8 md:mb-14">
            <VerticalLabel text="研究" className="hidden md:inline" />
            <div>
              <span className="font-outfit text-xs text-ink-secondary tracking-[0.25em] uppercase block mb-3">
                {t('section_title')}
              </span>
              <h2 className="font-playfair text-4xl md:text-5xl text-ink-primary tracking-tight leading-none">
                研究 / 作品
              </h2>
            </div>
          </div>

          <motion.div
            ref={ref}
            className="grid grid-cols-1 md:grid-cols-2"
            variants={containerVariants}
            initial="hidden"
            animate={isInView ? 'visible' : 'hidden'}
          >
            {WORKS.map((work, i) => (
              <motion.div key={i} variants={cardVariants}>
                <PublicationCard
                  {...work}
                  onClick={() => setSelected(work)}
                />
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      <PublicationModal item={selected} onClose={() => setSelected(null)} />
    </>
  );
}
