import React, { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Check, Copy, Github, Linkedin } from 'lucide-react';

interface ContactProps {
  email: string;
  github: string;
  linkedin: string;
}

export const Contact: React.FC<ContactProps> = ({ email, github, linkedin }) => {
  const [copied, setCopied] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  const handleCopy = () => {
    navigator.clipboard.writeText(email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="relative scroll-mt-[100px] pb-[120px] px-6 md:px-16"
    >
      <div aria-hidden="true" className="section-hairline-divider mb-[120px]" />
      {/* Soft blue glow (10% opacity) behind the Contact block */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[720px] h-[420px] rounded-full blur-[110px]"
        style={{
          background: 'radial-gradient(circle, rgba(59, 108, 255, 0.10) 0%, transparent 70%)',
        }}
      />
      <div className="relative z-10 max-w-[1180px] mx-auto">
        <motion.div
          initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="relative overflow-hidden rounded-[20px] border border-white/[0.08] bg-[#0A1119]/[0.88] p-8 sm:p-16"
        >
          {/* Single soft blue radial gradient (#3B6CFF at 8% opacity) in top-right corner */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 -right-24 h-96 w-96 rounded-full"
            style={{
              background: 'radial-gradient(circle, rgba(59, 108, 255, 0.08) 0%, transparent 70%)',
            }}
          />

          <div className="relative z-10 max-w-2xl">
            <p className="font-mono text-[11px] sm:text-[12px] uppercase tracking-[0.12em] text-mutedSoft mb-4">
              04 / Contact
            </p>
            <h2
              id="contact-heading"
              className="font-display text-[36px] sm:text-[48px] md:text-[56px] font-semibold tracking-[-0.03em] leading-[1.06] text-ink mb-4"
            >
              Let&apos;s build something together.
            </h2>
            <p className="text-[15px] sm:text-[16px] leading-[1.65] text-mutedSoft max-w-[52ch] mb-8">
              Open to high-impact AI/ML engineering roles, computer vision projects, and creative web collaborations.
            </p>

            {/* Primary white pill + secondary outline + circular GitHub/LinkedIn buttons */}
            <div className="flex flex-wrap items-center gap-3.5 mb-10">
              <a
                href={`mailto:${email}`}
                className="px-6 py-3 rounded-tag bg-ink text-base font-medium text-[14px] hover:bg-white transition-colors"
              >
                Email me
              </a>

              <button
                type="button"
                onClick={handleCopy}
                className="px-6 py-3 rounded-tag border border-white/[0.16] text-ink font-medium text-[14px] hover:border-white/30 transition-colors"
              >
                {copied ? 'Copied' : 'Copy email'}
              </button>

              <a
                href={github}
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub profile"
                className="p-3 rounded-tag border border-white/[0.12] text-mutedSoft hover:text-ink hover:border-white/25 transition-colors"
              >
                <Github className="w-4 h-4" />
              </a>

              <a
                href={linkedin}
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn profile"
                className="p-3 rounded-tag border border-white/[0.12] text-mutedSoft hover:text-ink hover:border-white/25 transition-colors"
              >
                <Linkedin className="w-4 h-4" />
              </a>
            </div>

            {/* Large copy-on-click email display */}
            <button
              type="button"
              onClick={handleCopy}
              className="group inline-flex items-center gap-3 text-left font-display text-[20px] sm:text-[26px] font-medium tracking-[-0.02em] text-ink hover:text-accent transition-colors"
            >
              <span>{email}</span>
              <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.12em] text-mutedSoft group-hover:text-accent">
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-400" />
                    <span className="text-emerald-400">Copied</span>
                  </>
                ) : (
                  <Copy className="w-3.5 h-3.5" />
                )}
              </span>
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
