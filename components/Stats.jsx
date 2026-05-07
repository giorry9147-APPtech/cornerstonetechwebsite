'use client';

import Reveal from './Reveal';
import CountUp from './CountUp';
import { useLang } from '@/lib/i18n';

export default function Stats() {
  const { t } = useLang();
  const stats = [
    { value: 10, suffix: '+', label: t('Projects shipped', 'Projecten opgeleverd') },
    { value: 4, suffix: '', label: t('Practice areas', 'Vakgebieden') },
    { value: 100, suffix: '%', label: t('Production-grade', 'Productie-klaar') },
    { value: 24, suffix: 'h', label: t('Avg. response', 'Gem. response') },
  ];
  return (
    <section className="relative border-y border-rule bg-canvas">
      {/* Subtle gradient line at the top, matching brand */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-brand/40 to-transparent"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-accent/40 to-transparent"
      />

      <div className="mx-auto grid max-w-7xl grid-cols-2 gap-y-10 px-6 py-14 sm:grid-cols-4 sm:gap-y-0 sm:py-16 lg:px-10">
        {stats.map((s, i) => (
          <Reveal key={s.label} delay={i * 0.08}>
            <div className="flex flex-col items-center text-center">
              <span className="bg-gradient-to-r from-ink to-brand-deep bg-clip-text text-[42px] font-semibold leading-none tracking-tight text-transparent sm:text-[52px]">
                <CountUp end={s.value} suffix={s.suffix} duration={1600 + i * 150} />
              </span>
              <span className="mt-3 text-[11.5px] font-semibold uppercase tracking-[0.18em] text-gray-500">
                {s.label}
              </span>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
