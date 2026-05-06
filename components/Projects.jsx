'use client';

import Reveal from './Reveal';

const projects = [
  {
    title: 'Atlas Logistics Platform',
    tag: 'Web App · Backend',
    blurb: 'Real-time fleet visibility for a multinational shipper.',
    gradient: 'from-[#E8E5DC] via-[#F4EFE0] to-[#E0D6BC]',
    accent: '#C8A96A',
  },
  {
    title: 'Northwind Automations',
    tag: 'Automation',
    blurb: 'Eliminated 18,000 manual hours/year with event-driven workflows.',
    gradient: 'from-[#E8EAF1] via-[#F1F2F7] to-[#D9DDEA]',
    accent: '#5C6AC4',
  },
  {
    title: 'Vega Health Portal',
    tag: 'UI/UX · Frontend',
    blurb: 'Patient-facing portal serving 1.2M visits per month.',
    gradient: 'from-[#E2EEEA] via-[#EFF6F2] to-[#CFE1D8]',
    accent: '#3F8F77',
  },
  {
    title: 'Foundry API Gateway',
    tag: 'API · Infra',
    blurb: 'Unified gateway with sub-50ms p95 across six regions.',
    gradient: 'from-[#F1E7E1] via-[#F7EFEA] to-[#E5D2C5]',
    accent: '#B27E5C',
  },
  {
    title: 'Helix Design System',
    tag: 'Design System',
    blurb: 'A 240-component library shipped across 9 product surfaces.',
    gradient: 'from-[#EAE6F1] via-[#F2EFF7] to-[#D7CEEA]',
    accent: '#7B66C4',
  },
  {
    title: 'Quartz Analytics',
    tag: 'Data · Web',
    blurb: 'Self-serve analytics with sub-second cold-start dashboards.',
    gradient: 'from-[#E4ECEE] via-[#EEF3F5] to-[#CDDAE0]',
    accent: '#3D7A8C',
  },
];

export default function Projects() {
  return (
    <section id="projects" className="relative bg-canvas py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <Reveal>
          <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
            <div className="max-w-2xl">
              <p className="text-[12px] font-semibold uppercase tracking-[0.2em] text-brand-deep">
                Selected work
              </p>
              <h2 className="mt-3 text-[34px] font-semibold leading-[1.08] tracking-tightest text-ink sm:text-[44px]">
                Quiet systems. Loud results.
              </h2>
            </div>
            <a
              href="#contact"
              className="text-[14px] font-medium text-ink/80 underline-offset-4 hover:underline"
            >
              See full portfolio →
            </a>
          </div>
        </Reveal>

        <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((p, i) => (
            <Reveal key={p.title} delay={(i % 3) * 0.06}>
              <ProjectCard project={p} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function ProjectCard({ project }) {
  return (
    <article className="group relative cursor-pointer overflow-hidden rounded-2xl border border-rule bg-white shadow-soft transition-all duration-500 hover:-translate-y-1 hover:shadow-card">
      <div
        className={`relative aspect-[16/10] overflow-hidden bg-gradient-to-br ${project.gradient}`}
      >
        {/* Decorative artwork that shifts on hover */}
        <div className="absolute inset-0 transition-transform duration-700 ease-out group-hover:scale-[1.04]">
          <ProjectArtwork accent={project.accent} />
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-black/[0.04] to-transparent" />
      </div>

      <div className="flex items-start justify-between gap-4 px-5 py-5">
        <div>
          <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-gray-500">
            {project.tag}
          </p>
          <h3 className="mt-1.5 text-[17px] font-semibold tracking-tight text-ink">
            {project.title}
          </h3>
          <p className="mt-1 text-[13.5px] leading-relaxed text-gray-600">
            {project.blurb}
          </p>
        </div>
        <span className="mt-1 inline-grid h-8 w-8 shrink-0 place-items-center rounded-full border border-rule transition-all group-hover:border-ink group-hover:bg-ink group-hover:text-white">
          <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
            <path
              d="M3 9L9 3M5 3h4v4"
              stroke="currentColor"
              strokeWidth="1.4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </span>
      </div>
    </article>
  );
}

function ProjectArtwork({ accent }) {
  return (
    <svg
      viewBox="0 0 320 200"
      className="h-full w-full"
      preserveAspectRatio="xMidYMid slice"
    >
      <defs>
        <linearGradient id={`g-${accent}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor={accent} stopOpacity="0.32" />
          <stop offset="1" stopColor={accent} stopOpacity="0.05" />
        </linearGradient>
      </defs>
      <circle cx="240" cy="60" r="62" fill={`url(#g-${accent})`} />
      <rect
        x="40"
        y="120"
        width="120"
        height="10"
        rx="5"
        fill={accent}
        fillOpacity="0.3"
      />
      <rect
        x="40"
        y="138"
        width="80"
        height="8"
        rx="4"
        fill={accent}
        fillOpacity="0.18"
      />
      <rect
        x="40"
        y="40"
        width="60"
        height="60"
        rx="14"
        fill="white"
        fillOpacity="0.7"
        stroke={accent}
        strokeOpacity="0.3"
      />
      <path
        d="M55 70 L70 55 L85 70 L85 90 L55 90 Z"
        fill={accent}
        fillOpacity="0.5"
      />
    </svg>
  );
}
