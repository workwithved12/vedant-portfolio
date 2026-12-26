"use client";

const FLOATING_PARTICLES = [
  { left: '10%', top: '18%', size: 2.5, duration: '14s', delay: '0s' },
  { left: '24%', top: '68%', size: 3, duration: '18s', delay: '-4s' },
  { left: '42%', top: '26%', size: 2, duration: '16s', delay: '-7s' },
  { left: '58%', top: '74%', size: 2.5, duration: '20s', delay: '-2s' },
  { left: '74%', top: '20%', size: 2, duration: '15s', delay: '-9s' },
  { left: '86%', top: '56%', size: 3, duration: '19s', delay: '-5s' },
  { left: '16%', top: '86%', size: 2, duration: '17s', delay: '-11s' },
  { left: '91%', top: '14%', size: 2.5, duration: '21s', delay: '-6s' },
];

/**
 * Apple-inspired atmospheric background:
 * visible flowing blue, cyan & violet waves, gradient mesh, and floating blurred orbs.
 */
export const AnimatedFadeBackground = () => {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#050816]"
    >
      {/* Subtle architectural grid */}
      <div
        className="absolute inset-0 animate-bg-grid-fade"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(148,163,184,0.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(148,163,184,0.05) 1px, transparent 1px)',
          backgroundSize: '64px 64px',
          maskImage: 'radial-gradient(ellipse 85% 75% at 50% 35%, black 25%, transparent 100%)',
          WebkitMaskImage: 'radial-gradient(ellipse 85% 75% at 50% 35%, black 25%, transparent 100%)',
        }}
      />

      {/* Floating blurred orbs: Blue, Cyan, Violet */}
      <div
        className="absolute -top-36 -left-32 h-[540px] w-[540px] rounded-full blur-[130px] animate-bg-fade-1"
        style={{
          background: 'radial-gradient(circle, rgba(59,130,246,0.38) 0%, rgba(37,99,235,0.14) 48%, transparent 72%)',
        }}
      />
      <div
        className="absolute top-[18%] -right-32 h-[580px] w-[580px] rounded-full blur-[135px] animate-bg-fade-2"
        style={{
          background: 'radial-gradient(circle, rgba(6,182,212,0.34) 0%, rgba(14,165,233,0.12) 48%, transparent 72%)',
        }}
      />
      <div
        className="absolute -bottom-44 left-[28%] h-[540px] w-[640px] rounded-full blur-[140px] animate-bg-fade-3"
        style={{
          background: 'radial-gradient(circle, rgba(139,92,246,0.36) 0%, rgba(124,58,237,0.12) 50%, transparent 75%)',
        }}
      />

      {/* Visible animated flowing blue, cyan & violet waves */}
      <div className="absolute inset-x-0 bottom-0 h-[42vh] min-h-[260px] overflow-hidden opacity-80">
        <svg
          viewBox="0 0 1440 320"
          preserveAspectRatio="none"
          className="h-full w-[200%] animate-wave-flow"
        >
          <defs>
            <linearGradient id="bp-wave-1" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="rgba(59,130,246,0.28)" />
              <stop offset="50%" stopColor="rgba(6,182,212,0.28)" />
              <stop offset="100%" stopColor="rgba(139,92,246,0.28)" />
            </linearGradient>
            <linearGradient id="bp-wave-2" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="rgba(139,92,246,0.22)" />
              <stop offset="50%" stopColor="rgba(59,130,246,0.22)" />
              <stop offset="100%" stopColor="rgba(6,182,212,0.22)" />
            </linearGradient>
          </defs>
          <path
            fill="url(#bp-wave-1)"
            d="M0,192L80,176C160,160,320,128,480,149.3C640,171,800,245,960,250.7C1120,256,1280,192,1360,160L1440,128L1440,320L0,320Z"
          />
          <path
            fill="url(#bp-wave-2)"
            d="M0,240L120,213.3C240,187,480,133,720,149.3C960,165,1200,251,1320,277.3L1440,304L1440,320L0,320Z"
          />
        </svg>
      </div>

      {/* Floating particles */}
      {FLOATING_PARTICLES.map((p, i) => (
        <span
          key={i}
          className="absolute rounded-full bg-cyan-300/40 shadow-[0_0_8px_rgba(34,211,238,0.5)] animate-particle-float"
          style={{
            left: p.left,
            top: p.top,
            width: `${p.size}px`,
            height: `${p.size}px`,
            animationDuration: p.duration,
            animationDelay: p.delay,
          }}
        />
      ))}

      {/* Soft atmospheric vignette */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 50% 35%, transparent 40%, rgba(5,8,22,0.68) 100%)',
        }}
      />
    </div>
  );
};
