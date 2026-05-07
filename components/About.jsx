'use client';

import Reveal from './Reveal';
import SectionEyebrow from './SectionEyebrow';
import { useLang } from '@/lib/i18n';

export default function About() {
  const { t } = useLang();

  const pillars = [
    {
      title: t('Reliability', 'Betrouwbaarheid'),
      desc: t(
        'We ship systems we would happily own at 3am. Boring tech, predictable behaviour, honest tradeoffs.',
        "We leveren systemen die we zelf graag zouden bezitten om 3 uur 's nachts. Saaie tech, voorspelbaar gedrag, eerlijke afwegingen."
      ),
    },
    {
      title: t('Structure', 'Structuur'),
      desc: t(
        'Clear contracts, layered architecture, and documentation that survives the next refactor.',
        'Heldere contracten, gelaagde architectuur, en documentatie die de volgende refactor overleeft.'
      ),
    },
    {
      title: t('Scalability', 'Schaalbaarheid'),
      desc: t(
        'Built for the load you have today and the one you will have in two years — without rewrites.',
        'Gebouwd voor de load van vandaag én die van over twee jaar — zonder herontwerp.'
      ),
    },
  ];

  return (
    <section id="about" className="relative py-24 sm:py-32">
      <div className="mx-auto grid max-w-7xl gap-14 px-6 lg:grid-cols-12 lg:gap-12 lg:px-10">
        {/* LEFT — story + founder card */}
        <div className="lg:col-span-6">
          <Reveal>
            <div className="text-center sm:text-left">
              <div className="inline-flex">
                <SectionEyebrow>{t('About', 'Over ons')}</SectionEyebrow>
              </div>
              <h2 className="mt-3 text-[34px] font-semibold leading-[1.08] tracking-tightest text-ink sm:text-[44px]">
                {t('Engineering rigor,', 'Engineering-discipline,')}{' '}
                <span className="bg-gradient-to-r from-brand-deep to-accent bg-clip-text text-transparent">
                  {t('applied to software.', 'toegepast op software.')}
                </span>
              </h2>
            </div>

            <p className="mt-6 text-[16px] leading-relaxed text-gray-600">
              {t(
                <>
                  I'm <span className="font-medium text-ink">Giorgio Simson</span>,
                  founder of Cornerstone Tech — a software studio based in Delft
                  that helps businesses grow with modern websites, web applications,
                  and smart automations.
                </>,
                <>
                  Ik ben <span className="font-medium text-ink">Giorgio Simson</span>,
                  oprichter van Cornerstone Tech — een softwarestudio in Delft die
                  bedrijven helpt groeien met moderne websites, webapps en slimme
                  automatiseringen.
                </>
              )}
            </p>
            <p className="mt-4 text-[16px] leading-relaxed text-gray-600">
              {t(
                'My passion is building digital solutions that look polished and actually deliver results. From professional company sites and custom dashboards to automations for email, WhatsApp, and customer workflows — I focus on systems that are efficient, scalable, and easy to live with.',
                'Mijn passie is digitale oplossingen bouwen die er strak uitzien én resultaat opleveren. Van professionele bedrijfssites en custom dashboards tot automatiseringen voor email, WhatsApp en klantflows — ik focus op systemen die efficiënt, schaalbaar en prettig in gebruik zijn.'
              )}
            </p>
            <p className="mt-4 text-[16px] leading-relaxed text-gray-600">
              {t(
                <>
                  My background is in{' '}
                  <span className="font-medium text-ink">Aeronautical Engineering</span>,
                  with hands-on experience on satellite systems and software
                  integration as part of the{' '}
                  <span className="font-medium text-ink">InhollandSat-1</span>{' '}
                  project. That technical foundation shapes how I work:
                  structured, strong fundamentals first, attention to detail
                  throughout.
                </>,
                <>
                  Mijn achtergrond is{' '}
                  <span className="font-medium text-ink">Aeronautical Engineering</span>,
                  met hands-on ervaring aan satellietsystemen en software-integratie
                  binnen het{' '}
                  <span className="font-medium text-ink">InhollandSat-1</span>{' '}
                  project. Die technische basis bepaalt hoe ik werk: gestructureerd,
                  eerst sterke fundamenten, oog voor detail door het hele traject heen.
                </>
              )}
            </p>
            <p className="mt-4 text-[16px] leading-relaxed text-gray-600">
              {t(
                "At Cornerstone Tech, it's about trust, quality, and a strong foundation. We build digital solutions that work today and are ready for tomorrow.",
                'Bij Cornerstone Tech draait het om vertrouwen, kwaliteit en een sterke basis. We bouwen digitale oplossingen die vandaag werken én klaar zijn voor morgen.'
              )}
            </p>
          </Reveal>

          <Reveal delay={0.15}>
            <FounderCard />
          </Reveal>
        </div>

        {/* RIGHT — pillars + slogan */}
        <div className="lg:col-span-6">
          <div className="grid gap-4 sm:grid-cols-3">
            {pillars.map((p, i) => (
              <Reveal key={p.title} delay={i * 0.08}>
                <div className="h-full rounded-2xl border border-rule bg-white p-6 shadow-soft transition-all hover:-translate-y-1 hover:shadow-card">
                  <span className="inline-flex h-7 items-center rounded-full bg-canvas px-2.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-brand-deep">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <h3 className="mt-4 text-[17px] font-semibold tracking-tight text-ink">
                    {p.title}
                  </h3>
                  <p className="mt-2 text-[14px] leading-relaxed text-gray-600">
                    {p.desc}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.25}>
            <SloganCard />
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ──────────────────────────────────────────────────────────────────
 * Founder card — name, role, location, background pills
 * ──────────────────────────────────────────────────────────────── */
function FounderCard() {
  const { t } = useLang();
  return (
    <div className="mt-8 overflow-hidden rounded-2xl border border-rule bg-white shadow-soft">
      {/* Top: avatar + name */}
      <div className="flex items-center gap-4 p-5 sm:p-6">
        <span
          aria-hidden
          className="grid h-14 w-14 shrink-0 place-items-center rounded-full bg-gradient-to-br from-brand-deep via-brand to-accent text-[15px] font-bold tracking-wide text-white shadow-soft"
        >
          GS
        </span>
        <div>
          <p className="text-[15.5px] font-semibold tracking-tight text-ink">
            Giorgio Simson
          </p>
          <p className="mt-0.5 text-[13px] text-gray-600">
            {t('Founder · Engineer', 'Oprichter · Engineer')}
          </p>
        </div>
      </div>

      {/* Bottom: detail rows */}
      <div className="border-t border-rule bg-canvas px-5 py-4 sm:px-6">
        <ul className="grid gap-2.5 text-[13px] text-gray-700 sm:grid-cols-1">
          <DetailRow
            icon={
              <>
                <path d="M12 21s-7-6.5-7-12a7 7 0 1 1 14 0c0 5.5-7 12-7 12z" />
                <circle cx="12" cy="9" r="2.4" />
              </>
            }
          >
            {t('Delft, Netherlands', 'Delft, Nederland')}
          </DetailRow>
          <DetailRow
            icon={
              <>
                <path d="M3 9l9-4 9 4-9 4-9-4z" />
                <path d="M7 11.5v3c0 1.5 2.5 3 5 3s5-1.5 5-3v-3" />
                <path d="M21 9v5" strokeLinecap="round" />
              </>
            }
          >
            Aeronautical Engineering
          </DetailRow>
          <DetailRow
            icon={
              <>
                <path d="M5 19l-2-2 4-4 2 2-4 4z" />
                <path d="M9 15l6-6" strokeLinecap="round" />
                <path d="M14 4l6 6-3 3-6-6 3-3z" />
                <circle cx="17" cy="7" r="0.8" fill="currentColor" stroke="none" />
              </>
            }
          >
            {t('InhollandSat-1 contributor', 'InhollandSat-1 contributor')}
          </DetailRow>
        </ul>
      </div>
    </div>
  );
}

function DetailRow({ icon, children }) {
  return (
    <li className="flex items-center gap-3">
      <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full border border-rule bg-white">
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="#1E3A8A"
          strokeWidth="1.5"
          strokeLinejoin="round"
          className="h-3.5 w-3.5"
        >
          {icon}
        </svg>
      </span>
      <span>{children}</span>
    </li>
  );
}

/* ──────────────────────────────────────────────────────────────────
 * Slogan callout — featured tagline
 * ──────────────────────────────────────────────────────────────── */
function SloganCard() {
  const { t } = useLang();
  return (
    <figure className="relative mt-6 overflow-hidden rounded-2xl border border-rule bg-canvas p-7 sm:p-9">
      {/* Soft brand glow */}
      <div
        aria-hidden
        className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-brand/15 blur-3xl"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -bottom-20 -left-20 h-48 w-48 rounded-full bg-accent/15 blur-3xl"
      />

      <span
        aria-hidden
        className="relative block font-serif text-[56px] leading-none text-brand-deep/35 sm:text-[64px]"
      >
        “
      </span>
      <blockquote className="relative -mt-3 text-[22px] font-semibold leading-[1.15] tracking-tight text-ink sm:text-[26px]">
        {t('Built on a', 'Gebouwd op een')}{' '}
        <span className="bg-gradient-to-r from-brand-deep to-accent bg-clip-text text-transparent">
          {t('strong foundation', 'sterke basis')}
        </span>
        .
      </blockquote>
      <figcaption className="relative mt-5 flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.22em] text-brand-deep">
        <span className="h-px w-8 bg-gradient-to-r from-brand to-accent" />
        Cornerstone Tech
      </figcaption>
    </figure>
  );
}
