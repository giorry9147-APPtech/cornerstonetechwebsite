'use client';

import { useState } from 'react';
import Reveal from './Reveal';
import SectionEyebrow from './SectionEyebrow';
import { useLang } from '@/lib/i18n';

/**
 * BuildWithUs — premium "tell us your idea" section.
 * Left:  pitch with two offerings (build my app / build my automation)
 * Right: contact form that POSTs to /api/contact
 */
export default function BuildWithUs() {
  const { t } = useLang();
  return (
    <section id="build" className="relative overflow-hidden py-24 sm:py-32">
      {/* Subtle backdrop */}
      <div
        aria-hidden
        className="pointer-events-none absolute -top-32 right-0 -z-10 h-[420px] w-[520px] rounded-full bg-brand/5 blur-3xl"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -bottom-40 left-0 -z-10 h-[420px] w-[520px] rounded-full bg-accent/5 blur-3xl"
      />

      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-14">
          {/* LEFT — pitch */}
          <div className="lg:col-span-5">
            <Reveal>
              <SectionEyebrow color="accent">
                {t('From idea to production', 'Van idee tot productie')}
              </SectionEyebrow>
              <h2 className="mt-3 text-[34px] font-semibold leading-[1.08] tracking-tightest text-ink sm:text-[44px]">
                {t('Have an idea?', 'Heb je een idee?')}{' '}
                <span className="bg-gradient-to-r from-brand-deep to-accent bg-clip-text text-transparent">
                  {t("We'll build it.", 'Wij bouwen het.')}
                </span>
              </h2>
              <p className="mt-5 max-w-md text-[16px] leading-relaxed text-gray-600">
                {t(
                  "Tell us what you're trying to ship. We'll come back within one business day with a clear path forward.",
                  'Vertel ons wat je wil opleveren. Binnen één werkdag komen we bij je terug met een helder plan.'
                )}
              </p>

              <ul className="mt-9 space-y-5">
                <Offering
                  title={t(
                    "Explain the idea — we'll build your app.",
                    'Leg het idee uit — wij bouwen jouw app.'
                  )}
                  desc={t(
                    'Polished, scalable, production-ready software. From first sketch to launch.',
                    'Verzorgde, schaalbare, productie-klare software. Van eerste schets tot lancering.'
                  )}
                  icon={
                    <>
                      <rect x="3" y="4" width="18" height="14" rx="2" />
                      <path d="M3 9h18" />
                      <circle cx="6" cy="6.5" r="0.6" fill="currentColor" stroke="none" />
                      <rect x="6" y="11.5" width="5" height="2.5" rx="0.5" />
                      <rect x="13" y="11.5" width="5" height="2.5" rx="0.5" />
                    </>
                  }
                />
                <Offering
                  title={t(
                    "Explain your automation — we'll build it to last.",
                    "Leg je automatisering uit — wij bouwen 'm voor de lange termijn."
                  )}
                  desc={t(
                    'Cold email engines, WhatsApp bots, agentic Claude pipelines. Quietly running for years.',
                    'Cold email engines, WhatsApp bots, agentic Claude pipelines. Jaren stilletjes draaiend.'
                  )}
                  icon={
                    <>
                      <path d="M13 2L4 14h7l-1 8 9-12h-7l1-8z" />
                    </>
                  }
                />
              </ul>
            </Reveal>
          </div>

          {/* RIGHT — form */}
          <div className="lg:col-span-7">
            <Reveal delay={0.15}>
              <ContactForm />
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ─────────────────────────────────────────────────────────── */

function Offering({ title, desc, icon }) {
  return (
    <li className="flex items-start gap-4">
      <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-rule bg-canvas">
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="#1E3A8A"
          strokeWidth="1.5"
          strokeLinejoin="round"
          className="h-5 w-5"
        >
          {icon}
        </svg>
      </span>
      <div>
        <p className="text-[15px] font-semibold tracking-tight text-ink">{title}</p>
        <p className="mt-1 text-[13.5px] leading-relaxed text-gray-600">{desc}</p>
      </div>
    </li>
  );
}

/* ─────────────────────────────────────────────────────────── */

function ContactForm() {
  const { t } = useLang();

  // Project types — moved inside component so labels/placeholders translate.
  const KINDS = [
    {
      value: 'website',
      label: t('Website', 'Website'),
      fieldLabel: t('Tell us about the site', 'Vertel ons over de site'),
      placeholder: t(
        'What kind of site is it — marketing, content, e-commerce? Who is it for, and what should it do?',
        'Wat voor site is het — marketing, content, e-commerce? Voor wie is het, en wat moet het kunnen?'
      ),
    },
    {
      value: 'web-app',
      label: t('Web app', 'Webapp'),
      fieldLabel: t('Explain your idea', 'Leg je idee uit'),
      placeholder: t(
        'What are you trying to ship? What does it need to do, and who uses it?',
        'Wat wil je opleveren? Wat moet het kunnen, en wie gebruikt het?'
      ),
    },
    {
      value: 'mobile-app',
      label: t('Mobile app', 'Mobiele app'),
      fieldLabel: t('Explain your idea', 'Leg je idee uit'),
      placeholder: t(
        'iOS, Android, or both? What are the core flows? Any offline needs or integrations?',
        'iOS, Android, of beide? Wat zijn de kernflows? Offline-behoeften of integraties?'
      ),
    },
    {
      value: 'automation',
      label: t('Automation', 'Automatisering'),
      fieldLabel: t('Explain your automation', 'Leg je automatisering uit'),
      placeholder: t(
        "What process do you want automated? What's the trigger, what's the outcome?",
        'Welk proces wil je automatiseren? Wat is de trigger en wat de uitkomst?'
      ),
    },
  ];

  // Multi-select: kinds is an array. At least one must stay selected.
  const [kinds, setKinds] = useState(['web-app']);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [website, setWebsite] = useState(''); // honeypot
  const [status, setStatus] = useState('idle'); // 'idle' | 'sending' | 'success' | 'error'
  const [errorMsg, setErrorMsg] = useState('');

  const toggleKind = (value) => {
    setKinds((prev) => {
      if (prev.includes(value)) {
        if (prev.length === 1) return prev;
        return prev.filter((k) => k !== value);
      }
      return [...prev, value];
    });
  };

  const primary = KINDS.find((k) => kinds.includes(k.value)) ?? KINDS[1];

  const onSubmit = async (e) => {
    e.preventDefault();
    if (status === 'sending') return;

    if (!name.trim() || !email.trim() || !message.trim()) {
      setStatus('error');
      setErrorMsg(t('Please fill in all fields.', 'Vul alle velden in alsjeblieft.'));
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setStatus('error');
      setErrorMsg(
        t('Please enter a valid email address.', 'Voer een geldig email-adres in.')
      );
      return;
    }
    if (message.trim().length < 10) {
      setStatus('error');
      setErrorMsg(
        t(
          'A few more words please — at least 10 characters.',
          'Een paar woorden meer graag — minimaal 10 karakters.'
        )
      );
      return;
    }

    setStatus('sending');
    setErrorMsg('');

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, kinds, message, website }),
      });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.error || t('Something went wrong.', 'Er ging iets mis.'));
      }
      setStatus('success');
    } catch (err) {
      setStatus('error');
      setErrorMsg(
        err.message || t('Could not send. Please try again.', 'Versturen mislukt. Probeer opnieuw.')
      );
    }
  };

  if (status === 'success') return <SuccessState />;

  return (
    <form
      onSubmit={onSubmit}
      noValidate
      className="relative overflow-hidden rounded-2xl border border-rule bg-white p-6 shadow-soft sm:p-8"
    >
      {/* Soft brand glow corners */}
      <div
        aria-hidden
        className="pointer-events-none absolute -top-16 -left-16 h-44 w-44 rounded-full bg-brand/10 blur-3xl"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -bottom-16 -right-16 h-44 w-44 rounded-full bg-accent/10 blur-3xl"
      />

      {/* Honeypot — hidden from real users, bots will fill it */}
      <div
        aria-hidden
        style={{ position: 'absolute', left: '-9999px', top: 0, width: 1, height: 1, overflow: 'hidden' }}
      >
        <label>
          Website
          <input
            type="text"
            tabIndex={-1}
            autoComplete="off"
            value={website}
            onChange={(e) => setWebsite(e.target.value)}
          />
        </label>
      </div>

      <div className="relative grid gap-5 sm:grid-cols-2">
        <Field label={t('Name', 'Naam')}>
          <Input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder={t('Jane Doe', 'Jan Jansen')}
            autoComplete="name"
            required
          />
        </Field>
        <Field label={t('Email', 'Email')}>
          <Input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="jane@company.com"
            autoComplete="email"
            required
          />
        </Field>
      </div>

      <div className="relative mt-5">
        <p className="mb-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-gray-500">
          {t('What are we building', 'Wat bouwen we')}{' '}
          <span className="font-normal text-gray-400 normal-case tracking-normal">
            ({t('pick one or more', 'kies één of meer')})
          </span>
        </p>
        <div className="flex flex-wrap gap-2">
          {KINDS.map((k) => (
            <KindToggle
              key={k.value}
              active={kinds.includes(k.value)}
              onClick={() => toggleKind(k.value)}
            >
              {k.label}
            </KindToggle>
          ))}
        </div>
      </div>

      <div className="relative mt-5">
        <Field label={primary.fieldLabel}>
          <textarea
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            rows={5}
            required
            placeholder={primary.placeholder}
            className="w-full resize-y rounded-xl border border-rule bg-white px-4 py-3 text-[14px] text-ink placeholder-gray-400 transition-colors focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/15"
          />
        </Field>
      </div>

      {status === 'error' && errorMsg && (
        <p
          role="alert"
          className="relative mt-4 rounded-lg bg-red-50 px-3 py-2 text-[13px] text-red-700"
        >
          {errorMsg}
        </p>
      )}

      <div className="relative mt-6 flex flex-col items-stretch gap-3 sm:flex-row sm:items-center sm:justify-between">
        <button
          type="submit"
          disabled={status === 'sending'}
          className="group inline-flex items-center justify-center gap-2 rounded-full bg-brand px-6 py-3.5 text-[14px] font-medium text-white shadow-soft transition-all hover:-translate-y-0.5 hover:bg-brand-deep hover:shadow-[0_14px_36px_-12px_rgba(30,64,175,0.55)] disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:translate-y-0 disabled:hover:shadow-soft"
        >
          {status === 'sending' ? (
            <>
              <Spinner /> {t('Sending…', 'Versturen…')}
            </>
          ) : (
            <>
              {t('Send your idea', 'Stuur je idee')}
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
            </>
          )}
        </button>
        <p className="text-[12px] text-gray-500 sm:text-right">
          {t(
            'Reply within 1 business day · No upsells',
            'Reactie binnen 1 werkdag · Geen drip campagnes'
          )}
        </p>
      </div>
    </form>
  );
}

/* ─────────────────────────────────────────────────────────── */

function Field({ label, children }) {
  return (
    <label className="block">
      <span className="mb-2 block text-[10px] font-semibold uppercase tracking-[0.18em] text-gray-500">
        {label}
      </span>
      {children}
    </label>
  );
}

function Input({ className = '', ...rest }) {
  return (
    <input
      {...rest}
      className={`w-full rounded-xl border border-rule bg-white px-4 py-3 text-[14px] text-ink placeholder-gray-400 transition-colors focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/15 ${className}`}
    />
  );
}

function KindToggle({ active, onClick, children }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`rounded-full border px-4 py-2 text-[13px] font-medium transition-all ${
        active
          ? 'border-brand bg-brand text-white shadow-[0_8px_22px_-10px_rgba(30,64,175,0.55)]'
          : 'border-rule bg-white text-gray-600 hover:border-brand/40 hover:text-ink'
      }`}
    >
      {children}
    </button>
  );
}

function Spinner() {
  return (
    <svg
      className="h-4 w-4 animate-spin"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden
    >
      <circle
        cx="12"
        cy="12"
        r="10"
        stroke="currentColor"
        strokeOpacity="0.25"
        strokeWidth="3"
      />
      <path
        d="M12 2a10 10 0 0 1 10 10"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
      />
    </svg>
  );
}

function SuccessState() {
  const { t } = useLang();
  return (
    <div className="relative overflow-hidden rounded-2xl border border-rule bg-white p-12 text-center shadow-soft sm:p-16">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-accent to-transparent"
      />
      <div className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-accent/15">
        <svg
          viewBox="0 0 24 24"
          fill="none"
          className="h-7 w-7 text-accent-deep"
        >
          <path
            d="M5 12l4 4 10-10"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>
      <h3 className="mt-6 text-[22px] font-semibold tracking-tight text-ink">
        {t('Thanks — we got it.', 'Bedankt — we hebben het binnen.')}
      </h3>
      <p className="mt-3 text-[14px] leading-relaxed text-gray-600">
        {t(
          "We'll come back to you within one business day with a clear path forward.",
          'We komen binnen één werkdag bij je terug met een helder plan.'
        )}
      </p>
    </div>
  );
}
