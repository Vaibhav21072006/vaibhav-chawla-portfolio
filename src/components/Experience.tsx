import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { SectionHeader } from './SectionHeader';

interface ExperienceEntry {
  role: string;
  company: string;
  period: string;
  location: string;
  summary: string;
  highlights: string[];
}

interface CertificationEntry {
  title: string;
  issuer: string;
  year: string;
}

interface EducationInfo {
  degree: string;
  institution: string;
  timeline: string;
  status: string;
}

interface ExperienceProps {
  experience: ExperienceEntry[];
  education: EducationInfo;
  certifications: CertificationEntry[];
}

export const Experience: React.FC<ExperienceProps> = ({
  experience,
  education,
  certifications,
}) => {
  const shouldReduceMotion = useReducedMotion();

  const timelineItems = [
    ...experience.map((exp, i) => ({
      id: `exp-${i}`,
      period: exp.period,
      role: exp.role,
      org: exp.company,
      bullets: exp.highlights,
      tags: ['React', 'TypeScript', 'UI Architecture'],
      current: i === 0,
    })),
    {
      id: 'edu-0',
      period: education.timeline,
      role: education.degree,
      org: education.institution,
      bullets: [education.status],
      tags: ['AI / ML', 'Computer Vision', 'Software Engineering'],
      current: false,
    },
  ];

  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="scroll-mt-[100px] pb-[120px] px-6 md:px-16"
    >
      <div aria-hidden="true" className="section-hairline-divider mb-[120px]" />
      <div className="max-w-[1180px] mx-auto">
        <SectionHeader
          eyebrow="03 / Track Record"
          title="Experience & Education."
          description="Practical engineering experience, academic focus, and technical recognitions."
          headingId="experience-heading"
        />

        {/* Vertical Timeline */}
        <div className="relative pl-6 border-l border-white/[0.08] space-y-12 mb-16">
          {timelineItems.map((item, idx) => (
            <motion.div
              key={item.id}
              initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.6,
                delay: shouldReduceMotion ? 0 : idx * 0.06,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="group relative flex flex-col md:flex-row gap-4 md:gap-10"
            >
              {/* 8px timeline dot */}
              <span
                aria-hidden="true"
                className={`absolute -left-[29px] top-2 h-2 w-2 rounded-full transition-colors duration-200 ${
                  item.current
                    ? 'bg-accent'
                    : 'bg-white/30 group-hover:bg-ink'
                }`}
              />

              {/* Left column: 180px mono date range */}
              <div className="md:w-[180px] shrink-0 font-mono text-[12px] uppercase tracking-[0.12em] text-mutedSoft pt-1">
                {item.period}
              </div>

              {/* Right column: role, company, bullets, tech pills */}
              <div className="flex-1">
                <h3 className="font-display text-[20px] font-semibold tracking-[-0.02em] text-ink/90 group-hover:text-white transition-colors">
                  {item.role}
                </h3>
                <p className="text-[14px] font-medium text-accent mt-0.5 mb-4">
                  {item.org}
                </p>

                <ul className="space-y-2.5 mb-5 max-w-[60ch]">
                  {item.bullets.slice(0, 3).map((b, i) => (
                    <li key={i} className="text-[15px] leading-[1.65] text-mutedSoft">
                      {b}
                    </li>
                  ))}
                </ul>

                <div className="flex flex-wrap gap-2">
                  {item.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 rounded-tag bg-white/5 font-mono text-[12px] text-mutedSoft"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Certifications hairline list */}
        <motion.div
          initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="pt-8 border-t border-white/[0.08]"
        >
          <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-mutedSoft mb-4">
            Certifications &amp; Honors
          </p>
          <div className="divide-y divide-white/[0.08] border-t border-b border-white/[0.08]">
            {certifications.map((cert, i) => (
              <div
                key={i}
                className="py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-[15px]"
              >
                <span className="text-ink">{cert.title}</span>
                <span className="font-mono text-[12px] text-mutedSoft">
                  {cert.issuer} · {cert.year}
                </span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};
