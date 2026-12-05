import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Project } from '../types/portfolio';
import { AvatarThumbnail3D } from './AvatarThumbnail3D';

interface ProjectCardProps {
  project: Project;
  index: number;
}

export const ProjectCard: React.FC<ProjectCardProps> = ({ project, index }) => {
  const shouldReduceMotion = useReducedMotion();
  const formattedIndex = String(index + 1).padStart(2, '0');
  const targetUrl = project.liveUrl || project.githubUrl;

  return (
    <motion.article
      initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{
        duration: 0.6,
        delay: shouldReduceMotion ? 0 : index * 0.06,
        ease: [0.22, 1, 0.36, 1],
      }}
      className="group flex flex-col h-full rounded-[20px] bg-[#0A1119]/[0.88] border border-white/[0.08] overflow-hidden p-0 transition-all duration-300 hover:-translate-y-1 hover:border-white/[0.16]"
    >
      {/* Media on top: uniform 16/10 ratio, hairline below */}
      {project.modelUrl && <AvatarThumbnail3D modelUrl={project.modelUrl} />}

      {project.thumbnail && (
        <div className="w-full aspect-[16/10] overflow-hidden border-b border-white/[0.08] bg-[#0E1015]">
          <img
            src={project.thumbnail}
            alt={`${project.title} preview`}
            loading="lazy"
            onError={(e) => {
              const img = e.currentTarget;
              if (!img.dataset.fallback) {
                img.dataset.fallback = '1';
                img.src = img.src.replace('maxresdefault.jpg', 'hqdefault.jpg');
              }
            }}
            className="w-full h-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]"
          />
        </div>
      )}

      {/* Content area (28px padding), flex-col to pin tags & footer to bottom */}
      <div className="p-7 flex flex-col flex-1">
        {/* Top line: index / category on left, Live dot on right */}
        <div className="flex items-center justify-between gap-4 mb-4">
          <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-mutedSoft">
            {formattedIndex} / {project.category}
          </span>

          {project.status === 'Live' && (
            <span className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.12em] text-ink">
              <span className="h-2 w-2 rounded-full bg-emerald-400" />
              Live
            </span>
          )}
        </div>

        {/* Title (28px, weight 600), Tagline (14px muted), Description (15px muted, max 3 lines) */}
        <h3 className="font-display text-[28px] font-semibold tracking-[-0.03em] leading-[1.15] text-ink mb-1.5">
          {project.title}
        </h3>
        <p className="text-[14px] text-mutedSoft mb-4">{project.tagline}</p>
        <p className="text-[15px] leading-[1.65] text-mutedSoft line-clamp-3 mb-6">
          {project.description}
        </p>

        {/* Challenge / Solution rows */}
        <div className="border-t border-white/[0.08] mb-6">
          <div className="py-3 flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-4 border-b border-white/[0.08]">
            <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-mutedSoft w-20 shrink-0">
              Challenge
            </span>
            <p className="text-[14px] leading-[1.6] text-ink/90">{project.challenges}</p>
          </div>
          <div className="py-3 flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-4 border-b border-white/[0.08]">
            <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-mutedSoft w-20 shrink-0">
              Solution
            </span>
            <p className="text-[14px] leading-[1.6] text-ink/90">{project.solutions}</p>
          </div>
        </div>

        {/* Pinned bottom: Tech stack pills + Footer link */}
        <div className="mt-auto pt-2">
          <div className="flex flex-wrap gap-2 mb-6">
            {project.techStack.map((tech) => (
              <span
                key={tech}
                className="px-3 py-1 rounded-tag bg-white/5 font-mono text-[12px] text-mutedSoft"
              >
                {tech}
              </span>
            ))}
          </div>

          {(targetUrl || project.demoUrl) && (
            <div className="flex flex-wrap items-center gap-6">
              {targetUrl && (
                <a
                  href={targetUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="group/link link-underline inline-flex items-center gap-1.5 text-[14px] font-medium text-accent"
                >
                  <span>View project</span>
                  <span
                    aria-hidden="true"
                    className="inline-block transition-transform duration-200 group-hover/link:translate-x-[2px] group-hover/link:-translate-y-[2px]"
                  >
                    ↗
                  </span>
                </a>
              )}
              {project.demoUrl && (
                <a
                  href={project.demoUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="group/demo link-underline inline-flex items-center gap-1.5 text-[14px] font-medium text-mutedSoft hover:text-ink transition-colors"
                >
                  <span>Live demo</span>
                  <span
                    aria-hidden="true"
                    className="inline-block transition-transform duration-200 group-hover/demo:translate-x-[2px] group-hover/demo:-translate-y-[2px]"
                  >
                    ↗
                  </span>
                </a>
              )}
            </div>
          )}
        </div>
      </div>
    </motion.article>
  );
};
