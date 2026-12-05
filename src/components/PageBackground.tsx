import React from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';

interface PageBackgroundProps {
  targetRef: React.RefObject<HTMLDivElement>;
}

export const PageBackground: React.FC<PageBackgroundProps> = ({ targetRef }) => {
  const shouldReduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: targetRef,
    offset: ['start end', 'start 80%'],
  });
  const opacity = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <motion.div
      aria-hidden="true"
      style={{ opacity }}
      className={`fixed inset-0 z-0 pointer-events-none overflow-hidden bg-[#08090C] ${
        shouldReduceMotion ? 'aurora-paused' : ''
      }`}
    >
      {/* Orb 1: Blue #3B6CFF (22% opacity, 760px, blur 100px) */}
      <div
        className="orb-drift-1 absolute -top-[12%] left-[5%] w-[760px] h-[760px] rounded-full blur-[100px]"
        style={{
          background: 'radial-gradient(circle, rgba(59, 108, 255, 0.22) 0%, transparent 70%)',
        }}
      />

      {/* Orb 2: Indigo #6366F1 (20% opacity, 680px, blur 100px) */}
      <div
        className="orb-drift-2 absolute top-[26%] -right-[8%] w-[680px] h-[680px] rounded-full blur-[100px]"
        style={{
          background: 'radial-gradient(circle, rgba(99, 102, 241, 0.20) 0%, transparent 70%)',
        }}
      />

      {/* Orb 3: Cyan #22D3EE (18% opacity, 620px, blur 100px) */}
      <div
        className="orb-drift-3 absolute -bottom-[14%] left-[24%] w-[620px] h-[620px] rounded-full blur-[100px]"
        style={{
          background: 'radial-gradient(circle, rgba(34, 211, 238, 0.18) 0%, transparent 70%)',
        }}
      />
    </motion.div>
  );
};
