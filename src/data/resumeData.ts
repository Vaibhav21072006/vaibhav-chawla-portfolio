import { Project, SkillCategory } from '../types/portfolio';

export const PERSONAL_INFO = {
  name: "Vaibhav Chawla",
  role: "AI/ML Engineer & Creative Web Developer",
  tagline: "Bridging Artificial Intelligence, Computer Vision, and Immersive Digital Experiences.",
  email: "vaibhavchawla1201@gmail.com",
  phone: "+91 9310966968",
  linkedin: "https://www.linkedin.com/in/vaibhav-chawla-376b0731a/",
  github: "https://github.com/Vaibhav21072006",
  location: "India",
  education: {
    degree: "Bachelor of Computer Applications (BCA) — AIML Specialization",
    institution: "Manav Rachna International Institute of Research and Studies",
    timeline: "2024 — 2027 (Expected)",
    status: "Active Thesis & Applied Research"
  }
};

export const PROJECTS: Project[] = [
  {
    id: "interview-elite",
    title: "Interview Elite",
    tagline: "AI-Powered Technical Mock Interview & Resume Diagnostic Platform",
    description: "An end-to-end intelligent career preparation ecosystem leveraging Google's Gemini API to simulate dynamic, multi-turn technical interviews and deliver deep actionable resume analytics.",
    status: "Live",
    category: "AI / ML",
    techStack: ["React", "TypeScript", "Tailwind CSS", "Gemini API", "Vercel"],
    features: [
      "Simulates 6 custom context-aware interview questions dynamic to user domain",
      "Real-time evaluation of verbal and technical completeness",
      "Gemini-backed resume parser rendering actionable strength/gap feedback",
      "Sub-second API response orchestrator"
    ],
    challenges: "Managing state across multi-turn conversational AI without losing interview context or exceeding API rate limits.",
    solutions: "Designed a lightweight token sliding window and custom queueing mechanism in TypeScript for seamless context preservation.",
    githubUrl: "https://github.com/Vaibhav21072006",
    liveUrl: "https://youtu.be/-l5Zg09lFTY?si=wRwDaYve3sEwXnz8",
    thumbnail: "/interview-elite-thumbnail.jpg",
    featured: true
  },
  {
    id: "khojx",
    title: "KhojX AI",
    tagline: "Every Trace. Every Clue. One Investigation.",
    description: "An intelligent search and investigation platform built to connect every trace and clue—surfacing relevant insights and synthesizing complex information with AI.",
    status: "Live",
    category: "AI / ML",
    techStack: ["React", "TypeScript", "Tailwind CSS", "AI Search", "Vercel"],
    features: [
      "Fast semantic search and contextual query understanding",
      "Clean, responsive interface built for rapid information discovery",
      "Structured result synthesis and smart filtering"
    ],
    challenges: "Delivering low-latency semantic results while keeping the search experience intuitive and distraction-free.",
    solutions: "Optimized query pipelines and built a streamlined React + TypeScript UI with instant feedback states.",
    githubUrl: "https://github.com/Vaibhav21072006",
    liveUrl: "https://khojx-ai.vercel.app/",
    demoUrl: "https://youtu.be/JjyVh5vUEJA?si=L_I2UH85b95zQv3J",
    thumbnail: "https://img.youtube.com/vi/JjyVh5vUEJA/maxresdefault.jpg",
    featured: true
  },
  {
    id: "porthole",
    title: "Porthole",
    tagline: "Interactive Digital Window & Real-Time Visual Workspace",
    description: "A modern web platform crafted as a focused digital porthole—combining sleek visual architecture, smooth motion, and real-time interactive workflows.",
    status: "Completed",
    category: "Full Stack",
    techStack: ["React", "TypeScript", "Tailwind CSS", "Framer Motion", "Vite"],
    features: [
      "Fluid, high-frame-rate motion choreography and glassmorphic UI",
      "Modular component architecture for responsive multi-device layouts",
      "Clean state management and interactive data views"
    ],
    challenges: "Maintaining smooth 60 FPS transitions across layered glassmorphic surfaces and dynamic layouts.",
    solutions: "Leveraged GPU-accelerated transforms and lightweight Framer Motion springs for responsive interactions.",
    githubUrl: "https://github.com/Vaibhav21072006",
    liveUrl: "https://youtu.be/xHTzV9O-wt4?si=E_7k2jDLHKmAYpZj",
    thumbnail: "https://img.youtube.com/vi/xHTzV9O-wt4/maxresdefault.jpg",
    featured: true
  },
  {
    id: "fitwit",
    title: "Fitwit",
    tagline: "AI Fashion Studio — Body Scanning, Virtual Try-On & Colour Intelligence",
    description: "An AI-powered fashion studio featuring body scanning, virtual try-on, skin-tone colour intelligence, and weather-aware styling tailored to each user's body, tone, and occasion.",
    status: "Completed",
    category: "AI / ML",
    techStack: ["React", "TypeScript", "Computer Vision", "Virtual Try-On", "Tailwind CSS"],
    features: [
      "AI body scanning and personalized body profile generation",
      "Interactive Try-On Studio with skin-tone colour intelligence",
      "AI Stylist and weather-aware outfit recommendations"
    ],
    challenges: "Accurately mapping body proportions, skin-tone palettes, and garment previews into a cohesive luxury web experience.",
    solutions: "Combined computer-vision body profiling with a tailored AI stylist pipeline and high-contrast editorial UI.",
    githubUrl: "https://github.com/Vaibhav21072006",
    thumbnail: "/fitwit-thumbnail.jpg",
    featured: true
  },
  {
    id: "3d-game",
    title: "Untitled 3D Game",
    tagline: "Currently Building — Interactive 3D Web/Engine Game Experience",
    description: "Currently working on an interactive 3D game featuring real-time physics, dynamic lighting, custom 3D assets, and responsive player controls.",
    status: "In Progress",
    category: "3D & Game Dev",
    techStack: ["Three.js", "React Three Fiber", "TypeScript", "WebGL", "GLSL"],
    features: [
      "Real-time 3D environment with dynamic camera and lighting",
      "Custom physics, collision handling, and smooth character/object controls",
      "GPU-accelerated rendering targeting consistent 60 FPS"
    ],
    challenges: "Balancing rich 3D visual fidelity and physics calculations with smooth frame rates in real time.",
    solutions: "Optimizing draw calls, instanced geometry, and frame-independent physics loops for fluid gameplay.",
    githubUrl: "https://github.com/Vaibhav21072006",
    modelUrl: "/avatar.glb",
    featured: true
  }
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    category: "AI & Machine Learning",
    skills: [
      { name: "Gemini API Integration", level: 92, highlight: true },
      { name: "Computer Vision (OpenCV)", level: 85, highlight: true },
      { name: "Deep Learning (PyTorch/TF)", level: 80 },
      { name: "Pose Estimation & Keypoints", level: 82 }
    ]
  },
  {
    category: "Frontend & Creative Engineering",
    skills: [
      { name: "React / Vite", level: 90, highlight: true },
      { name: "TypeScript", level: 88, highlight: true },
      { name: "Tailwind CSS", level: 95 },
      { name: "GSAP & Framer Motion", level: 85, highlight: true }
    ]
  },
  {
    category: "Programming & Backend",
    skills: [
      { name: "Python", level: 90 },
      { name: "Java", level: 82 },
      { name: "C", level: 75 },
      { name: "SQL & Relational DBs", level: 85 }
    ]
  },
  {
    category: "Spatial, AR & Design",
    skills: [
      { name: "Snapchat Lens Studio", level: 88, highlight: true },
      { name: "Tableau Data Viz", level: 80 },
      { name: "Video Production & Editing", level: 90 },
      { name: "UI/UX & Prototyping", level: 85 }
    ]
  }
];

export const EXPERIENCE = [
  {
    role: "Web Developer Intern",
    company: "RL Group (Air Canada GSA)",
    period: "2 Months (2025)",
    location: "India",
    summary: "Supported digital infrastructure for Air Canada's General Sales Agent (GSA) operations, improving operational web portals and internal user workflows.",
    highlights: [
      "Optimized frontend components for high reliability across operational units.",
      "Collaborated with cross-functional support teams managing high-volume airline query systems.",
      "Refactored legacy UI sections into clean, modular, modern web modules."
    ]
  }
];

export const CERTIFICATIONS = [
  { title: "AWS Blockchain Node Runners", issuer: "BNB Chain / AWS", year: "2024" },
  { title: "Snapchat AR Developer Certificate", issuer: "Snap Inc.", year: "2024" },
  { title: "Tableau Data Visualization Specialist", issuer: "Tableau Workshop", year: "2024" },
  { title: "ACE Hack Pre-Meetup", issuer: "Microsoft Gurgaon", year: "2024" },
  { title: "Hack or Crack Hackathon Finalist", issuer: "Tech Community", year: "2024" }
];