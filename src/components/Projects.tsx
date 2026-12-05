import React from 'react';
import { Project } from '../types/portfolio';
import { ProjectCard } from './ProjectCard';
import { SectionHeader } from './SectionHeader';

interface ProjectsProps {
  projects: Project[];
}

export const Projects: React.FC<ProjectsProps> = ({ projects }) => {
  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="scroll-mt-[100px] pt-12 md:pt-[72px] pb-[120px] px-6 md:px-16"
    >
      <div aria-hidden="true" className="section-hairline-divider mb-0" />
      <div className="max-w-[1180px] mx-auto">
        <SectionHeader
          eyebrow="01 / Selected Work"
          title="Engineered Systems."
          description="Applied machine learning pipelines, AI-native interfaces, and real-time 3D web experiences."
          headingId="projects-heading"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
          {projects.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};
