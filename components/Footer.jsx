'use client';

import BrandMark from './BrandMark';

const groups = [
  {
    title: 'Services',
    links: [
      { label: 'Web Development', href: '#services' },
      { label: 'Automation', href: '#services' },
      { label: 'API & Backend', href: '#services' },
      { label: 'UI/UX Design', href: '#services' },
    ],
  },
  {
    title: 'Studio',
    links: [
      { label: 'About', href: '#about' },
      { label: 'Projects', href: '#projects' },
      { label: 'Contact', href: '#contact' },
    ],
  },
  {
    title: 'Connect',
    links: [
      { label: 'info@cornerstonetech.nl', href: 'mailto:info@cornerstonetech.nl' },
      { label: 'LinkedIn', href: '#' },
      { label: 'GitHub', href: '#' },
    ],
  },
];

export default function Footer() {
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
              Software, automations, and digital systems engineered to last.
            </p>
            <p className="mt-6 inline-flex items-center gap-2 text-[12px] font-semibold uppercase tracking-[0.22em] text-brand-deep">
              <span className="inline-block h-1 w-1 rounded-full bg-accent" />
              Built to last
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
          <p>© {new Date().getFullYear()} Cornerstone Tech. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <a href="#" className="hover:text-ink">
              Privacy
            </a>
            <a href="#" className="hover:text-ink">
              Terms
            </a>
            <a href="#" className="hover:text-ink">
              Security
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
