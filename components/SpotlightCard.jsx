'use client';

import { useRef } from 'react';

/**
 * SpotlightCard — wraps a child in a hover-driven cursor spotlight.
 *
 * The mouse position drives `--sx` / `--sy` CSS vars, which feed a soft
 * radial gradient overlay. Used by Linear / Vercel for that "alive" feel
 * without being distracting.
 *
 * Drop in around any card. The wrapper inherits the child's border-radius
 * via `rounded-[inherit]` on the overlay.
 */
export default function SpotlightCard({
  children,
  color = '30, 64, 175', // brand blue rgb
  size = 380,
  intensity = 0.10,
  className = '',
}) {
  const ref = useRef(null);

  const onMouseMove = (e) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    ref.current.style.setProperty('--sx', `${e.clientX - rect.left}px`);
    ref.current.style.setProperty('--sy', `${e.clientY - rect.top}px`);
  };

  return (
    <div
      ref={ref}
      onMouseMove={onMouseMove}
      className={`group/spot relative ${className}`}
      style={{ '--sx': '50%', '--sy': '50%' }}
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 z-10 rounded-[inherit] opacity-0 transition-opacity duration-300 group-hover/spot:opacity-100"
        style={{
          background: `radial-gradient(${size}px circle at var(--sx) var(--sy), rgba(${color}, ${intensity}), transparent 60%)`,
        }}
      />
      {children}
    </div>
  );
}
