/**
 * BrandMark — inline SVG logo for Cornerstone Tech.
 *
 * A geometric reinterpretation of the cube/"C" logo in the brand's
 * blue-to-green gradient. Use the `size` prop to scale it.
 *
 * If you have the source PNG/SVG of the actual logo, drop it in
 * /public/logo.png and replace this component's <svg> with:
 *   <Image src="/logo.png" width={size} height={size} alt="Cornerstone Tech" />
 */
export default function BrandMark({ size = 32, className = '' }) {
  // Unique gradient id so multiple instances don't collide
  const gid = `ct-grad-${size}`;
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={gid} x1="2" y1="2" x2="30" y2="30" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#1E3A8A" />
          <stop offset="48%" stopColor="#1E40AF" />
          <stop offset="72%" stopColor="#3B82F6" />
          <stop offset="100%" stopColor="#22C55E" />
        </linearGradient>
      </defs>

      {/* Hexagonal cube outline */}
      <path
        d="M16 3 L27 9 L27 23 L16 29 L5 23 L5 9 Z"
        stroke={`url(#${gid})`}
        strokeWidth="2"
        strokeLinejoin="round"
      />

      {/* Inner "C" shape */}
      <path
        d="M20 11.5 L13 11.5 L11 13 L11 19 L13 20.5 L20 20.5"
        stroke={`url(#${gid})`}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
