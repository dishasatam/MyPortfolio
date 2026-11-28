import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Code,
  Server,
  Database,
  Cloud,
  Wrench,
  Sparkles,
  Layers,
  Cpu
} from 'lucide-react';
import { skillsData, skillCategories } from '../data/portfolioData';

interface SkillsProps {
  playHover: () => void;
  playClick: () => void;
}

const getCategoryIcon = (category: string) => {
  switch (category) {
    case 'frontend':
      return <Code className="w-4 h-4 text-cyber-cyan" />;
    case 'backend':
      return <Server className="w-4 h-4 text-purple-400" />;
    case 'database':
      return <Database className="w-4 h-4 text-amber-400" />;
    case 'cloud_ai':
      return <Cloud className="w-4 h-4 text-sky-400" />;
    case 'tools':
      return <Wrench className="w-4 h-4 text-emerald-400" />;
    default:
      return <Cpu className="w-4 h-4 text-slate-400" />;
  }
};

export const Skills: React.FC<SkillsProps> = ({ playHover, playClick }) => {
  const [activeCategory, setActiveCategory] = useState<string>('all');

  const filteredSkills = activeCategory === 'all'
    ? skillsData
    : skillsData.filter((s) => s.category === activeCategory);

  return (
    <section id="skills" className="relative py-12 sm:py-16 overflow-hidden">
      {/* Background ambient lighting */}
      <div className="absolute top-1/3 right-10 w-96 h-96 bg-electric-violet/10 blur-[140px] pointer-events-none rounded-full" />
      <div className="absolute bottom-10 left-10 w-80 h-80 bg-cyber-cyan/10 blur-[130px] pointer-events-none rounded-full" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-10 sm:mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/5 border border-white/10 text-cyber-cyan text-xs sm:text-sm font-mono uppercase tracking-widest mb-3">
            <Layers className="w-4 h-4" />
            <span>Technical Ecosystem</span>
          </div>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold text-white tracking-tight">
            Engineered <span className="text-gradient-cyan-violet">Competencies</span>
          </h2>
          <p className="text-slate-300 text-sm sm:text-lg max-w-2xl mt-3 font-normal leading-relaxed">
            A comprehensive matrix of full-stack development, cloud architecture, artificial intelligence, and developer tooling.
          </p>
          <div className="w-24 h-1 bg-gradient-to-r from-cyber-cyan to-electric-violet rounded-full mt-4" />
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-2.5 mb-8 sm:mb-10">
          {skillCategories.map((category) => {
            const isActive = activeCategory === category.id;
            return (
              <button
                key={category.id}
                onClick={() => {
                  playClick();
                  setActiveCategory(category.id);
                }}
                onMouseEnter={playHover}
                className={`px-3.5 sm:px-5 py-2 sm:py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all duration-300 flex items-center gap-2 ${
                  isActive
                    ? 'bg-cyber-cyan text-midnight-950 font-bold shadow-[0_0_20px_rgba(0,245,255,0.3)] scale-105'
                    : 'bg-midnight-900/80 text-slate-200 border border-white/10 hover:border-white/30 hover:bg-white/5'
                }`}
              >
                <span>{category.label}</span>
              </button>
            );
          })}
        </div>

        {/* Interactive Skills Dashboard Grid */}
        <motion.div
          layout
          className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3 sm:gap-4"
        >
          <AnimatePresence>
            {filteredSkills.map((skill) => (
              <motion.div
                key={skill.name}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                whileHover={{ y: -6, scale: 1.03 }}
                onMouseEnter={playHover}
                className="group relative p-4 sm:p-5 rounded-2xl bg-midnight-900/80 border border-white/10 hover:border-cyber-cyan/50 backdrop-blur-md transition-all duration-300 flex flex-col items-center justify-center text-center shadow-md hover:shadow-[0_0_25px_rgba(0,245,255,0.2)]"
              >
                {/* Glow dot indicator */}
                <div className="absolute top-2.5 right-2.5 w-1.5 h-1.5 rounded-full bg-white/20 group-hover:bg-cyber-cyan transition-colors" />

                {/* Category Icon */}
                <div className="w-11 h-11 rounded-xl bg-midnight-950/80 border border-white/10 group-hover:border-cyber-cyan/40 flex items-center justify-center mb-3 transition-colors">
                  {getCategoryIcon(skill.category)}
                </div>

                {/* Skill Name */}
                <h3 className="font-display font-bold text-sm sm:text-base text-slate-100 group-hover:text-cyber-cyan transition-colors tracking-tight">
                  {skill.name}
                </h3>

                {/* Category Label */}
                <span className="text-xs font-mono text-slate-400 capitalize mt-1">
                  {skill.category.replace('_', ' ')}
                </span>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Core Competencies Ribbon */}
        <div className="mt-10 sm:mt-12 p-6 sm:p-8 rounded-3xl bg-gradient-to-r from-midnight-900 via-midnight-850 to-midnight-900 border border-white/10 backdrop-blur-xl">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-3.5">
              <div className="w-11 h-11 rounded-xl bg-purple-500/10 border border-purple-500/30 flex items-center justify-center text-purple-400 shrink-0">
                <Sparkles className="w-5 h-5" />
              </div>
              <div>
                <h4 className="font-display font-bold text-base sm:text-lg text-white">
                  Core Engineering Competencies
                </h4>
                <p className="text-xs sm:text-sm text-slate-400 font-mono">
                  Applied across all academic, internship &amp; independent software initiatives
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2 sm:gap-2.5">
              <span className="px-3.5 py-2 rounded-xl bg-white/5 border border-white/10 text-xs sm:text-sm font-mono text-slate-200">
                End-to-End Application Design
              </span>
              <span className="px-3.5 py-2 rounded-xl bg-white/5 border border-white/10 text-xs sm:text-sm font-mono text-slate-200">
                Analytical Problem Solving
              </span>
              <span className="px-3.5 py-2 rounded-xl bg-white/5 border border-white/10 text-xs sm:text-sm font-mono text-slate-200">
                Cross-Functional Team Collaboration
              </span>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};
