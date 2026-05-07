'use client';

import { useLang } from '@/lib/i18n';

/**
 * LanguageSwitcher — compact globe icon + EN/NL pill toggle.
 * Reads/writes via the LanguageProvider (`useLang` hook).
 */
export default function LanguageSwitcher({ compact = false }) {
  const { lang, setLang } = useLang();

  return (
    <div
      role="group"
      aria-label="Language"
      className={`inline-flex items-center gap-1.5 rounded-full border border-rule bg-white/60 px-1.5 py-1 backdrop-blur-sm ${
        compact ? '' : ''
      }`}
    >
      <GlobeIcon />
      <button
        type="button"
        onClick={() => setLang('en')}
        aria-pressed={lang === 'en'}
        className={`rounded-full px-2 py-0.5 text-[11px] font-semibold uppercase tracking-[0.12em] transition-colors ${
          lang === 'en'
            ? 'bg-brand text-white shadow-[0_4px_12px_-4px_rgba(30,64,175,0.5)]'
            : 'text-gray-500 hover:text-ink'
        }`}
      >
        EN
      </button>
      <button
        type="button"
        onClick={() => setLang('nl')}
        aria-pressed={lang === 'nl'}
        className={`rounded-full px-2 py-0.5 text-[11px] font-semibold uppercase tracking-[0.12em] transition-colors ${
          lang === 'nl'
            ? 'bg-brand text-white shadow-[0_4px_12px_-4px_rgba(30,64,175,0.5)]'
            : 'text-gray-500 hover:text-ink'
        }`}
      >
        NL
      </button>
    </div>
  );
}

function GlobeIcon() {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 18 18"
      fill="none"
      stroke="#6B7280"
      strokeWidth="1.4"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
      className="ml-0.5"
    >
      <circle cx="9" cy="9" r="6.5" />
      <path d="M2.5 9h13" />
      <path d="M9 2.5c2 2.2 3 4.5 3 6.5s-1 4.3-3 6.5c-2-2.2-3-4.5-3-6.5s1-4.3 3-6.5z" />
    </svg>
  );
}
