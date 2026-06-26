'use client';

import { useEffect, useRef } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

export default function InkCursor() {
  const dotX = useMotionValue(-40);
  const dotY = useMotionValue(-40);

  const ringX = useSpring(dotX, { stiffness: 120, damping: 18, mass: 0.6 });
  const ringY = useSpring(dotY, { stiffness: 120, damping: 18, mass: 0.6 });

  const ringScale = useMotionValue(1);
  const ringScaleSpring = useSpring(ringScale, { stiffness: 200, damping: 20 });
  const ringOpacity = useMotionValue(1);

  const isPointer = useRef(false);

  useEffect(() => {
    if (!window.matchMedia('(pointer: fine)').matches) return;

    const onMove = (e: MouseEvent) => {
      dotX.set(e.clientX);
      dotY.set(e.clientY);
    };

    const onOver = (e: MouseEvent) => {
      const el = e.target as Element;
      const hoverable = el.closest('a, button, [role="button"], input, textarea, select, label');
      if (hoverable && !isPointer.current) {
        isPointer.current = true;
        ringScale.set(2.2);
        ringOpacity.set(0.4);
      } else if (!hoverable && isPointer.current) {
        isPointer.current = false;
        ringScale.set(1);
        ringOpacity.set(1);
      }
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    window.addEventListener('mouseover', onOver, { passive: true });

    return () => {
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('mouseover', onOver);
    };
  }, [dotX, dotY, ringScale, ringOpacity]);

  return (
    <>
      {/* Trailing ring */}
      <motion.div
        className="fixed top-0 left-0 pointer-events-none z-[9999] rounded-full border border-ink-primary"
        style={{
          x: ringX,
          y: ringY,
          translateX: '-50%',
          translateY: '-50%',
          width: 36,
          height: 36,
          scale: ringScaleSpring,
          opacity: ringOpacity,
        }}
      />
      {/* Precise dot */}
      <motion.div
        className="fixed top-0 left-0 pointer-events-none z-[9999] rounded-full bg-ink-primary"
        style={{
          x: dotX,
          y: dotY,
          translateX: '-50%',
          translateY: '-50%',
          width: 5,
          height: 5,
        }}
      />
    </>
  );
}
