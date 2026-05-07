'use client';

import Reveal from './Reveal';
import SectionEyebrow from './SectionEyebrow';
import SpotlightCard from './SpotlightCard';
import { useLang } from '@/lib/i18n';

/**
 * Selected work — 10 real projects shipped under Cornerstone Tech.
 * Each card is a stylized card; `kind` selects the artwork renderer below.
 */
const projects = [
  {
    title: 'UniShopCart',
    tag: 'Mobile · Web · Extension',
    blurb:
      'Cross-platform shopping cart aggregator: React Native app, Next.js 16 web, and Chrome extension on Supabase + Firebase.',
    gradient: 'from-[#E8E5F4] via-[#F1EEFA] to-[#D9D3EC]',
    accent: '#5B5396',
    kind: 'cart',
  },
  {
    title: 'WhatsApp Outreach',
    tag: 'Automation',
    blurb:
      'Production WhatsApp outreach engine sending personalized messages with on-the-fly Playwright screenshots, for Enhance Media.',
    gradient: 'from-[#E2EEEA] via-[#EFF6F2] to-[#CFE1D8]',
    accent: '#16A34A',
    kind: 'chat',
  },
  {
    title: 'Steward Budget',
    tag: 'Web App · Personal Finance',
    blurb:
      'Personal budgeting app on Next.js 16, React 19, and Prisma — Decimal.js for cent-precise math, envelope-style categories.',
    gradient: 'from-[#E0F2EE] via-[#EEFAF6] to-[#C7E8DD]',
    accent: '#0F8C76',
    kind: 'chart',
  },
  {
    title: 'MAS HRIS',
    tag: 'Government · HRIS',
    blurb:
      'Full HR system for the Maritime Authority of Suriname — Laravel 12 + Filament admin + Next.js portal. 22-table schema, RBAC, audit log.',
    gradient: 'from-[#E2E6F0] via-[#EEF1F8] to-[#CCD3E5]',
    accent: '#1E3A8A',
    kind: 'org',
  },
  {
    title: 'Enhance Media Pipeline',
    tag: 'Agentic · Automation',
    blurb:
      'End-to-end outreach pipeline: Google Sheets → Claude generates a personalized demo → cold email → follow-up → WhatsApp.',
    gradient: 'from-[#EAE3F4] via-[#F2EDF8] to-[#D6CCE9]',
    accent: '#6B4FB6',
    kind: 'flow',
  },
  {
    title: 'Enhance Outreach Email',
    tag: 'Automation · Email',
    blurb:
      'Cold-email engine with Playwright site captures, IMAP reply tracking, and templated follow-ups on Nodemailer.',
    gradient: 'from-[#F4ECDF] via-[#FAF4E8] to-[#E8D9BC]',
    accent: '#B27838',
    kind: 'envelope',
  },
  {
    title: 'AMTO Lesportaal',
    tag: 'Education · Web App',
    blurb:
      'Lesson portal for AMTO with role-based dashboards (admin, teacher, student) on Next.js App Router and Supabase RLS.',
    gradient: 'from-[#E0EDF4] via-[#EEF4F8] to-[#C9DEEA]',
    accent: '#2E80B0',
    kind: 'book',
  },
  {
    title: 'Felister Stays',
    tag: 'Booking · Multi-language',
    blurb:
      'Direct-booking website for three Kenyan vacation homes, with M-Pesa STK Push payments, iCal sync to Airbnb/Booking, and EN/NL/SW.',
    gradient: 'from-[#F4E6E0] via-[#FAEEE8] to-[#EDD0C2]',
    accent: '#C26544',
    kind: 'villa',
  },
  {
    title: 'MRO HRIS',
    tag: 'Government · HRIS',
    blurb:
      'HR system for the Surinamese Ministry of Regional Development — Next.js 16 + Tailwind 4 + TanStack Query frontend.',
    gradient: 'from-[#E5E8EE] via-[#F0F2F6] to-[#C9CFD9]',
    accent: '#566584',
    kind: 'columns',
  },
];

export default function Projects() {
  const { t } = useLang();
  return (
    <section id="projects" className="relative bg-canvas py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <Reveal>
          <div className="flex flex-col items-center gap-6 text-center sm:flex-row sm:items-end sm:justify-between sm:text-left">
            <div className="max-w-2xl">
              <div className="inline-flex">
                <SectionEyebrow>{t('Selected work', 'Geselecteerd werk')}</SectionEyebrow>
              </div>
              <h2 className="mt-3 text-[34px] font-semibold leading-[1.08] tracking-tightest text-ink sm:text-[44px]">
                {t('Nine projects.', 'Negen projecten.')}{' '}
                <span className="bg-gradient-to-r from-brand-deep to-accent bg-clip-text text-transparent">
                  {t('Shipped, in production.', 'Live en in productie.')}
                </span>
              </h2>
              <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-gray-600">
                {t(
                  'A mix of full-stack platforms, automations, and targeted apps — spanning HR systems for ministries, e-commerce, education, and outreach engines.',
                  'Een mix van full-stack platforms, automatiseringen en gerichte apps — van HR-systemen voor ministeries tot e-commerce, onderwijs en outreach-engines.'
                )}
              </p>
            </div>
            <a
              href="#contact"
              className="text-[14px] font-medium text-ink/80 underline-offset-4 hover:underline"
            >
              {t('Discuss your project →', 'Bespreek je project →')}
            </a>
          </div>
        </Reveal>

        <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((p, i) => (
            <Reveal key={p.title} delay={(i % 3) * 0.06}>
              <SpotlightCard
                className="h-full rounded-2xl"
                color="30, 64, 175"
                intensity={0.08}
              >
                <ProjectCard project={p} />
              </SpotlightCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function ProjectCard({ project }) {
  return (
    <article className="group relative h-full overflow-hidden rounded-2xl border border-rule bg-white shadow-soft transition-all duration-500 hover:-translate-y-1 hover:shadow-card">
      <div
        className={`relative aspect-[16/10] overflow-hidden bg-gradient-to-br ${project.gradient}`}
      >
        <div className="absolute inset-0 transition-transform duration-700 ease-out group-hover:scale-[1.04]">
          <ProjectArtwork kind={project.kind} accent={project.accent} />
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
          <p className="mt-1.5 text-[13.5px] leading-relaxed text-gray-600">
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

/* ==========================================================================
 * Per-project artwork. Each renderer paints inside a 320x200 viewBox.
 * They share a consistent style: an off-white card layered with the project
 * type's signature shape, tinted with the project's accent color.
 * ========================================================================== */
function ProjectArtwork({ kind, accent }) {
  const id = `pa-${kind}`;
  return (
    <svg
      viewBox="0 0 320 200"
      className="h-full w-full"
      preserveAspectRatio="xMidYMid slice"
    >
      <defs>
        <linearGradient id={`${id}-bg`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor={accent} stopOpacity="0.30" />
          <stop offset="1" stopColor={accent} stopOpacity="0.05" />
        </linearGradient>
      </defs>
      <circle cx="248" cy="56" r="62" fill={`url(#${id}-bg)`} />

      {kind === 'cart' && <CartArt accent={accent} />}
      {kind === 'chat' && <ChatArt accent={accent} />}
      {kind === 'chart' && <ChartArt accent={accent} />}
      {kind === 'org' && <OrgArt accent={accent} />}
      {kind === 'flow' && <FlowArt accent={accent} />}
      {kind === 'envelope' && <EnvelopeArt accent={accent} />}
      {kind === 'book' && <BookArt accent={accent} />}
      {kind === 'villa' && <VillaArt accent={accent} />}
      {kind === 'columns' && <ColumnsArt accent={accent} />}
    </svg>
  );
}

/* ─────────────────────────────────────────────────────────────────
 * Individual artworks. Each is intentionally minimal & geometric.
 * ─────────────────────────────────────────────────────────────── */

function CartArt({ accent }) {
  return (
    <g>
      {/* Phone */}
      <rect x="46" y="38" width="76" height="124" rx="11" fill="white" stroke={accent} strokeOpacity="0.45" strokeWidth="1.4" />
      <rect x="54" y="50" width="60" height="34" rx="5" fill={accent} fillOpacity="0.18" />
      <rect x="54" y="92" width="60" height="22" rx="3" fill={accent} fillOpacity="0.32" />
      <rect x="54" y="120" width="40" height="6" rx="2" fill={accent} fillOpacity="0.45" />
      <rect x="54" y="132" width="50" height="6" rx="2" fill={accent} fillOpacity="0.30" />
      {/* Browser */}
      <rect x="146" y="58" width="146" height="100" rx="8" fill="white" stroke={accent} strokeOpacity="0.45" strokeWidth="1.4" />
      <line x1="146" y1="76" x2="292" y2="76" stroke={accent} strokeOpacity="0.25" />
      <circle cx="156" cy="67" r="2" fill={accent} fillOpacity="0.55" />
      <circle cx="164" cy="67" r="2" fill={accent} fillOpacity="0.40" />
      <circle cx="172" cy="67" r="2" fill={accent} fillOpacity="0.25" />
      <rect x="156" y="86" width="58" height="36" rx="4" fill={accent} fillOpacity="0.18" />
      <rect x="222" y="86" width="58" height="36" rx="4" fill={accent} fillOpacity="0.18" />
      <rect x="156" y="130" width="58" height="14" rx="3" fill={accent} fillOpacity="0.30" />
      <rect x="222" y="130" width="58" height="14" rx="3" fill={accent} fillOpacity="0.30" />
      {/* Cart badge */}
      <circle cx="288" cy="40" r="20" fill={accent} />
      <path d="M278 35h12l-1.8 11h-8.4z" fill="none" stroke="white" strokeWidth="1.6" strokeLinejoin="round" />
      <circle cx="282" cy="50" r="1.6" fill="white" />
      <circle cx="288" cy="50" r="1.6" fill="white" />
    </g>
  );
}

function ChatArt({ accent }) {
  return (
    <g>
      {/* Inbound bubble */}
      <path
        d="M50 60 H180 a14 14 0 0 1 14 14 v22 a14 14 0 0 1 -14 14 H92 l-18 14 v-14 H50 a14 14 0 0 1 -14 -14 V74 a14 14 0 0 1 14 -14 z"
        fill="white"
        stroke={accent}
        strokeOpacity="0.4"
        strokeWidth="1.4"
      />
      <rect x="64" y="78" width="100" height="6" rx="2" fill={accent} fillOpacity="0.3" />
      <rect x="64" y="90" width="70" height="6" rx="2" fill={accent} fillOpacity="0.2" />
      {/* Outbound bubble */}
      <path
        d="M270 100 H160 a14 14 0 0 0 -14 14 v22 a14 14 0 0 0 14 14 h88 l18 14 v-14 h4 a14 14 0 0 0 14 -14 V114 a14 14 0 0 0 -14 -14 z"
        fill={accent}
        fillOpacity="0.92"
      />
      <rect x="172" y="120" width="80" height="6" rx="2" fill="white" fillOpacity="0.85" />
      <rect x="172" y="132" width="50" height="6" rx="2" fill="white" fillOpacity="0.6" />
    </g>
  );
}

function ChartArt({ accent }) {
  return (
    <g>
      {/* Card */}
      <rect x="44" y="38" width="232" height="128" rx="12" fill="white" stroke={accent} strokeOpacity="0.4" strokeWidth="1.4" />
      <rect x="60" y="54" width="60" height="6" rx="2" fill={accent} fillOpacity="0.5" />
      <rect x="60" y="64" width="40" height="4" rx="2" fill={accent} fillOpacity="0.25" />
      {/* Bars */}
      <rect x="60" y="118" width="22" height="32" rx="3" fill={accent} fillOpacity="0.35" />
      <rect x="92" y="100" width="22" height="50" rx="3" fill={accent} fillOpacity="0.55" />
      <rect x="124" y="86" width="22" height="64" rx="3" fill={accent} fillOpacity="0.85" />
      <rect x="156" y="106" width="22" height="44" rx="3" fill={accent} fillOpacity="0.45" />
      <rect x="188" y="92" width="22" height="58" rx="3" fill={accent} fillOpacity="0.65" />
      <rect x="220" y="74" width="22" height="76" rx="3" fill={accent} />
      {/* Trend dot + line */}
      <path d="M71 134 L103 122 L135 102 L167 124 L199 110 L231 88" fill="none" stroke={accent} strokeWidth="1.6" strokeLinecap="round" />
      <circle cx="231" cy="88" r="3.5" fill={accent} />
    </g>
  );
}

function OrgArt({ accent }) {
  return (
    <g>
      {/* Top node */}
      <rect x="136" y="38" width="48" height="22" rx="5" fill={accent} fillOpacity="0.85" />
      {/* Connectors */}
      <path d="M160 60 V78 M88 78 H232 M88 78 V96 M160 78 V96 M232 78 V96" stroke={accent} strokeOpacity="0.4" strokeWidth="1.4" />
      {/* Mid nodes */}
      <rect x="64" y="96" width="48" height="22" rx="5" fill="white" stroke={accent} strokeOpacity="0.55" strokeWidth="1.4" />
      <rect x="136" y="96" width="48" height="22" rx="5" fill="white" stroke={accent} strokeOpacity="0.55" strokeWidth="1.4" />
      <rect x="208" y="96" width="48" height="22" rx="5" fill="white" stroke={accent} strokeOpacity="0.55" strokeWidth="1.4" />
      {/* Connectors to bottom */}
      <path d="M88 118 V134 M160 118 V134 M232 118 V134" stroke={accent} strokeOpacity="0.3" strokeWidth="1.4" />
      {/* Avatars */}
      <circle cx="88" cy="148" r="10" fill={accent} fillOpacity="0.55" />
      <circle cx="160" cy="148" r="10" fill={accent} fillOpacity="0.55" />
      <circle cx="232" cy="148" r="10" fill={accent} fillOpacity="0.55" />
    </g>
  );
}

function FlowArt({ accent }) {
  return (
    <g>
      {/* Five connected nodes — Sheets → demo → email → followup → wa */}
      <circle cx="46" cy="100" r="14" fill={accent} fillOpacity="0.85" />
      <path d="M60 100 H100" stroke={accent} strokeOpacity="0.4" strokeWidth="1.6" strokeDasharray="3 3" />
      <rect x="100" y="86" width="52" height="28" rx="6" fill="white" stroke={accent} strokeOpacity="0.55" strokeWidth="1.4" />
      <path d="M152 100 H180" stroke={accent} strokeOpacity="0.4" strokeWidth="1.6" strokeDasharray="3 3" />
      <rect x="180" y="74" width="52" height="28" rx="6" fill="white" stroke={accent} strokeOpacity="0.55" strokeWidth="1.4" />
      <rect x="180" y="106" width="52" height="28" rx="6" fill="white" stroke={accent} strokeOpacity="0.55" strokeWidth="1.4" />
      <path d="M232 88 H260" stroke={accent} strokeOpacity="0.4" strokeWidth="1.6" strokeDasharray="3 3" />
      <path d="M232 120 H260" stroke={accent} strokeOpacity="0.4" strokeWidth="1.6" strokeDasharray="3 3" />
      <circle cx="274" cy="88" r="14" fill={accent} fillOpacity="0.55" />
      <circle cx="274" cy="120" r="14" fill={accent} fillOpacity="0.55" />
      {/* Sparkle on the central node — the AI step */}
      <path d="M126 92 l3 6 l6 3 l-6 3 l-3 6 l-3 -6 l-6 -3 l6 -3 z" fill={accent} fillOpacity="0.85" />
    </g>
  );
}

function EnvelopeArt({ accent }) {
  return (
    <g>
      {/* Stack: 3 envelopes */}
      <rect x="80" y="98" width="180" height="60" rx="6" fill="white" stroke={accent} strokeOpacity="0.35" strokeWidth="1.4" />
      <rect x="74" y="80" width="180" height="60" rx="6" fill="white" stroke={accent} strokeOpacity="0.5" strokeWidth="1.4" />
      <rect x="68" y="62" width="180" height="60" rx="6" fill="white" stroke={accent} strokeOpacity="0.7" strokeWidth="1.4" />
      <path d="M68 62 L158 100 L248 62" stroke={accent} strokeWidth="1.6" fill="none" strokeLinejoin="round" />
      {/* Send-arrow flying out */}
      <path d="M232 28 L286 50 L256 60 L260 84 L232 28 z" fill={accent} fillOpacity="0.9" />
    </g>
  );
}

function BookArt({ accent }) {
  return (
    <g>
      {/* Open book */}
      <path d="M50 56 L160 70 V160 L50 144 z" fill="white" stroke={accent} strokeOpacity="0.55" strokeWidth="1.4" />
      <path d="M270 56 L160 70 V160 L270 144 z" fill="white" stroke={accent} strokeOpacity="0.55" strokeWidth="1.4" />
      {/* Spine */}
      <path d="M160 70 V160" stroke={accent} strokeOpacity="0.55" strokeWidth="1.4" />
      {/* Lines */}
      <path d="M70 86 L150 96 M70 100 L140 110 M70 114 L150 124" stroke={accent} strokeOpacity="0.3" strokeWidth="1.2" />
      <path d="M250 86 L170 96 M250 100 L180 110 M250 114 L170 124" stroke={accent} strokeOpacity="0.3" strokeWidth="1.2" />
      {/* Mortarboard */}
      <path d="M160 32 L210 46 L160 60 L110 46 z" fill={accent} fillOpacity="0.85" />
      <path d="M160 60 V70" stroke={accent} strokeOpacity="0.7" strokeWidth="1.4" />
      <circle cx="160" cy="74" r="2.5" fill={accent} />
    </g>
  );
}

function VillaArt({ accent }) {
  return (
    <g>
      {/* Sun */}
      <circle cx="248" cy="56" r="22" fill={accent} fillOpacity="0.5" />
      {/* Villa */}
      <path d="M70 120 L130 76 L190 120 V160 H70 z" fill="white" stroke={accent} strokeOpacity="0.55" strokeWidth="1.4" />
      <rect x="98" y="130" width="20" height="30" fill={accent} fillOpacity="0.35" />
      <rect x="142" y="124" width="22" height="14" fill={accent} fillOpacity="0.30" />
      <path d="M70 120 L130 76 L190 120" fill={accent} fillOpacity="0.3" />
      {/* Palm */}
      <path d="M250 160 V112" stroke={accent} strokeOpacity="0.7" strokeWidth="2.4" strokeLinecap="round" />
      <path d="M250 112 q-22 -16 -36 -8 M250 112 q22 -16 36 -8 M250 112 q-12 -22 -28 -22 M250 112 q12 -22 28 -22 M250 112 q-2 -24 -4 -28" fill="none" stroke={accent} strokeOpacity="0.7" strokeWidth="2.4" strokeLinecap="round" />
      {/* Ground */}
      <line x1="40" y1="160" x2="290" y2="160" stroke={accent} strokeOpacity="0.4" strokeWidth="1.4" />
      {/* Wave */}
      <path d="M40 174 q14 -8 28 0 t28 0 t28 0 t28 0 t28 0 t28 0 t28 0 t28 0" stroke={accent} strokeOpacity="0.4" strokeWidth="1.4" fill="none" />
    </g>
  );
}

function ColumnsArt({ accent }) {
  return (
    <g>
      {/* Pediment */}
      <path d="M70 70 L160 38 L250 70 z" fill={accent} fillOpacity="0.85" />
      <rect x="62" y="70" width="196" height="10" fill={accent} fillOpacity="0.7" />
      {/* Columns */}
      <rect x="80" y="84" width="14" height="64" rx="2" fill="white" stroke={accent} strokeOpacity="0.55" strokeWidth="1.2" />
      <rect x="110" y="84" width="14" height="64" rx="2" fill="white" stroke={accent} strokeOpacity="0.55" strokeWidth="1.2" />
      <rect x="140" y="84" width="14" height="64" rx="2" fill="white" stroke={accent} strokeOpacity="0.55" strokeWidth="1.2" />
      <rect x="170" y="84" width="14" height="64" rx="2" fill="white" stroke={accent} strokeOpacity="0.55" strokeWidth="1.2" />
      <rect x="200" y="84" width="14" height="64" rx="2" fill="white" stroke={accent} strokeOpacity="0.55" strokeWidth="1.2" />
      <rect x="230" y="84" width="14" height="64" rx="2" fill="white" stroke={accent} strokeOpacity="0.55" strokeWidth="1.2" />
      {/* Base */}
      <rect x="62" y="148" width="196" height="10" fill={accent} fillOpacity="0.7" />
      <rect x="50" y="158" width="220" height="6" fill={accent} fillOpacity="0.55" />
    </g>
  );
}
