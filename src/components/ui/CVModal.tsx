'use client';

import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { XIcon, DownloadSimpleIcon } from '@phosphor-icons/react';
import { useTranslations } from 'next-intl';

type ExperienceItem = {
  company: string;
  role: string;
  location: string;
  period: string;
  bullets: string[];
};

type SkillItem = { label: string; value: string };

type LangItem = { lang: string; level: string };

type EduItem = {
  degree: string;
  institution: string;
  location: string;
  period: string;
  description?: string;
};

export default function CVModal({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  const t = useTranslations('cv');
  const [mounted, setMounted] = useState(false);
  useEffect(() => { setMounted(true); }, []);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  if (!mounted) return null;

  const experience = t.raw('experience_list') as ExperienceItem[];
  const skills = t.raw('skills_list') as SkillItem[];
  const education = t.raw('education_list') as EduItem[];
  const languages = t.raw('languages_list') as LangItem[];

  return createPortal(
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-10"
          style={{ backgroundColor: 'rgba(0,0,0,0.45)', backdropFilter: 'blur(6px)' }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
        >
          <motion.div
            className="relative w-full max-w-2xl max-h-[88vh] overflow-y-auto border border-ink-border"
            style={{ backgroundColor: 'var(--color-parchment)' }}
            initial={{ opacity: 0, y: 32 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            transition={{ type: 'spring', stiffness: 280, damping: 28 }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Sticky header */}
            <div
              className="sticky top-0 z-10 flex items-center justify-between px-4 sm:px-8 py-4 border-b border-ink-border"
              style={{ backgroundColor: 'var(--color-parchment)' }}
            >
              <span className="font-outfit text-[10px] text-ink-secondary tracking-[0.3em] uppercase">
                {t('section_title')}
              </span>
              <div className="flex items-center gap-4">
                <a
                  href="/assets/cv.pdf"
                  download="Anderson_Gomez_Tobon_CV.pdf"
                  className="flex items-center gap-2 font-outfit text-[10px] tracking-widest uppercase px-4 py-2 border border-ink-border text-ink-secondary hover:border-ink-primary hover:text-ink-primary transition-all duration-200"
                  onClick={(e) => e.stopPropagation()}
                >
                  <DownloadSimpleIcon size={12} weight="light" />
                  {t('pdf_button')}
                </a>
                <button
                  onClick={onClose}
                  aria-label={t('close')}
                  className="text-ink-secondary hover:text-ink-primary transition-colors"
                >
                  <XIcon size={16} />
                </button>
              </div>
            </div>

            {/* Body */}
            <div className="px-4 sm:px-8 py-6 md:py-10 flex flex-col gap-7 md:gap-10">

              {/* Identity */}
              <div className="flex flex-col gap-4">
                <h2 className="font-playfair text-3xl md:text-4xl text-ink-primary tracking-tight leading-none">
                  Anderson Gómez Tobon
                </h2>
                <p className="font-outfit text-xs text-ink-secondary leading-loose">
                  Medellín, Colombia
                  <span className="mx-2 text-ink-border">·</span>
                  <a href="https://linkedin.com/in/anderson-g-t" target="_blank" rel="noopener noreferrer" className="hover:text-ink-primary transition-colors">linkedin.com/in/anderson-g-t</a>
                  <span className="mx-2 text-ink-border">·</span>
                  <a href="tel:+573028078180" className="hover:text-ink-primary transition-colors">+57 302 807 8180</a>
                  <span className="mx-2 text-ink-border">·</span>
                  <a href="mailto:tobongoomez809@gmail.com" className="hover:text-ink-primary transition-colors">tobongoomez809@gmail.com</a>
                </p>
                <p className="font-outfit text-sm text-ink-secondary leading-relaxed">
                  {t('bio')}
                </p>
              </div>

              {/* Experience */}
              <div className="flex flex-col gap-7">
                <h3 className="font-outfit text-[10px] text-ink-secondary tracking-[0.3em] uppercase border-b border-ink-border pb-3">
                  {t('section_experience')}
                </h3>
                {experience.map((job) => (
                  <div key={job.company} className="flex flex-col gap-3">
                    <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1">
                      <div>
                        <span className="font-playfair text-base text-ink-primary">{job.company}</span>
                        <span className="font-outfit text-xs text-ink-secondary ml-2">— {job.role}</span>
                      </div>
                      <div className="flex flex-col items-start sm:items-end shrink-0">
                        <span className="font-outfit text-[10px] text-ink-secondary/50">{job.location}</span>
                        <span className="font-outfit text-[10px] text-ink-secondary/50">{job.period}</span>
                      </div>
                    </div>
                    <ul className="flex flex-col gap-1.5 pl-1">
                      {job.bullets.map((b, i) => (
                        <li key={i} className="flex items-start gap-3 font-outfit text-sm text-ink-secondary leading-relaxed">
                          <span className="font-noto-sc text-[10px] text-ink-secondary/30 mt-[3px] shrink-0">〇</span>
                          {b}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>

              {/* Skills */}
              <div className="flex flex-col gap-5">
                <h3 className="font-outfit text-[10px] text-ink-secondary tracking-[0.3em] uppercase border-b border-ink-border pb-3">
                  {t('section_skills')}
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {skills.map(({ label, value }) => (
                    <div key={label} className="flex flex-col gap-1">
                      <span className="font-outfit text-[10px] text-ink-secondary/40 tracking-widest uppercase">{label}</span>
                      <span className="font-outfit text-sm text-ink-secondary leading-snug">{value}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Education */}
              <div className="flex flex-col gap-5">
                <h3 className="font-outfit text-[10px] text-ink-secondary tracking-[0.3em] uppercase border-b border-ink-border pb-3">
                  {t('section_education')}
                </h3>
                <div className="flex flex-col gap-5">
                  {education.map((edu) => (
                    <div key={edu.degree} className="flex flex-col sm:flex-row sm:justify-between gap-2">
                      <div className="flex flex-col gap-1">
                        <p className="font-playfair text-base text-ink-primary">{edu.degree}</p>
                        <p className="font-outfit text-sm text-ink-secondary">{edu.institution}</p>
                        {edu.description && (
                          <p className="font-outfit text-xs text-ink-secondary/60 leading-relaxed max-w-[46ch]">
                            {edu.description}
                          </p>
                        )}
                      </div>
                      <span className="font-outfit text-[10px] text-ink-secondary/50 sm:text-right shrink-0">
                        {edu.location}<br />{edu.period}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Languages */}
              <div className="flex flex-col gap-5">
                <h3 className="font-outfit text-[10px] text-ink-secondary tracking-[0.3em] uppercase border-b border-ink-border pb-3">
                  {t('section_languages')}
                </h3>
                <div className="flex flex-wrap gap-6 sm:gap-10">
                  {languages.map(({ lang, level }) => (
                    <div key={lang} className="flex flex-col gap-0.5">
                      <span className="font-outfit text-sm text-ink-primary">{lang}</span>
                      <span className="font-outfit text-[10px] text-ink-secondary/50 tracking-wide">{level}</span>
                    </div>
                  ))}
                </div>
              </div>

            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
}
