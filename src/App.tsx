import { useEffect, useState } from 'react';
import Lenis from '@studio-freight/lenis';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { motion, MotionConfig } from 'framer-motion';
import { LaptopKeynoteExperience } from './components/LaptopKeynoteExperience';
import { Navbar } from './components/Navbar';
import { CircuitBackground } from './components/CircuitBackground';
import { Projects } from './components/Projects';
import { Skills } from './components/Skills';
import { Experience } from './components/Experience';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { PERSONAL_INFO, PROJECTS, SKILL_CATEGORIES, EXPERIENCE, CERTIFICATIONS } from './data/resumeData';

export default function App() {
  const [copiedEmail, setCopiedEmail] = useState(false);

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    lenis.on('scroll', ScrollTrigger.update);

    const handleAnchorClick = (e: MouseEvent) => {
      const anchor = (e.target as HTMLElement | null)?.closest('a[href^="#"]') as HTMLAnchorElement | null;
      if (!anchor) return;
      const hash = anchor.getAttribute('href');
      if (!hash || hash === '#') return;
      const targetEl = document.querySelector(hash);
      if (targetEl) {
        e.preventDefault();
        lenis.scrollTo(targetEl as HTMLElement, { offset: 0 });
      }
    };
    document.addEventListener('click', handleAnchorClick);

    let rafId = 0;
    function raf(time: number) {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    }
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      document.removeEventListener('click', handleAnchorClick);
      lenis.off('scroll', ScrollTrigger.update);
      lenis.destroy();
    };
  }, []);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(PERSONAL_INFO.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 3000);
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-transparent text-ink">
        {/* Faint noise texture only */}
        <div aria-hidden="true" className="fixed inset-0 pointer-events-none bg-faint-noise z-0" />

        <Navbar />

        <main className="relative z-10">
          <LaptopKeynoteExperience>
            <section
              id="hero"
              aria-labelledby="hero-heading"
              className="relative min-h-screen flex flex-col justify-center px-6 md:px-16 pt-20"
            >
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-r from-base/90 via-base/55 to-transparent pointer-events-none"
              />

              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                className="relative z-10 max-w-[60ch]"
              >
                <p className="font-mono text-[12px] uppercase tracking-[0.16em] text-muted mb-5">
                  AI/ML &amp; Creative Web Architecture
                </p>

                <h1
                  id="hero-heading"
                  className="font-display text-5xl sm:text-7xl md:text-[64px] font-semibold tracking-[-0.03em] text-ink mb-5 leading-[1.02]"
                >
                  {PERSONAL_INFO.name}
                </h1>

                <p className="text-[15px] sm:text-[17px] text-muted max-w-[60ch] leading-[1.65] mb-8">
                  {PERSONAL_INFO.tagline}
                </p>

                <div className="flex flex-wrap items-center gap-6">
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="px-5 py-2.5 rounded-tag bg-ink text-base font-medium text-[14px] hover:bg-white transition-colors"
                  >
                    {copiedEmail ? 'Email copied' : 'Get in touch'}
                  </button>

                  <a
                    href="#projects"
                    className="link-underline text-[14px] font-medium text-accent"
                  >
                    Selected work ↗
                  </a>

                  <a
                    href={PERSONAL_INFO.github}
                    target="_blank"
                    rel="noreferrer"
                    className="link-underline text-[14px] text-muted hover:text-ink transition-colors"
                  >
                    GitHub
                  </a>

                  <a
                    href={PERSONAL_INFO.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className="link-underline text-[14px] text-muted hover:text-ink transition-colors"
                  >
                    LinkedIn
                  </a>
                </div>
              </motion.div>
            </section>
          </LaptopKeynoteExperience>

          {/* Post-hero sections with CircuitBackground */}
          <div className="relative bg-transparent">
            <CircuitBackground />

            <div className="relative z-[1] bg-transparent">
              <Projects projects={PROJECTS} />

              <Skills categories={SKILL_CATEGORIES} />

              <Experience
                experience={EXPERIENCE}
                education={PERSONAL_INFO.education}
                certifications={CERTIFICATIONS}
              />

              <Contact
                email={PERSONAL_INFO.email}
                github={PERSONAL_INFO.github}
                linkedin={PERSONAL_INFO.linkedin}
              />

              <Footer
                name={PERSONAL_INFO.name}
                email={PERSONAL_INFO.email}
                github={PERSONAL_INFO.github}
                linkedin={PERSONAL_INFO.linkedin}
              />
            </div>
          </div>
        </main>
      </div>
    </MotionConfig>
  );
}