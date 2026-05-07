'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import BrandMark from './BrandMark';
import LanguageSwitcher from './LanguageSwitcher';
import { useLang } from '@/lib/i18n';

export default function Navbar() {
  const { t } = useLang();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  const links = [
    { label: t('Services', 'Diensten'), href: '#services' },
    { label: t('Projects', 'Projecten'), href: '#projects' },
    { label: t('About', 'Over ons'), href: '#about' },
    { label: t('Contact', 'Contact'), href: '#contact' },
  ];

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -16, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className={`fixed inset-x-0 top-0 z-50 backdrop-blur-md transition-all duration-300 ${
        scrolled
          ? 'border-b border-brand/15 bg-brand-soft/70'
          : 'border-b border-transparent bg-brand-soft/35'
      }`}
    >
      <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-10">
        <a href="#top" className="flex items-center gap-2.5">
          <BrandMark size={44} />
          <span className="hidden text-[13px] font-bold uppercase tracking-[0.18em] text-ink sm:inline">
            <span className="text-brand-deep">CORNERSTONE</span>{' '}
            <span className="text-accent">TECH</span>
          </span>
        </a>

        <ul className="hidden items-center gap-8 md:flex">
          {links.map((l) => (
            <li key={l.href} className="group relative">
              <a
                href={l.href}
                className="text-[11.5px] font-semibold uppercase tracking-[0.18em] text-gray-600 transition-colors group-hover:text-ink"
              >
                {l.label}
              </a>
              <span
                aria-hidden
                className="pointer-events-none absolute -bottom-1.5 left-0 h-[1.5px] w-0 bg-gradient-to-r from-brand to-accent transition-[width] duration-300 group-hover:w-full"
              />
            </li>
          ))}
        </ul>

        {/* Desktop right-side: language switcher + Get Started */}
        <div className="hidden items-center gap-3 md:flex">
          <LanguageSwitcher />
          <a
            href="#contact"
            className="rounded-full bg-brand px-4 py-2 text-[13px] font-medium text-white shadow-soft transition-all hover:-translate-y-0.5 hover:bg-brand-deep hover:shadow-[0_10px_28px_-8px_rgba(30,64,175,0.55)]"
          >
            {t('Get Started', 'Aan de slag')}
          </a>
        </div>

        {/* Mobile right-side: language switcher + hamburger */}
        <div className="flex items-center gap-2 md:hidden">
          <LanguageSwitcher />
          <button
            aria-label={t('Open menu', 'Menu openen')}
            onClick={() => setOpen((v) => !v)}
            className="grid h-10 w-10 place-items-center rounded-full border border-rule bg-white/60 backdrop-blur-sm transition-colors hover:border-brand/30"
          >
            <svg width="20" height="20" viewBox="0 0 22 22" fill="none">
              <path
                d={open ? 'M5 5l12 12M17 5L5 17' : 'M3 6h16M3 11h16M3 16h16'}
                stroke="#111"
                strokeWidth="1.6"
                strokeLinecap="round"
              />
            </svg>
          </button>
        </div>
      </nav>

      {open && (
        <div className="border-t border-brand/10 bg-brand-soft/85 backdrop-blur-md md:hidden">
          <ul className="flex flex-col gap-1 px-6 py-4">
            {links.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="block py-2 text-[12px] font-semibold uppercase tracking-[0.18em] text-gray-700 hover:text-ink"
                >
                  {l.label}
                </a>
              </li>
            ))}
            <li className="pt-2">
              <a
                href="#contact"
                onClick={() => setOpen(false)}
                className="inline-block rounded-full bg-brand px-4 py-2 text-[13px] font-medium text-white"
              >
                {t('Get Started', 'Aan de slag')}
              </a>
            </li>
          </ul>
        </div>
      )}
    </motion.header>
  );
}
