'use client';

import { useEffect, useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useLang } from '@/lib/i18n';

/* --------------------------------------------------------------------------
 * VS Code Light+ inspired token colors.
 * -------------------------------------------------------------------------- */
const COLOR = {
  kw: 'text-[#0000FF]',  // const, function, return
  fn: 'text-[#795E26]',  // function names
  var: 'text-[#001080]', // variable identifiers
  str: 'text-[#A31515]', // strings
  pl: 'text-[#111111]',  // plain / punctuation
};

/* The typed code, broken into syntactic tokens.
 * "Cornerstone Tech" is split out so it can be highlighted independently. */
const TOKENS = [
  { t: 'const',                           c: 'kw' },
  { t: ' ',                               c: 'pl' },
  { t: 'company',                         c: 'var' },
  { t: ' = ',                             c: 'pl' },
  { t: '"',                               c: 'str' },
  { t: 'Cornerstone Tech',                c: 'str', brand: true },
  { t: '"',                               c: 'str' },
  { t: ';',                               c: 'pl' },
  { t: '\n\n',                            c: 'pl' },
  { t: 'function',                        c: 'kw' },
  { t: ' ',                               c: 'pl' },
  { t: 'buildFuture',                     c: 'fn' },
  { t: '() {',                            c: 'pl' },
  { t: '\n  ',                            c: 'pl' },
  { t: 'return',                          c: 'kw' },
  { t: ' ',                               c: 'pl' },
  { t: '"Scalable Software Solutions"',   c: 'str' },
  { t: ';',                               c: 'pl' },
  { t: '\n}',                             c: 'pl' },
];

const TOTAL_LEN = TOKENS.reduce((acc, tok) => acc + tok.t.length, 0);
const TOTAL_LINES = 5;

/* Phases drive the high-level animation timeline. */
const PHASE = {
  TYPING: 'typing',
  HIGHLIGHT: 'highlight',
  BRAND: 'brand',
};

export default function CodeAnimation() {
  const [phase, setPhase] = useState(PHASE.TYPING);
  const [typed, setTyped] = useState(0);
  const [cycle, setCycle] = useState(0);

  /* Drive the typing animation. */
  useEffect(() => {
    if (phase !== PHASE.TYPING) return;

    if (typed >= TOTAL_LEN) {
      const id = setTimeout(() => setPhase(PHASE.HIGHLIGHT), 600);
      return () => clearTimeout(id);
    }

    const nextChar = Array.from(buildString(TOKENS, typed + 1)).pop() ?? '';
    let delay = 28 + Math.random() * 30;
    if (nextChar === '\n') delay = 220;
    if (nextChar === ' ') delay = 22;
    if (nextChar === ';') delay = 90;

    const id = setTimeout(() => setTyped(typed + 1), delay);
    return () => clearTimeout(id);
  }, [phase, typed]);

  /* Highlight → Brand → loop back. Brand phase is long enough for users to
     read the headline and aim at a CTA before the next typing cycle starts. */
  useEffect(() => {
    if (phase === PHASE.HIGHLIGHT) {
      const id = setTimeout(() => setPhase(PHASE.BRAND), 1500);
      return () => clearTimeout(id);
    }
    if (phase === PHASE.BRAND) {
      const id = setTimeout(() => {
        setTyped(0);
        setCycle((c) => c + 1);
        setPhase(PHASE.TYPING);
      }, 12000);
      return () => clearTimeout(id);
    }
  }, [phase]);

  /* Compute current line / column for the status bar. */
  const { line, col } = useMemo(() => caretPosition(typed), [typed]);
  const cursorVisible = phase === PHASE.TYPING || phase === PHASE.HIGHLIGHT;

  return (
    <div className="relative w-full">
      {/* Editor window — full bleed on lg+ (no horizontal borders / radius) */}
      <motion.div
        initial={{ opacity: 0, y: 16, scale: 0.99 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        className="relative w-full overflow-hidden bg-white"
      >
        <WindowChrome />

        {/* Editor body — code layer + brand-overlay layer */}
        <div className="relative min-h-[360px] sm:min-h-[520px] lg:min-h-[640px]">
          {/* Code layer (full editor: activity bar, explorer, code area) */}
          <motion.div
            className="flex min-h-full"
            animate={{ opacity: phase === PHASE.BRAND ? 0 : 1 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          >
            <ActivityBar />
            <FileExplorer cycle={cycle} />

            <div className="relative flex flex-1 flex-col bg-white">
              <EditorTabs />
              <div className="relative flex-1 overflow-hidden">
                <CodeView
                  key={`code-${cycle}`}
                  typed={typed}
                  phase={phase}
                  cursorVisible={cursorVisible}
                />
              </div>
            </div>
          </motion.div>

          {/* Brand layer — overlays the ENTIRE editor body during brand phase */}
          <AnimatePresence>
            {phase === PHASE.BRAND && (
              <motion.div
                key={`brand-${cycle}`}
                className="absolute inset-0 bg-white"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              >
                <BrandView />
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <StatusBar line={line} col={col} phase={phase} />
      </motion.div>
    </div>
  );
}

/* ==========================================================================
 * Window chrome (traffic lights + filename pill)
 * ========================================================================== */
function WindowChrome() {
  return (
    <div className="flex items-center gap-1.5 border-b border-rule bg-panel/80 px-3 py-2 backdrop-blur sm:gap-2 sm:px-4 sm:py-2.5">
      <span className="h-2.5 w-2.5 rounded-full bg-[#FF5F57] sm:h-3 sm:w-3" />
      <span className="h-2.5 w-2.5 rounded-full bg-[#FEBC2E] sm:h-3 sm:w-3" />
      <span className="h-2.5 w-2.5 rounded-full bg-[#28C840] sm:h-3 sm:w-3" />
      <div className="ml-2 flex items-center gap-1.5 text-[10px] text-gray-500 sm:ml-3 sm:gap-2 sm:text-[11px]">
        <span className="hidden font-mono min-[400px]:inline">cornerstone-tech</span>
        <span className="hidden opacity-40 min-[400px]:inline">/</span>
        <span className="font-mono text-gray-700">company.js</span>
      </div>
    </div>
  );
}

/* ==========================================================================
 * Activity Bar — VS Code-style icon column
 * ========================================================================== */
function ActivityBar() {
  return (
    <div className="hidden w-11 flex-col items-center border-r border-rule bg-[#F8F8F8] py-3 sm:flex">
      <div className="flex flex-col items-center gap-3.5">
        {/* Explorer (active) */}
        <Icon active>
          <path d="M4 2h5l4 4v9a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V3a1 1 0 0 1 1-1z" />
          <path d="M9 2v4h4" />
        </Icon>

        {/* Search */}
        <Icon>
          <circle cx="8" cy="8" r="4.5" />
          <path d="M11.4 11.4L15 15" />
        </Icon>

        {/* Source Control */}
        <Icon>
          <circle cx="5" cy="4" r="1.5" />
          <circle cx="5" cy="14" r="1.5" />
          <circle cx="13" cy="9" r="1.5" />
          <path d="M5 5.5v7" />
          <path d="M6.5 9h5" />
        </Icon>

        {/* Run and Debug */}
        <Icon>
          <path d="M5 3.5L14 9l-9 5.5z" fill="currentColor" stroke="none" />
        </Icon>

        {/* Extensions (with badge) */}
        <Icon badge="1">
          <rect x="2.5" y="2.5" width="5.5" height="5.5" />
          <rect x="10" y="2.5" width="5.5" height="5.5" />
          <rect x="2.5" y="10" width="5.5" height="5.5" />
          <rect x="10" y="10" width="5.5" height="5.5" />
        </Icon>

        {/* Testing (flask) */}
        <Icon>
          <path d="M7 2v4.5L4 14a1.5 1.5 0 0 0 1.4 2h7.2a1.5 1.5 0 0 0 1.4-2l-3-7.5V2" />
          <path d="M6 2h6" />
        </Icon>

        {/* Remote / Container */}
        <Icon>
          <path d="M9 2l6 3.5v7L9 16l-6-3.5v-7L9 2z" />
          <path d="M3 5.5l6 3.5 6-3.5" />
          <path d="M9 9v7" />
        </Icon>

        {/* AI / Sparkle */}
        <Icon>
          <path d="M9 2.5l1.6 4.4L15 8.5l-4.4 1.6L9 14.5l-1.6-4.4L3 8.5l4.4-1.6L9 2.5z" />
        </Icon>

        {/* Database */}
        <Icon>
          <ellipse cx="9" cy="4" rx="5.5" ry="2" />
          <path d="M3.5 4v5c0 1.1 2.5 2 5.5 2s5.5-.9 5.5-2V4" />
          <path d="M3.5 9v5c0 1.1 2.5 2 5.5 2s5.5-.9 5.5-2V9" />
        </Icon>
      </div>

      {/* Bottom: account + settings */}
      <div className="mt-auto flex flex-col items-center gap-3.5 pt-3">
        <Icon>
          <circle cx="9" cy="6.5" r="2.6" />
          <path d="M3.5 15.5c0-2.7 2.5-4.5 5.5-4.5s5.5 1.8 5.5 4.5" />
        </Icon>
        <Icon>
          <circle cx="9" cy="9" r="2.4" />
          <path d="M9 1.5v2M9 14.5v2M16.5 9h-2M3.5 9h-2M14.3 3.7l-1.4 1.4M5.1 12.9l-1.4 1.4M14.3 14.3l-1.4-1.4M5.1 5.1l-1.4-1.4" />
        </Icon>
      </div>
    </div>
  );
}

function Icon({ children, active = false, badge = null }) {
  return (
    <div className="relative h-[22px] w-[22px]">
      {active && (
        <span className="absolute -left-3 top-0 h-full w-[2px] rounded bg-ink" />
      )}
      <svg
        viewBox="0 0 18 18"
        fill="none"
        stroke={active ? '#111' : '#9A9A9A'}
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-full w-full"
        style={active ? { color: '#111' } : { color: '#9A9A9A' }}
      >
        {children}
      </svg>
      {badge != null && (
        <span className="pointer-events-none absolute -bottom-0.5 -right-1 grid h-[14px] min-w-[14px] place-items-center rounded-full bg-[#2563EB] px-1 text-[8px] font-bold leading-none text-white shadow-sm">
          {badge}
        </span>
      )}
    </div>
  );
}

/* ==========================================================================
 * File Explorer
 * ========================================================================== */
function FileExplorer({ cycle }) {
  return (
    <div className="hidden w-44 flex-col border-r border-rule bg-[#F3F3F3] py-3 text-[12px] md:flex">
      <div className="px-3 pb-2 text-[10px] font-semibold uppercase tracking-[0.12em] text-gray-500">
        Explorer
      </div>
      <div className="px-2">
        <FolderRow label="cornerstone-tech" open bold />
        <div className="ml-2 border-l border-rule pl-2">
          <FolderRow label="src" open />
          <div className="ml-3 border-l border-rule pl-2">
            <FileRow label="company.js" active key={`f-${cycle}`} />
            <FileRow label="utils.js" />
            <FileRow label="config.js" />
          </div>
          <FolderRow label="public" />
          <FileRow label="package.json" />
          <FileRow label="README.md" />
        </div>
      </div>
    </div>
  );
}

function FolderRow({ label, open, bold }) {
  return (
    <div
      className={`flex items-center gap-1 py-0.5 text-gray-700 ${
        bold ? 'font-semibold uppercase tracking-wide text-[10px] text-gray-600' : ''
      }`}
    >
      <span className="text-gray-400">{open ? '▾' : '▸'}</span>
      <span className="truncate">{label}</span>
    </div>
  );
}

function FileRow({ label, active = false }) {
  return (
    <div
      className={`flex items-center gap-2 rounded-sm px-1 py-0.5 transition-colors ${
        active ? 'bg-[#E4E6F1] text-ink' : 'text-gray-600'
      }`}
    >
      <span className="inline-block h-3 w-3 rounded-[2px] bg-gradient-to-br from-brand/70 to-accent/70" />
      <span className="truncate">{label}</span>
    </div>
  );
}

/* ==========================================================================
 * Editor Tabs
 * ========================================================================== */
function EditorTabs() {
  return (
    <div className="flex items-center gap-0 border-b border-rule bg-[#ECECEC] text-[11px] sm:text-[12px]">
      <div className="flex items-center gap-1.5 border-r border-rule bg-white px-3 py-1.5 text-ink sm:gap-2 sm:px-4 sm:py-2">
        <span className="inline-block h-2.5 w-2.5 rounded-[2px] bg-gradient-to-br from-brand/80 to-accent/80" />
        <span className="font-mono">company.js</span>
        <span className="ml-0.5 text-gray-400 sm:ml-1">×</span>
      </div>
      <div className="hidden items-center gap-2 px-4 py-2 text-gray-500 min-[480px]:flex">
        <span className="font-mono">utils.js</span>
      </div>
    </div>
  );
}

/* ==========================================================================
 * Code view (typing + highlight phases)
 * ========================================================================== */
function CodeView({ typed, phase, cursorVisible }) {
  return (
    <div className="flex h-full font-mono text-[11.5px] leading-5 sm:text-[14px] sm:leading-6">
      {/* Line gutter */}
      <div className="select-none pl-2 pr-3 pt-3 text-right text-gray-400 sm:pl-5 sm:pr-4 sm:pt-4">
        {Array.from({ length: TOTAL_LINES }).map((_, i) => (
          <div key={i} className="leading-5 sm:leading-6">
            {i + 1}
          </div>
        ))}
      </div>

      {/* Code */}
      <div className="relative flex-1 overflow-hidden whitespace-pre pr-3 pt-3 sm:pr-4 sm:pt-4">
        <RenderedTokens typed={typed} highlightBrand={phase === PHASE.HIGHLIGHT} />
        {cursorVisible && (
          <span
            aria-hidden
            className="caret animate-blink"
            style={{ background: '#111' }}
          />
        )}
      </div>
    </div>
  );
}

function RenderedTokens({ typed, highlightBrand }) {
  let remaining = typed;
  return (
    <>
      {TOKENS.map((tok, i) => {
        if (remaining <= 0) return null;
        const visible = tok.t.slice(0, remaining);
        remaining -= tok.t.length;

        const colorClass = COLOR[tok.c];
        const fullyTyped = visible.length === tok.t.length;
        const showHighlight = tok.brand && fullyTyped && highlightBrand;

        return (
          <span
            key={i}
            className={`${colorClass} ${showHighlight ? 'brand-highlight' : ''}`}
          >
            {visible}
          </span>
        );
      })}
    </>
  );
}

/* ==========================================================================
 * Brand view — eyebrow → CORNERSTONE TECH → divider → headline → CTAs.
 * Spans the entire editor body during brand phase.
 * ========================================================================== */
function BrandView() {
  const { t } = useLang();
  return (
    <div className="flex h-full flex-col items-center justify-center px-4 text-center sm:px-10">
      {/* Eyebrow */}
      <motion.div
        initial={{ opacity: 0, y: -6 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="text-[9px] font-semibold uppercase tracking-[0.32em] text-brand-deep sm:text-[11px] sm:tracking-[0.4em]"
      >
        {t('Built to last', 'Gebouwd om te blijven')}
      </motion.div>

      {/* Brand wordmark */}
      <motion.div
        initial={{ opacity: 0, scale: 0.94, y: 8 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.9, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
        className="mt-3 text-[22px] font-bold uppercase leading-[1.02] tracking-[0.02em] sm:mt-4 sm:text-[40px] sm:tracking-[0.06em] md:text-[56px] lg:text-[72px] xl:text-[84px]"
      >
        <span className="bg-gradient-to-r from-brand-deep via-brand to-accent bg-clip-text text-transparent">
          CORNERSTONE TECH
        </span>
      </motion.div>

      {/* Decorative divider */}
      <motion.div
        initial={{ scaleX: 0, opacity: 0 }}
        animate={{ scaleX: 1, opacity: 1 }}
        transition={{ duration: 0.9, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
        className="mt-5 h-px w-24 origin-center bg-gradient-to-r from-transparent via-brand to-accent sm:mt-7 sm:w-32"
      />

      {/* Headline reveal */}
      <motion.p
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, delay: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="mt-5 max-w-[28ch] text-[14px] font-medium leading-[1.45] text-ink sm:mt-7 sm:max-w-[34ch] sm:text-[19px] lg:text-[22px]"
      >
        {t(
          <>
            Building software that{' '}
            <span className="bg-gradient-to-r from-brand-deep to-accent bg-clip-text text-transparent">
              moves your business
            </span>{' '}
            forward.
          </>,
          <>
            Software die{' '}
            <span className="bg-gradient-to-r from-brand-deep to-accent bg-clip-text text-transparent">
              jouw bedrijf vooruit
            </span>{' '}
            helpt.
          </>
        )}
      </motion.p>

      {/* CTAs */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 1.0, ease: [0.22, 1, 0.36, 1] }}
        className="mt-6 flex flex-wrap items-center justify-center gap-2.5 sm:mt-9 sm:gap-3"
      >
        <a
          href="#contact"
          className="group inline-flex items-center gap-2 rounded-full bg-brand px-4 py-2.5 text-[13px] font-medium text-white shadow-soft transition-all hover:-translate-y-0.5 hover:bg-brand-deep hover:shadow-[0_12px_32px_-10px_rgba(30,64,175,0.6)] sm:px-5 sm:py-3 sm:text-[14px]"
        >
          {t('Get Started', 'Aan de slag')}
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
          className="inline-flex items-center gap-2 rounded-full border border-rule bg-white px-4 py-2.5 text-[13px] font-medium text-ink transition-colors hover:border-brand/40 hover:text-brand-deep sm:px-5 sm:py-3 sm:text-[14px]"
        >
          {t('View Projects', 'Bekijk projecten')}
        </a>
      </motion.div>
    </div>
  );
}

/* ==========================================================================
 * Status bar
 * ========================================================================== */
function StatusBar({ line, col, phase }) {
  return (
    <div className="flex items-center justify-between border-t border-rule bg-[#F3F3F3] px-2 py-1.5 text-[10px] text-gray-600 sm:px-3 sm:text-[11px]">
      <div className="flex items-center gap-2 sm:gap-3">
        <span className="flex items-center gap-1">
          <svg viewBox="0 0 12 12" className="h-3 w-3" fill="currentColor">
            <path d="M6 1l5 9H1l5-9z" />
          </svg>
          main
        </span>
        <span className="hidden opacity-50 sm:inline">·</span>
        <span className="hidden sm:inline">0 problems</span>
      </div>
      <div className="flex items-center gap-2 font-mono sm:gap-3">
        <span>
          Ln {line}, Col {col}
        </span>
        <span className="hidden opacity-50 sm:inline">·</span>
        <span className="hidden sm:inline">UTF-8</span>
        <span className="hidden opacity-50 sm:inline">·</span>
        <span className="hidden sm:inline">JavaScript</span>
        <span
          className={`ml-1 inline-block h-1.5 w-1.5 rounded-full transition-colors ${
            phase === PHASE.TYPING ? 'bg-accent' : 'bg-brand'
          }`}
        />
      </div>
    </div>
  );
}

/* ==========================================================================
 * Helpers
 * ========================================================================== */
function buildString(tokens, count) {
  let out = '';
  let remaining = count;
  for (const tok of tokens) {
    if (remaining <= 0) break;
    out += tok.t.slice(0, remaining);
    remaining -= tok.t.length;
  }
  return out;
}

function caretPosition(typed) {
  const text = buildString(TOKENS, typed);
  const lines = text.split('\n');
  const line = lines.length;
  const col = (lines[lines.length - 1]?.length ?? 0) + 1;
  return { line, col };
}
