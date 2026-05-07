'use client';

import Reveal from './Reveal';
import SectionEyebrow from './SectionEyebrow';
import SpotlightCard from './SpotlightCard';

/**
 * Services — four practice areas tied to real, shipped work.
 * Each card lists the projects under that practice so visitors can
 * see immediately that the service has been delivered, not just listed.
 */
const services = [
  {
    title: 'Web Applications & Portals',
    desc: 'Production Next.js apps with TypeScript, Supabase or Prisma, and Tailwind. Role-based dashboards, auth, RLS, real data flows.',
    shipped: ['Steward Budget', 'AMTO Lesportaal', 'Felister Stays', 'UniShopCart Web'],
    icon: (
      <>
        <rect x="3" y="4" width="18" height="14" rx="2" />
        <path d="M3 9h18" />
        <circle cx="6" cy="6.5" r="0.6" fill="currentColor" stroke="none" />
        <circle cx="8" cy="6.5" r="0.6" fill="currentColor" stroke="none" />
        <rect x="6" y="11.5" width="5" height="3" rx="0.6" />
        <rect x="13" y="11.5" width="5" height="3" rx="0.6" />
      </>
    ),
  },
  {
    title: 'HR Information Systems',
    desc: 'Government-scale HRIS — Laravel 12 + Filament admin and Next.js portal. RBAC, audit log, document workflows, salary structures.',
    shipped: ['MAS HRIS (Maritieme Autoriteit Suriname)', 'MRO HRIS (Min. Regionale Ontwikkeling)'],
    icon: (
      <>
        <rect x="9" y="3" width="6" height="4" rx="1" />
        <rect x="3" y="14" width="6" height="4" rx="1" />
        <rect x="9" y="14" width="6" height="4" rx="1" />
        <rect x="15" y="14" width="6" height="4" rx="1" />
        <path d="M12 7v5M6 14v-2h12v2" />
      </>
    ),
  },
  {
    title: 'Outreach Automation & AI',
    desc: 'Cold-email engines, WhatsApp outreach bots, and agentic Claude pipelines — Sheets → AI demo → email → follow-up → WhatsApp, orchestrated end-to-end.',
    shipped: ['Enhance Media Pipeline (agentic)', 'WhatsApp Outreach', 'Email Engine'],
    icon: (
      <>
        <rect x="2" y="5" width="15" height="11" rx="1.5" />
        <path d="M2 6.5l7.5 5.5L17 6.5" />
        <path d="M19 4.5h2M20 7.5h2M19 10.5h2" strokeLinecap="round" />
      </>
    ),
  },
  {
    title: 'Multi-platform Software',
    desc: 'When one surface is not enough — React Native (Expo), Next.js web, Chrome extensions, and shared backends. One product, native everywhere.',
    shipped: ['UniShopCart (mobile + web + Chrome extension + scraper)'],
    icon: (
      <>
        <rect x="2" y="3" width="13" height="10" rx="1.5" />
        <path d="M5 16h7M8 13v3" strokeLinecap="round" />
        <rect x="16" y="8" width="6" height="12" rx="1" />
        <line x1="18" y1="10" x2="20" y2="10" strokeLinecap="round" />
        <circle cx="19" cy="18" r="0.5" fill="currentColor" stroke="none" />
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
            <SectionEyebrow>What we do</SectionEyebrow>
            <h2 className="mt-3 text-[34px] font-semibold leading-[1.08] tracking-tightest text-ink sm:text-[44px]">
              Engineered for clarity. Built for scale.
            </h2>
            <p className="mt-4 max-w-xl text-[16px] leading-relaxed text-gray-600">
              Four practice areas, every one of them backed by production
              software you can point at. No demoware.
            </p>
          </div>
        </Reveal>

        <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((s, i) => (
            <Reveal key={s.title} delay={i * 0.06}>
              <SpotlightCard className="h-full rounded-2xl">
                <ServiceCard service={s} />
              </SpotlightCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function ServiceCard({ service }) {
  return (
    <div className="group relative flex h-full flex-col rounded-2xl border border-rule bg-white p-6 shadow-soft transition-all duration-300 hover:-translate-y-1 hover:border-brand/40 hover:shadow-card">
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

      {/* Shipped projects list */}
      <div className="mt-5 border-t border-rule/70 pt-4">
        <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-brand-deep">
          Shipped
        </p>
        <ul className="mt-2 space-y-1">
          {service.shipped.map((label) => (
            <li
              key={label}
              className="flex items-start gap-2 text-[12.5px] leading-snug text-gray-700"
            >
              <span className="mt-[7px] h-1 w-1 shrink-0 rounded-full bg-accent" />
              {label}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
