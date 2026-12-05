import React, { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from 'framer-motion';

interface SectionBackgroundProps {
  targetRef: React.RefObject<HTMLDivElement>;
}

export const SectionBackground: React.FC<SectionBackgroundProps> = ({ targetRef }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();
  const [isPaused, setIsPaused] = useState(false);
  const [isTouchDevice, setIsTouchDevice] = useState(false);

  // Fade in only once the post-hero wrapper enters the viewport
  const { scrollYProgress: entryProgress } = useScroll({
    target: targetRef,
    offset: ['start end', 'start 35%'],
  });
  const bgOpacity = useTransform(entryProgress, [0, 1], [0, 1]);

  // Scroll-linked aurora shift across post-hero sections
  const { scrollYProgress: sectionProgress } = useScroll({
    target: targetRef,
    offset: ['start start', 'end end'],
  });
  const smoothProgress = useSpring(sectionProgress, { stiffness: 40, damping: 20 });
  const auroraY = useTransform(smoothProgress, [0, 0.5, 1], ['0%', '-6%', '2%']);
  const auroraX = useTransform(smoothProgress, [0, 0.5, 1], ['0%', '4%', '-2%']);
  const auroraHue = useTransform(smoothProgress, [0, 0.5, 1], ['hue-rotate(0deg)', 'hue-rotate(18deg)', 'hue-rotate(0deg)']);

  // Pause animations when tab is hidden or wrapper is offscreen
  useEffect(() => {
    const updatePauseState = () => {
      const hidden = document.visibilityState === 'hidden';
      let offscreen = false;
      if (targetRef.current) {
        const rect = targetRef.current.getBoundingClientRect();
        offscreen = rect.bottom < 0 || rect.top > window.innerHeight;
      }
      setIsPaused(hidden || offscreen);
    };

    const observer = new IntersectionObserver(
      () => {
        updatePauseState();
      },
      { threshold: 0 }
    );

    if (targetRef.current) {
      observer.observe(targetRef.current);
    }

    document.addEventListener('visibilitychange', updatePauseState);
    updatePauseState();

    return () => {
      observer.disconnect();
      document.removeEventListener('visibilitychange', updatePauseState);
    };
  }, [targetRef]);

  // Cursor spotlight with rAF-throttled mousemove + lerp smoothing (disabled on touch & reduced motion)
  useEffect(() => {
    const coarse = window.matchMedia('(pointer: coarse)').matches || 'ontouchstart' in window;
    setIsTouchDevice(coarse);
    if (coarse || shouldReduceMotion) return;

    let targetX = -999;
    let targetY = -999;
    let currentX = -999;
    let currentY = -999;
    let rafId = 0;
    let active = false;

    const tick = () => {
      currentX += (targetX - currentX) * 0.12;
      currentY += (targetY - currentY) * 0.12;

      if (containerRef.current) {
        containerRef.current.style.setProperty('--mx', `${currentX.toFixed(1)}px`);
        containerRef.current.style.setProperty('--my', `${currentY.toFixed(1)}px`);
      }

      if (Math.abs(targetX - currentX) > 0.2 || Math.abs(targetY - currentY) > 0.2) {
        rafId = requestAnimationFrame(tick);
      } else {
        active = false;
      }
    };

    const handleMouseMove = (e: MouseEvent) => {
      targetX = e.clientX;
      targetY = e.clientY;
      if (currentX === -999) {
        currentX = targetX;
        currentY = targetY;
      }
      if (!active) {
        active = true;
        rafId = requestAnimationFrame(tick);
      }
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, [shouldReduceMotion]);

  return (
    <motion.div
      ref={containerRef}
      aria-hidden="true"
      style={{ opacity: bgOpacity }}
      className={`fixed inset-0 pointer-events-none z-0 overflow-hidden ${
        isPaused || shouldReduceMotion ? 'aurora-paused' : ''
      }`}
    >
      {/* Layer 1: Solid base #08090C */}
      <div className="absolute inset-0 bg-[#08090C]" />

      {/* Layer 2: Ambient aurora (3 huge soft radial gradients, 6-9% opacity, blur(120px)) */}
      <motion.div
        style={
          shouldReduceMotion
            ? undefined
            : { x: auroraX, y: auroraY, filter: auroraHue }
        }
        className="absolute inset-0"
      >
        <div
          className="aurora-blob-a absolute -top-[18%] left-[8%] w-[820px] h-[820px] rounded-full blur-[120px]"
          style={{
            background: 'radial-gradient(circle, rgba(59, 108, 255, 0.08) 0%, transparent 70%)',
          }}
        />
        <div
          className="aurora-blob-b absolute top-[28%] -right-[10%] w-[780px] h-[780px] rounded-full blur-[120px]"
          style={{
            background: 'radial-gradient(circle, rgba(99, 102, 241, 0.07) 0%, transparent 70%)',
          }}
        />
        <div
          className="aurora-blob-c absolute -bottom-[20%] left-[25%] w-[860px] h-[860px] rounded-full blur-[120px]"
          style={{
            background: 'radial-gradient(circle, rgba(59, 108, 255, 0.065) 0%, transparent 70%)',
          }}
        />
      </motion.div>

      {/* Layer 3: Dot grid (1px dots, 28px spacing, 6% opacity) + cursor spotlight (18% opacity, 320px mask) */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage: 'radial-gradient(rgba(255, 255, 255, 0.06) 1px, transparent 1px)',
          backgroundSize: '28px 28px',
        }}
      />
      {!isTouchDevice && !shouldReduceMotion && (
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: 'radial-gradient(rgba(255, 255, 255, 0.18) 1px, transparent 1px)',
            backgroundSize: '28px 28px',
            WebkitMaskImage:
              'radial-gradient(320px circle at var(--mx, -999px) var(--my, -999px), #000 0%, transparent 75%)',
            maskImage:
              'radial-gradient(320px circle at var(--mx, -999px) var(--my, -999px), #000 0%, transparent 75%)',
          }}
        />
      )}

      {/* Layer 4: Static film grain at 3% opacity with mix-blend-mode: overlay */}
      <div
        className="absolute inset-0 opacity-[0.03] mix-blend-overlay"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='1'/%3E%3C/svg%3E\")",
        }}
      />
    </motion.div>
  );
};
