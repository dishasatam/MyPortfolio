import React from 'react';
import { ArrowUp, Mail, Heart } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './SocialIcons';
import { personalInfo, navLinks } from '../data/portfolioData';

interface FooterProps {
  playClick: () => void;
}

export const Footer: React.FC<FooterProps> = ({ playClick }) => {
  const scrollToTop = () => {
    playClick();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNavClick = (href: string) => {
    playClick();
    const element = document.querySelector(href);
    if (element) element.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="relative border-t border-white/10 bg-midnight-950 pt-10 pb-8 overflow-hidden">
      {/* Top subtle glow line */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-[1px] bg-gradient-to-r from-transparent via-cyber-cyan/40 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-8 border-b border-white/5">
          
          {/* Identity & Bio Column */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-xl bg-gradient-to-tr from-midnight-900 to-midnight-800 border border-cyber-cyan/40 flex items-center justify-center shadow-[0_0_15px_rgba(0,245,255,0.2)]">
                <span className="font-display font-extrabold text-lg text-gradient-cyan-violet">
                  DS
                </span>
              </div>
              <div>
                <span className="font-display font-bold text-lg text-white tracking-tight block">
                  DISHA SATAM
                </span>
                <span className="text-xs font-mono tracking-widest text-cyber-cyan uppercase block -mt-0.5 font-semibold">
                  BEYOND CODE
                </span>
              </div>
            </div>

            <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-sm">
              Full-Stack Developer, MCA Candidate, and Cloud &amp; AI Enthusiast building modern, performant, and intelligent digital experiences.
            </p>

            <div className="flex items-center gap-3 pt-2">
              <a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                onClick={playClick}
                className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 hover:border-cyber-cyan/40 hover:text-cyber-cyan flex items-center justify-center text-slate-300 transition-all"
                aria-label="LinkedIn"
              >
                <LinkedinIcon className="w-5 h-5" />
              </a>
              <a
                href={personalInfo.github}
                target="_blank"
                rel="noopener noreferrer"
                onClick={playClick}
                className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 hover:border-cyber-cyan/40 hover:text-cyber-cyan flex items-center justify-center text-slate-300 transition-all"
                aria-label="GitHub"
              >
                <GithubIcon className="w-5 h-5" />
              </a>
              <a
                href={`mailto:${personalInfo.email}`}
                onClick={playClick}
                className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 hover:border-cyber-cyan/40 hover:text-cyber-cyan flex items-center justify-center text-slate-300 transition-all"
                aria-label="Email"
              >
                <Mail className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Nav Links */}
          <div className="md:col-span-4">
            <h4 className="text-xs sm:text-sm font-mono uppercase tracking-widest text-slate-200 mb-4 font-bold">
              Navigation
            </h4>
            <div className="grid grid-cols-2 gap-2 text-sm">
              {navLinks.map((link) => (
                <button
                  key={link.name}
                  onClick={() => handleNavClick(link.href)}
                  className="text-left text-slate-300 hover:text-cyber-cyan transition-colors py-1 font-medium"
                >
                  {link.name}
                </button>
              ))}
            </div>
          </div>

          {/* Back to top card */}
          <div className="md:col-span-3 flex flex-col justify-between items-start md:items-end">
            <div>
              <h4 className="text-xs sm:text-sm font-mono uppercase tracking-widest text-slate-200 mb-2 font-bold">
                Location
              </h4>
              <p className="text-sm text-slate-300 font-medium">
                Sindhudurg, Maharashtra, India
              </p>
            </div>

            <button
              onClick={scrollToTop}
              className="mt-6 md:mt-0 inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-xs sm:text-sm font-mono text-slate-200 hover:text-cyber-cyan hover:border-cyber-cyan/40 transition-all"
            >
              <span>Back to Top</span>
              <ArrowUp className="w-4 h-4" />
            </button>
          </div>

        </div>

        {/* Copyright Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs sm:text-sm font-mono text-slate-400">
          <div>
            &copy; {new Date().getFullYear()} Disha Dattaguru Satam. All Rights Reserved.
          </div>
          <div className="flex items-center gap-1.5 text-slate-400">
            <span>Crafted with React, Three.js, TypeScript &amp; Tailwind</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
