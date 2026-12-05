import React, { useEffect, useRef, useState } from 'react';

interface PulsePath {
  d: string;
  dash: string;
  duration: string;
  delay: string;
}

// 11 seamless 45-deg / orthogonal PCB pulse paths spanning a 1440x900 viewBox
const PULSE_PATHS: PulsePath[] = [
  { d: 'M -40 120 H 260 L 320 180 H 620 L 660 220 H 980', dash: '56 1200', duration: '5.4s', delay: '-0.8s' },
  { d: 'M -40 136 H 252 L 312 196 H 612 L 652 236 H 980', dash: '48 1200', duration: '6.8s', delay: '-3.1s' },
  { d: 'M 1480 180 H 1120 L 1060 240 H 780 L 720 300 H 420', dash: '68 1300', duration: '6.2s', delay: '-1.5s' },
  { d: 'M 220 -20 V 220 L 280 280 V 520 L 340 580 V 920', dash: '64 1200', duration: '7.4s', delay: '-4.2s' },
  { d: 'M 236 -20 V 212 L 296 272 V 512 L 356 572 V 920', dash: '44 1200', duration: '5.1s', delay: '-2.0s' },
  { d: 'M 1180 -20 V 180 L 1120 240 V 480 L 1060 540 V 920', dash: '72 1300', duration: '8.2s', delay: '-5.6s' },
  { d: 'M -40 660 H 320 L 380 600 H 680 L 740 540 H 1120 L 1180 600 H 1480', dash: '60 1500', duration: '7.9s', delay: '-1.2s' },
  { d: 'M -40 676 H 328 L 388 616 H 688 L 748 556 H 1112 L 1172 616 H 1480', dash: '46 1500', duration: '5.8s', delay: '-3.9s' },
  { d: 'M 720 450 H 540 L 480 390 H 160 L 100 330 H -40', dash: '52 1000', duration: '4.6s', delay: '-0.4s' },
  { d: 'M 720 450 H 920 L 980 510 H 1240 L 1300 450 H 1480', dash: '64 1000', duration: '5.5s', delay: '-2.7s' },
  { d: 'M 720 450 V 660 L 660 720 V 920', dash: '50 800', duration: '4.4s', delay: '-1.9s' },
];

export const CircuitBackground: React.FC = () => {
  const rootRef = useRef<HTMLDivElement>(null);
  const [isHidden, setIsHidden] = useState(false);

  // Fade in smoothly as the hero scrolls out
  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;

    let raf = 0;
    const update = () => {
      raf = 0;
      const h = window.innerHeight || 1;
      const p = Math.min(1, Math.max(0, (window.scrollY - h * 0.25) / (h * 0.55)));
      el.style.opacity = String(p);
    };

    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  // Pause animations when tab is hidden
  useEffect(() => {
    const onVisibility = () => {
      setIsHidden(document.visibilityState === 'hidden');
    };
    document.addEventListener('visibilitychange', onVisibility);
    onVisibility();
    return () => document.removeEventListener('visibilitychange', onVisibility);
  }, []);

  return (
    <div
      ref={rootRef}
      aria-hidden="true"
      style={{ opacity: 0 }}
      className={`fixed inset-0 z-0 pointer-events-none overflow-hidden bg-[#050A10] transition-opacity duration-200 ${
        isHidden ? 'pcb-paused' : ''
      }`}
    >
      {/* Faint teal tint toward center */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 65% 55% at 50% 48%, rgba(30, 95, 122, 0.14) 0%, transparent 72%)',
        }}
      />

      {/* Tiled PCB traces + IC footprints + animated cyan data pulses */}
      <svg
        className="absolute inset-0 w-full h-full"
        viewBox="0 0 1440 900"
        preserveAspectRatio="xMidYMid slice"
        fill="none"
      >
        <defs>
          {/* Seamless 360x360 PCB tile with 3-5 line parallel bundles, 45-deg corners, solder pads & IC footprints */}
          <pattern id="pcb-tile" width="360" height="360" patternUnits="userSpaceOnUse">
            <g stroke="#1E5F7A" strokeOpacity="0.35" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round">
              {/* Horizontal/45-deg bundle A (3 parallel traces) */}
              <path d="M 0 60 H 90 L 126 96 H 250 L 286 60 H 360" />
              <path d="M 0 72 H 84 L 120 108 H 256 L 292 72 H 360" />
              <path d="M 0 84 H 78 L 114 120 H 262 L 298 84 H 360" />

              {/* Vertical/45-deg bundle B (4 parallel traces) */}
              <path d="M 140 0 V 64 L 176 100 V 210 L 140 246 V 360" />
              <path d="M 152 0 V 58 L 188 94 V 216 L 152 252 V 360" />
              <path d="M 164 0 V 52 L 200 88 V 222 L 164 258 V 360" />
              <path d="M 176 0 V 46 L 212 82 V 228 L 176 264 V 360" />

              {/* Lower horizontal/45-deg bundle C (4 parallel traces) */}
              <path d="M 0 264 H 72 L 108 300 H 244 L 280 264 H 360" />
              <path d="M 0 276 H 66 L 102 312 H 250 L 286 276 H 360" />
              <path d="M 0 288 H 60 L 96 324 H 256 L 292 288 H 360" />
              <path d="M 0 300 H 54 L 90 336 H 262 L 298 300 H 360" />

              {/* Branch stubs terminating in solder pads */}
              <path d="M 48 60 V 28 L 62 14" />
              <path d="M 312 190 H 266 L 242 214" />
              <path d="M 312 202 H 272 L 248 226" />
              <path d="M 44 176 H 92 L 112 196" />
              <path d="M 44 188 H 86 L 106 208" />

              {/* IC Chip footprint 1 (top-right quadrant of tile) */}
              <rect x="242" y="138" width="44" height="44" rx="3" />
              <path d="M 252 132 V 138 M 264 132 V 138 M 276 132 V 138" />
              <path d="M 252 182 V 188 M 264 182 V 188 M 276 182 V 188" />
              <path d="M 236 150 H 242 M 236 160 H 242 M 236 170 H 242" />
              <path d="M 286 150 H 292 M 286 160 H 292 M 286 170 H 292" />

              {/* IC Chip footprint 2 (lower-left quadrant of tile) */}
              <rect x="36" y="142" width="32" height="32" rx="2" />
              <path d="M 44 137 V 142 M 52 137 V 142 M 60 137 V 142" />
              <path d="M 44 174 V 179 M 52 174 V 179 M 60 174 V 179" />
            </g>

            {/* Solder-pad circles */}
            <g fill="#050A10" stroke="#1E5F7A" strokeOpacity="0.45" strokeWidth="1.2">
              <circle cx="62" cy="14" r="2.4" />
              <circle cx="242" cy="214" r="2.4" />
              <circle cx="248" cy="226" r="2.4" />
              <circle cx="112" cy="196" r="2.4" />
              <circle cx="106" cy="208" r="2.4" />
              <circle cx="312" cy="190" r="2.4" />
              <circle cx="312" cy="202" r="2.4" />
            </g>
          </pattern>
        </defs>

        {/* Static tiled circuit board */}
        <rect width="1440" height="900" fill="url(#pcb-tile)" />

        {/* Central IC chip footprint for power-up ripple */}
        <g stroke="#1E5F7A" strokeOpacity="0.5" strokeWidth="1.2">
          <rect x="692" y="422" width="56" height="56" rx="4" fill="#050A10" />
          <rect x="702" y="432" width="36" height="36" rx="2" fill="none" strokeOpacity="0.35" />
          <path d="M 704 415 V 422 M 715 415 V 422 M 725 415 V 422 M 736 415 V 422" />
          <path d="M 704 478 V 485 M 715 478 V 485 M 725 478 V 485 M 736 478 V 485" />
          <path d="M 685 434 H 692 M 685 445 H 692 M 685 455 H 692 M 685 466 H 692" />
          <path d="M 748 434 H 755 M 748 445 H 755 M 748 455 H 755 M 748 466 H 755" />
        </g>

        {/* Animated cyan (#38E1FF) data pulses along circuit paths */}
        <g stroke="#38E1FF" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
          {PULSE_PATHS.map((p, idx) => (
            <path
              key={idx}
              d={p.d}
              pathLength={1000}
              strokeDasharray={p.dash}
              className="pcb-pulse"
              style={{
                animationDuration: p.duration,
                animationDelay: p.delay,
              }}
            />
          ))}
        </g>
      </svg>

      {/* Slow 12s power-up glow ripple from central chip */}
      <div
        className="pcb-ripple absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[520px] h-[520px] rounded-full"
        style={{
          background:
            'radial-gradient(circle, rgba(56, 225, 255, 0.22) 0%, rgba(56, 225, 255, 0.06) 40%, transparent 70%)',
        }}
      />

      {/* Dark readability overlay (#050A10 at 55%) */}
      <div className="absolute inset-0 bg-[#050A10]/55" />

      {/* Radial vignette so edges are darker */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse at center, transparent 40%, rgba(5, 10, 16, 0.8) 100%)',
        }}
      />
    </div>
  );
};
