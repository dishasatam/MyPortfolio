import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Download, Volume2, VolumeX, Moon, Sun, ArrowUpRight } from 'lucide-react';
import { navLinks, personalInfo } from '../data/portfolioData';

interface NavbarProps {
  activeSection: string;
  theme: 'dark' | 'light';
  toggleTheme: () => void;
  soundEnabled: boolean;
  toggleSound: () => void;
  playClick: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeSection,
  theme,
  toggleTheme,
  soundEnabled,
  toggleSound,
  playClick,
}) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (href: string) => {
    playClick();
    setMobileMenuOpen(false);
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        scrolled
          ? 'py-3 bg-midnight-950/85 backdrop-blur-md border-b border-white/10 shadow-[0_4px_30px_rgba(0,0,0,0.5)]'
          : 'py-5 bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo / Monogram */}
          <a
            href="#"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('#');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="flex items-center gap-3 group focus:outline-none"
          >
            <div className="relative w-10 h-10 rounded-xl bg-gradient-to-tr from-midnight-900 to-midnight-800 border border-cyber-cyan/40 flex items-center justify-center transition-transform duration-300 group-hover:scale-105 group-hover:border-cyber-cyan shadow-[0_0_15px_rgba(0,245,255,0.2)]">
              <span className="font-display font-extrabold text-base text-gradient-cyan-violet">
                DS
              </span>
              <div className="absolute -top-1 -right-1 w-2 h-2 rounded-full bg-cyber-cyan animate-pulse" />
            </div>
            <div className="flex flex-col">
              <span className="font-display font-bold text-base sm:text-lg tracking-tight text-slate-100 group-hover:text-cyber-cyan transition-colors">
                DISHA SATAM
              </span>
              <span className="text-xs font-mono tracking-widest text-slate-400 uppercase -mt-0.5">
                BEYOND CODE
              </span>
            </div>
          </a>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-1.5 bg-midnight-900/70 border border-white/10 px-3.5 py-2 rounded-full backdrop-blur-md shadow-inner">
            {navLinks.map((link) => {
              const isActive = activeSection === link.href.replace('#', '');
              return (
                <button
                  key={link.name}
                  onClick={() => handleNavClick(link.href)}
                  className={`relative px-4 py-2 rounded-full text-xs sm:text-sm font-semibold tracking-wide transition-all duration-200 ${
                    isActive
                      ? 'text-white'
                      : 'text-slate-300 hover:text-white hover:bg-white/5'
                  }`}
                >
                  {isActive && (
                    <motion.div
                      layoutId="activeNavPill"
                      className="absolute inset-0 rounded-full bg-gradient-to-r from-cyber-cyan/20 to-electric-violet/30 border border-cyber-cyan/40 -z-10"
                      transition={{ type: 'spring', stiffness: 350, damping: 30 }}
                    />
                  )}
                  {link.name}
                </button>
              );
            })}
          </nav>

          {/* Actions: Sound, Theme, Resume CTA */}
          <div className="hidden sm:flex items-center gap-2.5">
            {/* Audio Toggle */}
            <button
              onClick={() => {
                toggleSound();
                playClick();
              }}
              title={soundEnabled ? 'Mute sound effects' : 'Enable sound effects'}
              className={`p-2.5 rounded-xl border transition-all text-xs flex items-center justify-center ${
                soundEnabled
                  ? 'border-cyber-cyan/60 bg-cyber-cyan/10 text-cyber-cyan shadow-[0_0_12px_rgba(0,245,255,0.25)]'
                  : 'border-white/10 bg-midnight-900/50 text-slate-300 hover:text-slate-100 hover:border-white/20'
              }`}
            >
              {soundEnabled ? <Volume2 className="w-4 h-4 sm:w-5 sm:h-5" /> : <VolumeX className="w-4 h-4 sm:w-5 sm:h-5" />}
            </button>

            {/* Dark/Light Theme Toggle */}
            <button
              onClick={() => {
                toggleTheme();
                playClick();
              }}
              title={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
              className="p-2.5 rounded-xl border border-white/10 bg-midnight-900/50 text-slate-300 hover:text-white hover:border-white/20 transition-all"
            >
              {theme === 'dark' ? <Sun className="w-4 h-4 sm:w-5 sm:h-5 text-amber-300" /> : <Moon className="w-4 h-4 sm:w-5 sm:h-5 text-slate-700" />}
            </button>

            {/* Download Resume Button */}
            <a
              href={personalInfo.resumePath}
              download="Disha_Satam_Resume.pdf"
              onClick={playClick}
              className="group relative inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold tracking-wide overflow-hidden border border-cyber-cyan/40 bg-midnight-900/80 hover:bg-cyber-cyan/15 transition-all duration-300 text-cyber-cyan shadow-[0_0_15px_rgba(0,245,255,0.15)] hover:shadow-[0_0_20px_rgba(0,245,255,0.3)] hover:border-cyber-cyan"
            >
              <Download className="w-4 h-4 transition-transform group-hover:-translate-y-0.5" />
              <span>Resume</span>
            </a>
          </div>

          {/* Mobile Hamburger Button */}
          <div className="flex items-center gap-2 lg:hidden">
            <button
              onClick={() => {
                toggleSound();
                playClick();
              }}
              className="p-2 rounded-lg border border-white/10 text-slate-300"
              aria-label="Sound Toggle"
            >
              {soundEnabled ? <Volume2 className="w-4 h-4 text-cyber-cyan" /> : <VolumeX className="w-4 h-4 text-slate-400" />}
            </button>

            <button
              onClick={() => {
                toggleTheme();
                playClick();
              }}
              className="p-2 rounded-lg border border-white/10 text-slate-300"
              aria-label="Theme Toggle"
            >
              {theme === 'dark' ? <Sun className="w-4 h-4 text-amber-300" /> : <Moon className="w-4 h-4" />}
            </button>

            <button
              onClick={() => {
                playClick();
                setMobileMenuOpen(!mobileMenuOpen);
              }}
              className="p-2.5 rounded-xl border border-white/10 bg-midnight-900/80 text-slate-100 hover:text-cyber-cyan"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Navigation */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden border-b border-white/10 bg-midnight-950/98 backdrop-blur-2xl px-5 py-6 overflow-hidden shadow-2xl"
          >
            <div className="flex flex-col gap-2.5">
              {navLinks.map((link) => {
                const isActive = activeSection === link.href.replace('#', '');
                return (
                  <button
                    key={link.name}
                    onClick={() => handleNavClick(link.href)}
                    className={`flex items-center justify-between px-4 py-3.5 rounded-2xl text-base font-bold transition-colors ${
                      isActive
                        ? 'bg-cyber-cyan/15 text-cyber-cyan border border-cyber-cyan/30'
                        : 'text-slate-200 hover:bg-white/5 hover:text-white'
                    }`}
                  >
                    <span>{link.name}</span>
                    <ArrowUpRight className="w-4 h-4 opacity-60" />
                  </button>
                );
              })}

              <div className="pt-4 mt-2 border-t border-white/10 flex flex-col gap-3">
                <a
                  href={personalInfo.resumePath}
                  download="Disha_Satam_Resume.pdf"
                  onClick={playClick}
                  className="flex items-center justify-center gap-2 w-full py-3.5 rounded-2xl bg-gradient-to-r from-cyber-cyan to-electric-violet text-midnight-950 font-bold text-base shadow-lg shadow-cyber-cyan/20"
                >
                  <Download className="w-5 h-5" />
                  <span>Download Resume (PDF)</span>
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
