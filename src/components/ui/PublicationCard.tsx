'use client';

import { motion } from 'framer-motion';

interface PublicationCardProps {
  title: string;
  abstract: string;
  keywords: string[];
  author: string;
  year: number;
  onClick: () => void;
}

export default function PublicationCard({
  title,
  abstract,
  keywords,
  author,
  year,
  onClick,
}: PublicationCardProps) {
  return (
    <motion.article
      role="button"
      tabIndex={0}
      onClick={onClick}
      onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') onClick(); }}
      className="group flex flex-col gap-4 border border-ink-border hover:border-ink-secondary transition-colors duration-300 p-6 md:p-8 min-h-[280px] md:h-[320px] w-full cursor-none"
      whileHover={{ y: -4 }}
      transition={{ type: 'spring', stiffness: 300, damping: 25 }}
    >
      {/* Keywords */}
      <div className="flex flex-wrap gap-2 overflow-hidden max-h-[26px]">
        {keywords.map((kw) => (
          <span
            key={kw}
            className="font-outfit text-[10px] text-ink-secondary tracking-widest uppercase border border-ink-border px-2 py-0.5 shrink-0"
          >
            {kw}
          </span>
        ))}
      </div>

      {/* Title */}
      <h3 className="font-playfair text-xl text-ink-primary leading-snug line-clamp-2 shrink-0">
        {title}
      </h3>

      {/* Abstract */}
      <p className="font-outfit text-sm text-ink-secondary leading-relaxed flex-1 overflow-hidden line-clamp-4">
        {abstract}
      </p>

      {/* Author + Year */}
      <div className="flex items-center justify-between border-t border-ink-border pt-4 shrink-0">
        <span className="font-outfit text-xs text-ink-secondary tracking-wide">{author}</span>
        <span className="font-outfit text-xs text-ink-secondary/60 tabular-nums">{year}</span>
      </div>
    </motion.article>
  );
}
