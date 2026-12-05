export interface Project {
  id: string;
  title: string;
  tagline: string;
  description: string;
  status: 'Live' | 'In Progress' | 'Completed';
  category: 'AI / ML' | 'Computer Vision' | 'Spatial & AR' | 'Algorithms' | 'Full Stack' | '3D & Game Dev';
  techStack: string[];
  features: string[];
  challenges: string;
  solutions: string;
  githubUrl?: string;
  liveUrl?: string;
  demoUrl?: string;
  thumbnail?: string;
  modelUrl?: string;
  featured: boolean;
}

export interface SkillCategory {
  category: string;
  skills: { name: string; level: number; highlight?: boolean }[];
}