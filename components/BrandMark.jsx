import Image from 'next/image';

/**
 * BrandMark — the Cornerstone Tech logo.
 *
 * Renders the actual logo from /public/logo.png. Use the `size` prop to scale.
 * `priority` is on so the navbar logo doesn't lazy-load above the fold.
 */
export default function BrandMark({ size = 32, className = '' }) {
  return (
    <Image
      src="/logo-transparent.png"
      width={size}
      height={size}
      alt="Cornerstone Tech"
      priority
      className={className}
      style={{ width: size, height: size, objectFit: 'contain' }}
    />
  );
}
