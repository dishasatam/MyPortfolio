import React, { useRef, useState, useEffect } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { ArrowDown, Download, Sparkles, Send, Briefcase, Eye } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';

interface HeroProps {
  playClick: () => void;
  playHover: () => void;
}

export const Hero: React.FC<HeroProps> = ({ playClick, playHover }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [roleIndex, setRoleIndex] = useState(0);

  // Parallax tilt effect for the photo frame
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [10, -10]), { damping: 20, stiffness: 150 });
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-10, 10]), { damping: 20, stiffness: 150 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(x);
    mouseY.set(y);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  // Rotating role titles
  useEffect(() => {
    const timer = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % personalInfo.roles.length);
    }, 2800);
    return () => clearInterval(timer);
  }, []);

  const scrollToSection = (id: string) => {
    playClick();
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="hero"
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative min-h-[92vh] flex items-center justify-center pt-24 pb-8 sm:pt-28 sm:pb-10 overflow-hidden"
    >
      {/* Background radial gradient glow */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[500px] bg-electric-violet/15 blur-[140px] pointer-events-none rounded-full" />
      <div className="absolute top-1/3 right-1/4 w-[450px] h-[450px] bg-cyber-cyan/10 blur-[130px] pointer-events-none rounded-full" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Headlines & CTA */}
          <div className="lg:col-span-7 flex flex-col items-center lg:items-start text-center lg:text-left">
            
            {/* Status Indicator */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-midnight-900/90 border border-cyber-cyan/30 backdrop-blur-md mb-6 shadow-[0_0_20px_rgba(0,245,255,0.15)]"
            >
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyber-cyan opacity-75" />
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-cyber-cyan" />
              </span>
              <span className="text-xs sm:text-sm font-mono font-medium tracking-wide text-slate-200">
                {personalInfo.availability}
              </span>
            </motion.div>

            {/* Rotating Role Pill */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-xs sm:text-base font-mono uppercase tracking-widest text-slate-300 mb-4 flex items-center gap-2 flex-wrap justify-center lg:justify-start"
            >
              <Briefcase className="w-4 h-4 text-cyber-cyan shrink-0" />
              <span>SPECIALIZING IN:</span>
              <span className="text-cyber-cyan font-bold transition-all duration-300">
                {personalInfo.roles[roleIndex]}
              </span>
            </motion.div>

            {/* Main Heading */}
            <motion.h1
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="font-display text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tight text-white leading-[1.12] mb-6"
            >
              Building Digital Experiences{' '}
              <span className="text-gradient-cyan-violet block mt-1.5">
                Beyond Imagination.
              </span>
            </motion.h1>

            {/* Subheading */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.3 }}
              className="text-base sm:text-xl text-slate-300 font-normal leading-relaxed max-w-2xl mb-8"
            >
              {personalInfo.subtitle}
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.4 }}
              className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3.5 sm:gap-4 w-full sm:w-auto"
            >
              {/* Explore Work */}
              <button
                onClick={() => scrollToSection('projects')}
                onMouseEnter={playHover}
                className="w-full sm:w-auto group relative inline-flex items-center justify-center gap-2.5 px-6 sm:px-7 py-3.5 sm:py-4 rounded-xl font-bold text-sm sm:text-base bg-gradient-to-r from-cyber-cyan via-electric-violet to-cyber-cyan bg-[length:200%_auto] text-midnight-950 hover:bg-right transition-all duration-500 shadow-[0_0_25px_rgba(0,245,255,0.35)] hover:shadow-[0_0_35px_rgba(139,92,246,0.5)] active:scale-95"
              >
                <Eye className="w-4 h-4 sm:w-5 sm:h-5" />
                <span>Explore My Work</span>
              </button>

              {/* Download Resume */}
              <a
                href={personalInfo.resumePath}
                download="Disha_Satam_Resume.pdf"
                onClick={playClick}
                onMouseEnter={playHover}
                className="w-full sm:w-auto group inline-flex items-center justify-center gap-2.5 px-6 sm:px-7 py-3.5 sm:py-4 rounded-xl font-semibold text-sm sm:text-base bg-midnight-900/90 border border-cyber-cyan/40 text-cyber-cyan hover:bg-cyber-cyan/15 hover:border-cyber-cyan transition-all duration-300 shadow-[0_0_15px_rgba(0,245,255,0.15)] active:scale-95"
              >
                <Download className="w-4 h-4 sm:w-5 sm:h-5 transition-transform group-hover:-translate-y-0.5" />
                <span>Download Resume</span>
              </a>

              {/* Let's Connect */}
              <button
                onClick={() => scrollToSection('contact')}
                onMouseEnter={playHover}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 sm:px-7 py-3.5 sm:py-4 rounded-xl font-medium text-sm sm:text-base text-slate-200 hover:text-white bg-white/5 border border-white/10 hover:border-white/25 transition-all duration-300 active:scale-95"
              >
                <Send className="w-4 h-4 sm:w-5 sm:h-5 text-purple-400" />
                <span>Let's Connect</span>
              </button>
            </motion.div>

            {/* Quick stats mini ribbon */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="mt-10 grid grid-cols-3 gap-4 pt-6 border-t border-white/10 w-full max-w-lg text-left"
            >
              <div>
                <div className="font-display font-bold text-2xl sm:text-3xl lg:text-4xl text-white flex items-center">
                  5<span className="text-cyber-cyan">+</span>
                </div>
                <div className="text-xs sm:text-sm font-mono text-slate-300 font-medium mt-0.5">Shipped Projects</div>
              </div>
              <div>
                <div className="font-display font-bold text-2xl sm:text-3xl lg:text-4xl text-white">
                  MCA
                </div>
                <div className="text-xs sm:text-sm font-mono text-slate-300 font-medium mt-0.5">CGPA 8.07</div>
              </div>
              <div>
                <div className="font-display font-bold text-2xl sm:text-3xl lg:text-4xl text-white flex items-center">
                  AWS<span className="text-purple-400 font-sans ml-1 text-xs sm:text-sm">AICTE</span>
                </div>
                <div className="text-xs sm:text-sm font-mono text-slate-300 font-medium mt-0.5">GenAI Intern</div>
              </div>
            </motion.div>
          </div>

          {/* Right Column: 3D Parallax Glass Photo Frame */}
          <div className="lg:col-span-5 flex items-center justify-center w-full px-2">
            <motion.div
              style={{
                rotateX,
                rotateY,
                transformStyle: 'preserve-3d',
              }}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.9, delay: 0.2 }}
              className="relative w-full max-w-[280px] sm:max-w-[340px] md:max-w-[370px] perspective-1000 mx-auto"
            >
              {/* Surrounding Ambient Glow */}
              <div className="absolute -inset-4 bg-gradient-to-tr from-cyber-cyan/30 via-electric-violet/30 to-purple-500/20 rounded-3xl blur-2xl opacity-70 animate-pulse pointer-events-none" />

              {/* Decorative Floating Tech Badges */}
              <motion.div
                animate={{ y: [-6, 6, -6] }}
                transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute -top-3 left-0 sm:-top-5 sm:-left-4 z-20 px-3 sm:px-4 py-1.5 sm:py-2 rounded-xl bg-midnight-950/95 border border-cyber-cyan/50 backdrop-blur-md shadow-lg flex items-center gap-2"
              >
                <Sparkles className="w-3.5 h-3.5 text-cyber-cyan" />
                <span className="text-xs sm:text-sm font-mono font-medium text-slate-100">Full-Stack Dev</span>
              </motion.div>

              <motion.div
                animate={{ y: [6, -6, 6] }}
                transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute -bottom-3 right-0 sm:-bottom-4 sm:-right-4 z-20 px-3 sm:px-4 py-1.5 sm:py-2 rounded-xl bg-midnight-950/95 border border-electric-violet/50 backdrop-blur-md shadow-lg flex items-center gap-2"
              >
                <div className="w-2 h-2 rounded-full bg-electric-violet animate-ping" />
                <span className="text-xs sm:text-sm font-mono font-medium text-purple-200">Cloud &amp; GenAI</span>
              </motion.div>

              <motion.div
                animate={{ x: [-5, 5, -5] }}
                transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute top-1/2 -right-4 sm:-right-6 -translate-y-1/2 z-20 px-3 py-1.5 rounded-xl bg-midnight-950/95 border border-cyber-sky/40 backdrop-blur-md shadow-lg hidden md:flex items-center gap-1.5"
              >
                <span className="text-xs font-mono text-cyan-300">.NET MAUI</span>
              </motion.div>

              {/* 3D Glass Container with Original Reference Photo */}
              <div className="relative rounded-2xl sm:rounded-3xl p-2.5 bg-gradient-to-b from-white/15 via-white/5 to-white/10 backdrop-blur-xl border border-white/20 shadow-[0_25px_50px_-12px_rgba(0,0,0,0.8)] overflow-hidden">
                
                {/* Inner Bezel with Glow Border */}
                <div className="relative rounded-xl sm:rounded-2xl overflow-hidden bg-midnight-900 border border-cyber-cyan/30">
                  <img
                    src={personalInfo.photoPath}
                    alt="Disha Dattaguru Satam - Full-Stack Developer"
                    className="w-full h-auto object-cover object-top transition-transform duration-700 hover:scale-105"
                    loading="eager"
                  />
                  
                  {/* Glass Reflection Highlight */}
                  <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/5 to-transparent pointer-events-none" />
                  
                  {/* Subtle bottom gradient overlay for name stamp */}
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-midnight-950/95 via-midnight-950/60 to-transparent p-4 sm:p-5 flex flex-col justify-end">
                    <span className="font-display font-bold text-base sm:text-lg text-white tracking-wide">
                      Disha Dattaguru Satam
                    </span>
                    <span className="text-xs font-mono text-cyber-cyan tracking-wider uppercase">
                      Sindhudurg, Maharashtra
                    </span>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>

        </div>

        {/* Scroll-Down Indicator */}
        <div className="mt-8 sm:mt-10 flex justify-center">
          <button
            onClick={() => scrollToSection('about')}
            onMouseEnter={playHover}
            className="flex flex-col items-center gap-2 text-slate-400 hover:text-cyber-cyan transition-colors group focus:outline-none"
            aria-label="Scroll down to About section"
          >
            <span className="text-[11px] font-mono tracking-widest uppercase">Scroll Down</span>
            <motion.div
              animate={{ y: [0, 6, 0] }}
              transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
              className="w-6 h-10 rounded-full border border-slate-600 group-hover:border-cyber-cyan flex items-start justify-center p-1.5 transition-colors"
            >
              <div className="w-1.5 h-2 rounded-full bg-cyber-cyan" />
            </motion.div>
          </button>
        </div>
      </div>
    </section>
  );
};
