'use client';

import { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { XIcon as X, DownloadSimpleIcon as DownloadSimple, GithubLogoIcon as GithubLogo, ArrowUpRightIcon as ArrowUpRight } from '@phosphor-icons/react';
import { useTranslations } from 'next-intl';
import type { PublicationItem } from '@/types';

interface PublicationModalProps {
  item: PublicationItem | null;
  onClose: () => void;
}

export default function PublicationModal({ item, onClose }: PublicationModalProps) {
  const t = useTranslations('research');
  useEffect(() => {
    if (!item) return;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); };
    document.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      document.removeEventListener('keydown', onKey);
    };
  }, [item, onClose]);

  return (
    <AnimatePresence>
      {item && (
        <motion.div
          className="fixed inset-0 z-[9998] flex items-center justify-center p-6 md:p-12"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          onClick={onClose}
        >
          <div className="absolute inset-0 bg-parchment/85 backdrop-blur-sm" />

          <motion.article
            className="relative z-10 w-full max-w-2xl bg-parchment border border-ink-border p-5 sm:p-8 md:p-12 flex flex-col gap-5 sm:gap-6 max-h-[90dvh] overflow-y-auto"
            initial={{ opacity: 0, y: 24, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.97 }}
            transition={{ type: 'spring', stiffness: 300, damping: 28 }}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={onClose}
              className="absolute top-6 right-6 text-ink-secondary hover:text-ink-primary transition-colors"
              aria-label={t('close')}
            >
              <X size={18} weight="light" />
            </button>

            {/* Keywords */}
            <div className="flex flex-wrap gap-2 pr-10">
              {item.keywords.map((kw) => (
                <span
                  key={kw}
                  className="font-outfit text-[10px] text-ink-secondary tracking-widest uppercase border border-ink-border px-2 py-0.5"
                >
                  {kw}
                </span>
              ))}
            </div>

            {/* Title */}
            <h2 className="font-playfair text-2xl md:text-3xl text-ink-primary leading-snug">
              {item.title}
            </h2>

            {/* Abstract */}
            <p className="font-outfit text-sm text-ink-secondary leading-relaxed">
              {item.abstract}
            </p>

            {/* Author + Year */}
            <div className="flex items-center justify-between border-t border-ink-border pt-5">
              <span className="font-outfit text-xs text-ink-secondary tracking-wide">
                {item.author}
              </span>
              <span className="font-outfit text-xs text-ink-secondary/60 tabular-nums">
                {item.year}
              </span>
            </div>

            {/* Actions */}
            <div className="flex flex-wrap gap-4">
              {item.pdfHref ? (
                <a
                  href={item.pdfHref}
                  download
                  className="flex items-center gap-2 font-outfit text-sm px-6 py-3 border border-ink-primary text-ink-primary hover:bg-ink-primary hover:text-parchment transition-all duration-300 active:-translate-y-[1px]"
                >
                  <DownloadSimple size={15} weight="light" />
                  {t('download_pdf')}
                </a>
              ) : (
                <span className="flex items-center gap-2 font-outfit text-xs text-ink-secondary/50 border border-ink-border/40 px-6 py-3 tracking-wide">
                  <DownloadSimple size={14} weight="light" />
                  {t('pdf_unavailable')}
                </span>
              )}

              {item.githubHref ? (
                <a
                  href={item.githubHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 font-outfit text-sm px-6 py-3 border border-ink-border text-ink-secondary hover:border-ink-secondary hover:text-ink-primary transition-all duration-300"
                >
                  <GithubLogo size={15} weight="light" />
                  {t('github_repo')}
                  <ArrowUpRight size={13} />
                </a>
              ) : (
                <span className="flex items-center gap-2 font-outfit text-xs text-ink-secondary/50 border border-ink-border/40 px-6 py-3 tracking-wide">
                  <GithubLogo size={14} weight="light" />
                  {t('repo_unavailable')}
                </span>
              )}
            </div>
          </motion.article>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
