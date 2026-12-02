"use client";

/**
 * Ambient editorial backdrop: soft tinted washes, a faint paper grid and a
 * couple of slow-drifting colour fields. Pure CSS so it costs nothing in
 * paint time and never blocks the main thread.
 */
export function BackgroundFX() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
    >
      {/* Base wash */}
      <div className="absolute inset-0 bg-[radial-gradient(1200px_700px_at_10%_-10%,rgba(224,185,226,0.28),transparent_60%),radial-gradient(1000px_620px_at_90%_6%,rgba(230,242,154,0.34),transparent_62%),radial-gradient(900px_700px_at_50%_108%,rgba(13,31,13,0.07),transparent_60%)]" />

      {/* Drifting colour fields */}
      <div className="absolute -left-28 top-24 h-72 w-72 rounded-full bg-[var(--lilac)] opacity-25 blur-3xl animate-float-slow" />
      <div className="absolute -right-20 top-1/3 h-80 w-80 rounded-full bg-[var(--lime)] opacity-25 blur-3xl animate-float" />
      <div className="absolute bottom-10 left-1/3 h-64 w-64 rounded-full bg-[var(--forest)] opacity-[0.07] blur-3xl animate-drift" />

      {/* Faint grid */}
      <div className="absolute inset-0 grid-bg opacity-45 [mask-image:radial-gradient(ellipse_at_center,black_15%,transparent_72%)]" />
    </div>
  );
}

export default BackgroundFX;