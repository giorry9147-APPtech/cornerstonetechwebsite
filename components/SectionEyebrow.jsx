/**
 * SectionEyebrow — small uppercase tag with a pulsing accent dot.
 * Used at the top of each major section for visual rhythm.
 */
export default function SectionEyebrow({ children, color = 'brand' }) {
  // 'brand' (blue) or 'accent' (green)
  const dotColor = color === 'accent' ? 'bg-accent' : 'bg-brand';
  const textColor = color === 'accent' ? 'text-accent-deep' : 'text-brand-deep';
  return (
    <p
      className={`inline-flex items-center gap-2.5 text-[12px] font-semibold uppercase tracking-[0.2em] ${textColor}`}
    >
      <span className="relative flex h-1.5 w-1.5 items-center justify-center">
        <span
          className={`absolute h-full w-full animate-soft-ping rounded-full ${dotColor}`}
        />
        <span className={`relative h-1.5 w-1.5 rounded-full ${dotColor}`} />
      </span>
      {children}
    </p>
  );
}
