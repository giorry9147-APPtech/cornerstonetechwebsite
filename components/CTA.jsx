'use client';

import Reveal from './Reveal';
import SectionEyebrow from './SectionEyebrow';
import { useLang } from '@/lib/i18n';

export default function CTA() {
  const { t } = useLang();
  return (
    <section id="contact" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <Reveal>
          <div className="relative overflow-hidden rounded-3xl border border-rule bg-canvas px-8 py-16 sm:px-14 sm:py-20">
            {/* Soft accent glow */}
            <div
              aria-hidden
              className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full bg-brand/15 blur-3xl"
            />
            <div
              aria-hidden
              className="pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-accent/12 blur-3xl"
            />

            <div className="relative grid items-center gap-10 text-center lg:grid-cols-12 lg:text-left">
              <div className="lg:col-span-8">
                <div className="inline-flex">
                  <SectionEyebrow color="accent">
                    {t("Let's build", 'Laten we bouwen')}
                  </SectionEyebrow>
                </div>
                <h2 className="mt-3 text-[36px] font-semibold leading-[1.05] tracking-tightest text-ink sm:text-[52px]">
                  {t('Ready to build something', 'Klaar om iets')}{' '}
                  <span className="bg-gradient-to-r from-brand-deep via-brand to-accent bg-clip-text text-transparent">
                    {t('powerful?', 'krachtigs te bouwen?')}
                  </span>
                </h2>
                <p className="mx-auto mt-4 max-w-xl text-[16px] leading-relaxed text-gray-600 lg:mx-0">
                  {t(
                    "Tell us what you're trying to ship. We'll come back within one business day with a clear path forward.",
                    'Vertel ons wat je wil opleveren. Binnen één werkdag komen we bij je terug met een helder plan.'
                  )}
                </p>
              </div>

              <div className="flex flex-wrap items-center justify-center gap-3 lg:col-span-4 lg:justify-end">
                <a
                  href="mailto:info@cornerstonetech.nl"
                  className="group inline-flex items-center gap-2 rounded-full bg-brand px-6 py-3.5 text-[14px] font-medium text-white shadow-soft transition-all hover:-translate-y-0.5 hover:bg-brand-deep hover:shadow-[0_14px_36px_-12px_rgba(30,64,175,0.55)]"
                >
                  {t('Contact Us', 'Neem contact op')}
                  <svg
                    width="14"
                    height="14"
                    viewBox="0 0 14 14"
                    fill="none"
                    className="transition-transform group-hover:translate-x-0.5"
                  >
                    <path
                      d="M2 7h10M8 3l4 4-4 4"
                      stroke="currentColor"
                      strokeWidth="1.6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </a>
                <a
                  href="#projects"
                  className="inline-flex items-center gap-2 rounded-full border border-rule bg-white px-6 py-3.5 text-[14px] font-medium text-ink transition-colors hover:border-ink/30"
                >
                  {t('See work', 'Bekijk werk')}
                </a>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
