import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';

interface SectionHeaderProps {
  eyebrow: string;
  title: string;
  description: string;
  headingId: string;
}

export const SectionHeader: React.FC<SectionHeaderProps> = ({
  eyebrow,
  title,
  description,
  headingId,
}) => {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.div
      initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="mb-12"
    >
      <p className="font-mono text-[11px] sm:text-[12px] uppercase tracking-[0.12em] text-mutedSoft mb-4">
        {eyebrow}
      </p>
      <h2
        id={headingId}
        className="font-display text-[36px] sm:text-[48px] md:text-[56px] font-semibold tracking-[-0.03em] leading-[1.06] text-ink mb-4"
      >
        {title}
      </h2>
      <p className="text-[15px] sm:text-[16px] leading-[1.65] text-mutedSoft max-w-[52ch]">
        {description}
      </p>
    </motion.div>
  );
};
