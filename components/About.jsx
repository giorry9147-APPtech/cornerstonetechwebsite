'use client';

import Reveal from './Reveal';

const pillars = [
  {
    title: 'Reliability',
    desc: 'We ship systems we would happily own at 3am. Boring tech, predictable behaviour, honest tradeoffs.',
  },
  {
    title: 'Structure',
    desc: 'Clear contracts, layered architecture, and documentation that survives the next refactor.',
  },
  {
    title: 'Scalability',
    desc: 'Built for the load you have today and the one you will have in two years — without rewrites.',
  },
];

export default function About() {
  return (
    <section id="about" className="relative py-24 sm:py-32">
      <div className="mx-auto grid max-w-7xl gap-14 px-6 lg:grid-cols-12 lg:gap-12 lg:px-10">
        <div className="lg:col-span-5">
          <Reveal>
            <p className="text-[12px] font-semibold uppercase tracking-[0.2em] text-brand-deep">
              About Cornerstone
            </p>
            <h2 className="mt-3 text-[34px] font-semibold leading-[1.08] tracking-tightest text-ink sm:text-[44px]">
              A studio for software that has to{' '}
              <span className="bg-gradient-to-r from-brand-deep to-accent bg-clip-text text-transparent">
                hold up.
              </span>
            </h2>
            <p className="mt-5 text-[16px] leading-relaxed text-gray-600">
              Cornerstone Tech is a small, senior team of engineers and
              designers building durable software for businesses that can't
              afford to be fragile. We pair deep technical craft with calm
              product thinking — and we measure ourselves on what's still
              running a year after launch.
            </p>
            <p className="mt-4 text-[16px] leading-relaxed text-gray-600">
              No buzzword stacks. No throwaway prototypes pretending to be
              products. Just clear systems, designed to last.
            </p>
          </Reveal>
        </div>

        <div className="lg:col-span-7">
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

          <Reveal delay={0.2}>
            <figure className="mt-6 rounded-2xl border border-rule bg-canvas p-7 sm:p-8">
              <blockquote className="text-[18px] leading-relaxed text-ink sm:text-[20px]">
                <span className="text-accent">"</span>
                Cornerstone replaced an internal platform that had been
                rewritten three times. Two years on, it still hasn't needed a
                fourth.
                <span className="text-accent">"</span>
              </blockquote>
              <figcaption className="mt-5 flex items-center gap-3 text-[13px] text-gray-600">
                <span className="grid h-9 w-9 place-items-center rounded-full bg-gradient-to-br from-brand/30 to-accent/30 text-[12px] font-semibold text-ink">
                  MR
                </span>
                <span>
                  <span className="block font-medium text-ink">Maya Renaud</span>
                  <span>VP Engineering, Atlas Logistics</span>
                </span>
              </figcaption>
            </figure>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
