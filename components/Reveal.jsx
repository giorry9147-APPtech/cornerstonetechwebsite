'use client';

import { motion } from 'framer-motion';

/**
 * Reveal — Subtle fade-in-on-scroll wrapper.
 * Triggers once when the element enters the viewport.
 */
export default function Reveal({
  children,
  delay = 0,
  y = 16,
  duration = 0.8,
  className = '',
  as = 'div',
}) {
  const MotionTag = motion[as] || motion.div;
  return (
    <MotionTag
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </MotionTag>
  );
}
