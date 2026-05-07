'use client';

import BrandMark from './BrandMark';
import { useLang } from '@/lib/i18n';

export default function Footer() {
  const { t } = useLang();

  const groups = [
    {
      title: t('Services', 'Diensten'),
      links: [
        { label: t('Web Development', 'Webontwikkeling'), href: '#services' },
        { label: t('Automation', 'Automatisering'), href: '#services' },
        { label: t('API & Backend', 'API & Backend'), href: '#services' },
        { label: t('UI/UX Design', 'UI/UX Design'), href: '#services' },
      ],
    },
    {
      title: t('Studio', 'Studio'),
      links: [
        { label: t('About', 'Over ons'), href: '#about' },
        { label: t('Projects', 'Projecten'), href: '#projects' },
        { label: t('Contact', 'Contact'), href: '#contact' },
      ],
    },
    {
      title: t('Connect', 'Contact'),
      links: [
        { label: 'info@cornerstonetech.nl', href: 'mailto:info@cornerstonetech.nl' },
        { label: 'LinkedIn', href: '#' },
        { label: 'GitHub', href: '#' },
      ],
    },
  ];

  return (
    <footer className="border-t border-rule bg-white">
      <div className="mx-auto max-w-7xl px-6 py-16 lg:px-10">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="flex items-center gap-2.5">
              <BrandMark size={48} />
              <span className="text-[13px] font-bold uppercase tracking-[0.18em] text-ink">
                <span className="text-brand-deep">CORNERSTONE</span>{' '}
                <span className="text-accent">TECH</span>
              </span>
            </div>
            <p className="mt-4 max-w-sm text-[14px] leading-relaxed text-gray-600">
              {t(
                'Software, automations, and digital systems engineered to last.',
                'Software, automatiseringen en digitale systemen, gebouwd om te blijven.'
              )}
            </p>
            <p className="mt-6 inline-flex items-center gap-2 text-[12px] font-semibold uppercase tracking-[0.22em] text-brand-deep">
              <span className="inline-block h-1 w-1 rounded-full bg-accent" />
              {t('Built to last', 'Gebouwd om te blijven')}
            </p>
          </div>

          <div className="grid grid-cols-3 gap-8 lg:col-span-7">
            {groups.map((g) => (
              <div key={g.title}>
                <h4 className="text-[12px] font-semibold uppercase tracking-[0.18em] text-ink">
                  {g.title}
                </h4>
                <ul className="mt-4 space-y-2.5">
                  {g.links.map((l) => (
                    <li key={l.label}>
                      <a
                        href={l.href}
                        className="text-[14px] text-gray-600 transition-colors hover:text-ink"
                      >
                        {l.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-rule pt-6 text-[12.5px] text-gray-500 sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} Cornerstone Tech.{' '}
            {t('All rights reserved.', 'Alle rechten voorbehouden.')}
          </p>
          <div className="flex items-center gap-6">
            <a href="#" className="hover:text-ink">
              {t('Privacy', 'Privacy')}
            </a>
            <a href="#" className="hover:text-ink">
              {t('Terms', 'Voorwaarden')}
            </a>
            <a href="#" className="hover:text-ink">
              {t('Security', 'Beveiliging')}
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
