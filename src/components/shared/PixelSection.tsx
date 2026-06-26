'use client';

import { useRef, useEffect, useCallback, useState } from 'react';
import { useScrollContainer } from './HorizontalScroll';

const PIXEL_SIZE = 8;

function buildShuffledColumns(vw: number) {
  const count = Math.ceil(vw / PIXEL_SIZE);
  const cols = Array.from({ length: count }, (_, i) => i);
  for (let i = cols.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [cols[i], cols[j]] = [cols[j], cols[i]];
  }
  return cols;
}

export default function PixelSection({
  children,
  index,
}: {
  children: React.ReactNode;
  index: number;
}) {
  const containerRef = useScrollContainer();
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const columnsRef = useRef<number[]>([]);
  const colorRef = useRef<string>('#FAFAF7');
  const lastProgressRef = useRef(-1);
  const rafRef = useRef<number>(0);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 768);
    check();
    window.addEventListener('resize', check);
    return () => window.removeEventListener('resize', check);
  }, []);

  const readColor = useCallback(() => {
    colorRef.current =
      getComputedStyle(document.documentElement)
        .getPropertyValue('--color-parchment')
        .trim() || '#FAFAF7';
  }, []);

  const draw = useCallback((progress: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.clearRect(0, 0, canvas.width, canvas.height);
    if (progress <= 0) return;

    ctx.fillStyle = colorRef.current;
    const cols = columnsRef.current;
    const count = Math.floor(Math.min(1, progress) * cols.length);
    for (let i = 0; i < count; i++) {
      ctx.fillRect(cols[i] * PIXEL_SIZE, 0, PIXEL_SIZE, canvas.height);
    }
  }, []);

  const resize = useCallback(() => {
    if (window.innerWidth < 768) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    columnsRef.current = buildShuffledColumns(window.innerWidth);
    readColor();
    lastProgressRef.current = -1;
  }, [readColor]);

  useEffect(() => {
    resize();
    window.addEventListener('resize', resize);
    return () => window.removeEventListener('resize', resize);
  }, [resize]);

  useEffect(() => {
    if (window.innerWidth >= 768) {
      const container = containerRef.current;
      if (!container) return;
      const raw = container.scrollLeft / window.innerWidth - index;
      const progress = Math.min(1, Math.abs(raw));
      lastProgressRef.current = progress;
      draw(progress);
    }
  }, [containerRef, draw, index]);

  useEffect(() => {
    const observer = new MutationObserver(() => {
      readColor();
      if (lastProgressRef.current >= 0) draw(lastProgressRef.current);
    });
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['class'],
    });
    return () => observer.disconnect();
  }, [readColor, draw]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const onScroll = () => {
      if (window.innerWidth < 768) return;
      const raw = container.scrollLeft / window.innerWidth - index;
      const progress = Math.min(1, Math.abs(raw));

      if (Math.abs(progress - lastProgressRef.current) < 0.001) return;
      lastProgressRef.current = progress;

      cancelAnimationFrame(rafRef.current);
      rafRef.current = requestAnimationFrame(() => draw(progress));
    };

    container.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      container.removeEventListener('scroll', onScroll);
      cancelAnimationFrame(rafRef.current);
    };
  }, [containerRef, draw, index]);

  return (
    <div
      style={isMobile ? {
        position: 'relative',
        width: '100%',
        height: 'auto',
        minHeight: '100dvh',
        flexShrink: 0,
        overflow: 'visible',
      } : {
        position: 'relative',
        width: '100vw',
        height: '100dvh',
        flexShrink: 0,
        overflow: 'hidden',
      }}
    >
      {children}
      {!isMobile && (
        <canvas
          ref={canvasRef}
          aria-hidden="true"
          style={{
            position: 'absolute',
            inset: 0,
            pointerEvents: 'none',
            zIndex: 20,
          }}
        />
      )}
    </div>
  );
}
