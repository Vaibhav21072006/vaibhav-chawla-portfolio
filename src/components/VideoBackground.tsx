import React, { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';

interface VideoBackgroundProps {
  targetRef: React.RefObject<HTMLDivElement>;
}

interface NetworkInformationLike {
  saveData?: boolean;
}

export const VideoBackground: React.FC<VideoBackgroundProps> = ({ targetRef }) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const shouldReduceMotion = useReducedMotion();
  const [usePosterOnly, setUsePosterOnly] = useState(false);
  const [inContactZone, setInContactZone] = useState(false);

  // Fade in only once the hero scrolls out / post-hero wrapper enters
  const { scrollYProgress: entryProgress } = useScroll({
    target: targetRef,
    offset: ['start end', 'start 75%'],
  });
  const containerOpacity = useTransform(entryProgress, [0, 1], [0, 1]);

  // Detect reduced motion, mobile/coarse pointer, or Save-Data
  useEffect(() => {
    const isMobile =
      window.innerWidth < 768 || window.matchMedia('(pointer: coarse)').matches;
    const navConn = (navigator as Navigator & { connection?: NetworkInformationLike })
      .connection;
    const saveData = Boolean(navConn?.saveData);

    setUsePosterOnly(Boolean(shouldReduceMotion) || isMobile || saveData);
  }, [shouldReduceMotion]);

  // Pause video when tab is hidden or post-hero wrapper is offscreen
  useEffect(() => {
    if (usePosterOnly) return;

    const syncPlayback = () => {
      const video = videoRef.current;
      if (!video) return;

      const hidden = document.visibilityState === 'hidden';
      let offscreen = false;
      if (targetRef.current) {
        const rect = targetRef.current.getBoundingClientRect();
        offscreen = rect.bottom < 0 || rect.top > window.innerHeight;
      }

      if (hidden || offscreen) {
        if (!video.paused) video.pause();
      } else if (video.paused) {
        video.play().catch(() => {
          // Ignore autoplay promise rejections
        });
      }
    };

    const observer = new IntersectionObserver(syncPlayback, { threshold: 0 });
    if (targetRef.current) {
      observer.observe(targetRef.current);
    }

    document.addEventListener('visibilitychange', syncPlayback);
    syncPlayback();

    return () => {
      observer.disconnect();
      document.removeEventListener('visibilitychange', syncPlayback);
    };
  }, [targetRef, usePosterOnly]);

  // Lower overlay to 60% when Contact section is in view
  useEffect(() => {
    const contactEl = document.getElementById('contact');
    if (!contactEl) return;

    const observer = new IntersectionObserver(
      (entries) => {
        setInContactZone(entries[0]?.isIntersecting ?? false);
      },
      { threshold: 0.25 }
    );

    observer.observe(contactEl);
    return () => observer.disconnect();
  }, []);

  return (
    <motion.div
      aria-hidden="true"
      style={{ opacity: containerOpacity }}
      className="fixed inset-0 z-0 pointer-events-none overflow-hidden bg-[#08090C]"
    >
      {usePosterOnly ? (
        <img
          src="/bg/ambient-silk-poster.webp"
          alt=""
          className="w-full h-full object-cover"
        />
      ) : (
        <video
          ref={videoRef}
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          poster="/bg/ambient-silk-poster.webp"
          className="w-full h-full object-cover"
        >
          <source src="/bg/ambient-silk.webm" type="video/webm" />
          <source src="/bg/ambient-silk.mp4" type="video/mp4" />
        </video>
      )}

      {/* Dark overlay: 35% opacity across sections, 28% at Contact */}
      <div
        className="absolute inset-0 bg-[#08090C] transition-opacity duration-700"
        style={{ opacity: inContactZone ? 0.28 : 0.35 }}
      />

      {/* Vertical edge blend into #08090C */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(to bottom, #08090C 0%, transparent 16%, transparent 84%, #08090C 100%)',
        }}
      />
    </motion.div>
  );
};
