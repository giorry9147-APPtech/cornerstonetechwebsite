'use client';

import Reveal from './Reveal';

const services = [
  {
    title: 'Web Development',
    desc: 'Production-grade web applications with modern frameworks, type safety, and CI/CD baked in.',
    icon: (
      <>
        <rect x="3" y="4" width="18" height="14" rx="2" />
        <path d="M3 9h18" />
        <path d="M7 14l2 2-2 2M11 18h4" strokeLinecap="round" />
      </>
    ),
  },
  {
    title: 'Automation Solutions',
    desc: 'Workflows that remove busywork — integrations, scheduled jobs, and event-driven pipelines.',
    icon: (
      <>
        <circle cx="12" cy="12" r="3" />
        <path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M5.6 18.4l2.1-2.1M16.3 7.7l2.1-2.1" />
      </>
    ),
  },
  {
    title: 'API & Backend Systems',
    desc: 'Reliable services and data platforms — clean contracts, observability, and graceful failure modes.',
    icon: (
      <>
        <ellipse cx="12" cy="6" rx="8" ry="3" />
        <path d="M4 6v6c0 1.66 3.58 3 8 3s8-1.34 8-3V6" />
        <path d="M4 12v6c0 1.66 3.58 3 8 3s8-1.34 8-3v-6" />
      </>
    ),
  },
  {
    title: 'UI / UX Design',
    desc: 'Calm, opinionated interfaces. Design systems, prototyping, and product polish that compounds.',
    icon: (
      <>
        <path d="M4 4h12v12H4z" />
        <path d="M16 8h4v12H8v-4" />
      </>
    ),
  },
];

export default function Services() {
  return (
    <section id="services" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <Reveal>
          <div className="max-w-2xl">
            <p className="text-[12px] font-semibold uppercase tracking-[0.2em] text-brand-deep">
              What we do
            </p>
            <h2 className="mt-3 text-[34px] font-semibold leading-[1.08] tracking-tightest text-ink sm:text-[44px]">
              Engineered for clarity. Built for scale.
            </h2>
            <p className="mt-4 max-w-xl text-[16px] leading-relaxed text-gray-600">
              Four disciplines, one operating standard. Whether we're shipping
              a product or rewiring a workflow, the bar stays the same.
            </p>
          </div>
        </Reveal>

        <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((s, i) => (
            <Reveal key={s.title} delay={i * 0.06}>
              <ServiceCard service={s} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function ServiceCard({ service }) {
  return (
    <div className="group relative h-full rounded-2xl border border-rule bg-white p-6 shadow-soft transition-all duration-300 hover:-translate-y-1 hover:border-brand/40 hover:shadow-card">
      <div className="mb-5 grid h-11 w-11 place-items-center rounded-xl border border-rule bg-canvas transition-colors group-hover:border-brand/40 group-hover:bg-brand/10">
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="#111"
          strokeWidth="1.5"
          strokeLinejoin="round"
          className="h-5 w-5 transition-colors group-hover:stroke-brand-deep"
        >
          {service.icon}
        </svg>
      </div>
      <h3 className="text-[17px] font-semibold tracking-tight text-ink">
        {service.title}
      </h3>
      <p className="mt-2 text-[14px] leading-relaxed text-gray-600">
        {service.desc}
      </p>

      <div className="mt-6 flex items-center gap-1.5 text-[13px] font-medium text-ink/70 transition-colors group-hover:text-brand-deep">
        Learn more
        <svg
          width="12"
          height="12"
          viewBox="0 0 12 12"
          fill="none"
          className="transition-transform group-hover:translate-x-0.5"
        >
          <path
            d="M2 6h8M7 3l3 3-3 3"
            stroke="currentColor"
            strokeWidth="1.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>
    </div>
  );
}
