import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { SkillCategory } from '../types/portfolio';
import { SectionHeader } from './SectionHeader';

interface SkillsProps {
  categories: SkillCategory[];
}

export const Skills: React.FC<SkillsProps> = ({ categories }) => {
  const shouldReduceMotion = useReducedMotion();

  const shortLabels = ['AI / ML', 'Frontend', 'Backend', 'Tools'];

  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="scroll-mt-[100px] pb-[120px] px-6 md:px-16"
    >
      <div aria-hidden="true" className="section-hairline-divider mb-[120px]" />
      <div className="max-w-[1180px] mx-auto">
        <SectionHeader
          eyebrow="02 / Capabilities"
          title="Skills & Toolkit."
          description="Core languages, machine learning frameworks, and interactive web engineering tools."
          headingId="skills-heading"
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {categories.map((cat, idx) => (
            <motion.div
              key={cat.category}
              initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.6,
                delay: shouldReduceMotion ? 0 : idx * 0.06,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="rounded-[20px] bg-[#0A1119]/[0.88] border border-white/[0.08] p-7 transition-colors duration-300 hover:border-white/[0.16]"
            >
              <div className="pb-4 mb-5 border-b border-white/[0.08]">
                <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-mutedSoft mb-1">
                  {shortLabels[idx] ?? cat.category}
                </p>
                <h3 className="font-display text-[18px] font-semibold tracking-[-0.02em] text-ink">
                  {cat.category}
                </h3>
              </div>

              <ul className="space-y-3">
                {cat.skills.map((skill) => (
                  <li
                    key={skill.name}
                    className={`text-[15px] leading-[1.6] ${
                      skill.highlight ? 'text-ink' : 'text-mutedSoft'
                    }`}
                  >
                    {skill.name}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
