/**
 * LaptopFrame — wraps a child element in a MacBook-style laptop chassis.
 *
 * Straight-on view, dark space-gray finish. Layers, top to bottom:
 *   1. Lid       — rounded panel with thin bezels, webcam, screen, chin
 *   2. Hinge     — thin black bar where lid meets base
 *   3. Base      — short wedge suggesting the keyboard housing
 *   4. Floor     — soft contact shadow
 *
 * The child renders into the screen area, edge-to-edge.
 */
export default function LaptopFrame({ children }) {
  return (
    <div className="relative mx-auto w-full">
      {/* ─── LID ─────────────────────────────────────────────────────────── */}
      <div
        className="
          relative rounded-[20px] sm:rounded-[24px] lg:rounded-[28px]
          bg-gradient-to-b from-[#2C2C2F] via-[#1F1F22] to-[#15151A]
          p-2 sm:p-3 lg:p-[14px]
          shadow-[0_30px_70px_-22px_rgba(8,8,12,0.55),_0_18px_40px_-18px_rgba(8,8,12,0.35)]
        "
      >
        {/* Subtle metal sheen along the very top edge */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-16 top-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent"
        />

        {/* Top bezel + webcam */}
        <div className="flex h-3 items-center justify-center sm:h-3.5 lg:h-4">
          <div className="relative h-[5px] w-[5px] rounded-full bg-[#070708] ring-[1.5px] ring-[#3D3D40] sm:h-[6px] sm:w-[6px]">
            <div className="absolute left-1/2 top-1/2 h-[1.5px] w-[1.5px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#1F1F22]" />
          </div>
        </div>

        {/* Screen surface — children clip to this rounded box */}
        <div
          className="
            relative overflow-hidden
            rounded-[6px] sm:rounded-[8px] lg:rounded-[10px]
            bg-black ring-1 ring-black/80
          "
        >
          {children}
        </div>

        {/* Chin with brand wordmark */}
        <div className="flex items-center justify-center pb-1 pt-2.5 sm:pb-1.5 sm:pt-3 lg:pt-3.5">
          <span className="text-[8px] font-bold uppercase tracking-[0.4em] text-white/30 sm:text-[9px]">
            <span className="text-white/45">Cornerstone</span>{' '}
            <span className="text-white/30">Tech</span>
          </span>
        </div>
      </div>

      {/* ─── HINGE ───────────────────────────────────────────────────────── */}
      <div
        aria-hidden
        className="relative mx-auto h-[3px] w-[99%] rounded-b-[2px] bg-gradient-to-b from-[#0F0F12] to-[#06060A]"
      />

      {/* ─── BASE ────────────────────────────────────────────────────────── */}
      <div
        aria-hidden
        className="
          relative mx-auto h-[10px] w-full
          rounded-b-[14px]
          bg-gradient-to-b from-[#1A1A1F] via-[#101015] to-[#070709]
        "
      >
        {/* Trackpad / speaker hint */}
        <div className="absolute left-1/2 top-1/2 h-[2px] w-[72px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-black/60" />
        {/* Thin highlight line at base top */}
        <div className="absolute inset-x-8 top-0 h-px bg-white/[0.04]" />
      </div>

      {/* ─── FLOOR SHADOW ────────────────────────────────────────────────── */}
      <div
        aria-hidden
        className="mx-auto mt-3 h-[26px] w-[78%] rounded-full bg-black/30 blur-2xl"
      />
    </div>
  );
}
