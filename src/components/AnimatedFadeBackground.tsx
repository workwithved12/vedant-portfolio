"use client";

/**
 * Matte monochrome animated fade background.
 * Renders subtle breathing radial spotlights and a fading architectural grid
 * behind all page sections without hurting contrast.
 */
export const AnimatedFadeBackground = () => {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#0D0D0D]"
    >
      {/* Subtle architectural matte grid with gentle opacity fade */}
      <div
        className="absolute inset-0 animate-bg-grid-fade"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(255,255,255,0.035) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.035) 1px, transparent 1px)',
          backgroundSize: '64px 64px',
          maskImage: 'radial-gradient(ellipse 85% 75% at 50% 35%, black 25%, transparent 100%)',
          WebkitMaskImage: 'radial-gradient(ellipse 85% 75% at 50% 35%, black 25%, transparent 100%)',
        }}
      />

      {/* Top-left slow fading matte glow */}
      <div
        className="absolute -top-40 -left-40 h-[520px] w-[520px] rounded-full blur-[120px] animate-bg-fade-1"
        style={{
          background: 'radial-gradient(circle, rgba(242,242,242,0.12) 0%, rgba(242,242,242,0.03) 45%, transparent 72%)',
        }}
      />

      {/* Center-right counter-phased fading matte glow */}
      <div
        className="absolute top-[22%] -right-32 h-[580px] w-[580px] rounded-full blur-[130px] animate-bg-fade-2"
        style={{
          background: 'radial-gradient(circle, rgba(255,255,255,0.10) 0%, rgba(212,212,212,0.025) 48%, transparent 72%)',
        }}
      />

      {/* Lower ambient matte mist */}
      <div
        className="absolute -bottom-48 left-1/3 h-[500px] w-[620px] rounded-full blur-[130px] animate-bg-fade-3"
        style={{
          background: 'radial-gradient(circle, rgba(242,242,242,0.09) 0%, rgba(180,180,180,0.02) 50%, transparent 75%)',
        }}
      />

      {/* Soft matte vignette to keep edges rich charcoal */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 50% 40%, transparent 45%, rgba(13,13,13,0.75) 100%)',
        }}
      />
    </div>
  );
};
