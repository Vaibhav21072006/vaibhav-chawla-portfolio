import React from 'react';

interface FooterProps {
  name: string;
  email: string;
  github: string;
  linkedin: string;
}

export const Footer: React.FC<FooterProps> = ({ name, email, github, linkedin }) => {
  return (
    <footer className="border-t border-white/[0.08] py-8 px-6 md:px-16">
      <div className="max-w-[1180px] mx-auto flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <p className="text-[13px] text-mutedSoft">
          {name} <span className="mx-1.5">·</span> © 2026
        </p>

        <div className="flex flex-wrap items-center gap-6 font-mono text-[12px] uppercase tracking-[0.12em]">
          <a
            href={github}
            target="_blank"
            rel="noreferrer"
            className="link-underline text-mutedSoft hover:text-ink transition-colors"
          >
            GitHub
          </a>
          <a
            href={linkedin}
            target="_blank"
            rel="noreferrer"
            className="link-underline text-mutedSoft hover:text-ink transition-colors"
          >
            LinkedIn
          </a>
          <a
            href={`mailto:${email}`}
            className="link-underline text-mutedSoft hover:text-ink transition-colors"
          >
            Email
          </a>
          <a
            href="#hero"
            className="link-underline text-mutedSoft hover:text-ink transition-colors"
          >
            Back to top
          </a>
        </div>
      </div>
    </footer>
  );
};
