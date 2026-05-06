'use client';

import { motion, useReducedMotion } from 'framer-motion';

/**
 * HeroBackdrop — animated, on-brand background for the hero.
 *
 * Four heavily-blurred orbs drift slowly behind the editor in the brand's
 * blue + green palette. Each orb has its own duration, delay, and path so
 * they don't sync up — gives the background that quiet "alive" feel.
 *
 * Honors `prefers-reduced-motion`: animations stop, orbs stay where they sit.
 */
export default function HeroBackdrop() {
  const reduce = useReducedMotion();

  return (
    <div aria-hidden className="absolute inset-0 -z-10 overflow-hidden">
      {/* Soft mesh-grid texture (very subtle) */}
      <div className="hero-grid absolute inset-0 opacity-40" />

      {/* Top-left — brand deep blue */}
      <Orb
        className="-left-40 -top-40 h-[680px] w-[680px] bg-brand-deep/70"
        path={{ x: [0, 80, -30, 0], y: [0, -40, 50, 0], scale: [1, 1.1, 0.95, 1] }}
        duration={24}
        delay={0}
        reduce={reduce}
      />

      {/* Top-right — accent green */}
      <Orb
        className="-right-32 -top-24 h-[580px] w-[580px] bg-accent/65"
        path={{ x: [0, -70, 40, 0], y: [0, 50, -30, 0], scale: [1, 1.15, 0.98, 1] }}
        duration={28}
        delay={3}
        reduce={reduce}
      />

      {/* Bottom-left — bright blue */}
      <Orb
        className="-bottom-32 left-1/4 h-[500px] w-[500px] bg-brand-light/55"
        path={{ x: [0, 60, -40, 0], y: [0, 30, -20, 0], scale: [1, 1.12, 0.92, 1] }}
        duration={32}
        delay={6}
        reduce={reduce}
      />

      {/* Bottom-right — deep green */}
      <Orb
        className="-bottom-24 -right-20 h-[440px] w-[440px] bg-accent-deep/50"
        path={{ x: [0, -50, 60, 0], y: [0, -40, 30, 0], scale: [1, 1.1, 0.95, 1] }}
        duration={22}
        delay={1.5}
        reduce={reduce}
      />
    </div>
  );
}

function Orb({ className, path, duration, delay, reduce }) {
  return (
    <motion.div
      className={`pointer-events-none absolute rounded-full blur-3xl ${className}`}
      animate={
        reduce
          ? undefined
          : {
              x: path.x,
              y: path.y,
              scale: path.scale,
            }
      }
      transition={{
        duration,
        delay,
        repeat: Infinity,
        ease: 'easeInOut',
      }}
    />
  );
}
