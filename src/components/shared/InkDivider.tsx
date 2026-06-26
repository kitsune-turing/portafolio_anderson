'use client';

import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';

export default function InkDivider() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-60px' });

  return (
    <div ref={ref} className="w-full py-6 overflow-hidden px-6 md:px-12">
      <svg
        viewBox="0 0 1200 32"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-8"
        aria-hidden="true"
      >
        <motion.path
          d="M 0 16 Q 120 6 240 18 Q 360 30 480 14 Q 600 2 720 18 Q 840 30 960 14 Q 1080 2 1200 16"
          stroke="var(--color-ink-border)"
          strokeWidth="0.8"
          fill="none"
          strokeLinecap="round"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={isInView ? { pathLength: 1, opacity: 1 } : {}}
          transition={{ duration: 1.8, ease: 'easeInOut' }}
        />
      </svg>
    </div>
  );
}
