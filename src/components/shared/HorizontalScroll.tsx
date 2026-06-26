'use client';

import { createContext, useContext, useRef, useEffect, useState, type RefObject } from 'react';

export const ScrollCtx = createContext<RefObject<HTMLDivElement>>({ current: null });
export const useScrollContainer = () => useContext(ScrollCtx);

const DURATION = 800;
const SECTION_IDS = ['home', 'about', 'research', 'contact'];

function easeInOutCubic(t: number): number {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

let _animating = false;
let _rafId = 0;
let _snapTimer = 0;

export function scrollToSection(index: number, force = false): void {
  if (typeof window === 'undefined') return;

  if (window.innerWidth < 768) {
    document.getElementById(SECTION_IDS[index])?.scrollIntoView({ behavior: 'smooth' });
    return;
  }

  const el = document.getElementById('main-scroll') as HTMLDivElement | null;
  if (!el) return;
  if (_animating && !force) return;

  const vw = window.innerWidth;
  const endLeft = index * vw;
  if (Math.abs(el.scrollLeft - endLeft) < 1) return;

  clearTimeout(_snapTimer);
  cancelAnimationFrame(_rafId);

  const startLeft = el.scrollLeft;
  const startTime = performance.now();
  _animating = true;

  _rafId = requestAnimationFrame(function frame(now: number) {
    const t = Math.min(1, (now - startTime) / DURATION);
    el.scrollLeft = startLeft + (endLeft - startLeft) * easeInOutCubic(t);
    if (t < 1) {
      _rafId = requestAnimationFrame(frame);
    } else {
      el.scrollLeft = endLeft;
      _animating = false;
    }
  });
}

export default function HorizontalScroll({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 768);
    check();
    window.addEventListener('resize', check);
    return () => window.removeEventListener('resize', check);
  }, []);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const onWheel = (e: WheelEvent) => {
      if (window.innerWidth < 768) return;
      if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;
      e.preventDefault();
      if (_animating) return;

      const vw = window.innerWidth;
      const current = Math.round(el.scrollLeft / vw);
      const max = Math.floor((el.scrollWidth - 1) / vw);
      const next = Math.max(0, Math.min(max, current + (e.deltaY > 0 ? 1 : -1)));
      scrollToSection(next);
    };

    const onScroll = () => {
      if (window.innerWidth < 768) return;
      if (_animating) return;
      clearTimeout(_snapTimer);
      _snapTimer = window.setTimeout(() => {
        if (_animating) return;
        const vw = window.innerWidth;
        scrollToSection(Math.round(el.scrollLeft / vw));
      }, 280);
    };

    el.addEventListener('wheel', onWheel, { passive: false });
    el.addEventListener('scroll', onScroll, { passive: true });

    return () => {
      el.removeEventListener('wheel', onWheel);
      el.removeEventListener('scroll', onScroll);
      cancelAnimationFrame(_rafId);
      clearTimeout(_snapTimer);
    };
  }, []);

  return (
    <ScrollCtx.Provider value={ref}>
      <div
        ref={ref}
        id="main-scroll"
        style={isMobile ? {
          display: 'flex',
          flexDirection: 'column',
          overflowX: 'hidden',
          overflowY: 'auto',
          height: '100dvh',
          scrollbarWidth: 'none' as const,
        } : {
          display: 'flex',
          flexDirection: 'row',
          overflowX: 'scroll',
          overflowY: 'hidden',
          height: '100dvh',
          scrollbarWidth: 'none' as const,
        }}
      >
        {children}
      </div>
    </ScrollCtx.Provider>
  );
}
