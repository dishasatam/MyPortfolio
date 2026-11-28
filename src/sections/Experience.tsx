import React from 'react';
import { motion } from 'framer-motion';
import { Briefcase, Calendar, Award, CheckCircle2, Cloud, Sparkles } from 'lucide-react';
import { experienceData } from '../data/portfolioData';

interface ExperienceProps {
  playHover: () => void;
}

export const Experience: React.FC<ExperienceProps> = ({ playHover }) => {
  return (
    <section id="experience" className="relative py-12 sm:py-16 overflow-hidden">
      {/* Background ambient lighting */}
      <div className="absolute top-1/2 right-10 w-96 h-96 bg-electric-violet/10 blur-[140px] pointer-events-none rounded-full" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-10 sm:mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/5 border border-white/10 text-cyber-cyan text-xs sm:text-sm font-mono uppercase tracking-widest mb-3">
            <Briefcase className="w-4 h-4" />
            <span>Career Milestones</span>
          </div>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold text-white tracking-tight">
            Professional <span className="text-gradient-cyan-violet">Experience</span>
          </h2>
          <p className="text-slate-300 text-sm sm:text-lg max-w-2xl mt-3 font-normal leading-relaxed">
            Hands-on technical internships and leadership initiatives delivering measurable impact.
          </p>
          <div className="w-24 h-1 bg-gradient-to-r from-cyber-cyan to-electric-violet rounded-full mt-4" />
        </div>

        {/* Vertical Timeline */}
        <div className="relative max-w-4xl mx-auto">
          {/* Central spine line */}
          <div className="absolute left-4 sm:left-1/2 top-4 bottom-4 w-0.5 bg-gradient-to-b from-cyber-cyan via-electric-violet to-cyber-cyan/30 -translate-x-1/2" />

          <div className="space-y-8 sm:space-y-10">
            {experienceData.map((item, index) => {
              const isEven = index % 2 === 0;

              return (
                <div
                  key={item.id}
                  className={`relative flex flex-col sm:flex-row items-start ${
                    isEven ? 'sm:flex-row-reverse' : ''
                  }`}
                >
                  {/* Timeline node icon */}
                  <div className="absolute left-4 sm:left-1/2 -translate-x-1/2 w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-midnight-950 border-2 border-cyber-cyan flex items-center justify-center text-cyber-cyan z-20 shadow-[0_0_15px_rgba(0,245,255,0.4)]">
                    {index === 0 ? (
                      <Cloud className="w-4 h-4 sm:w-5 sm:h-5" />
                    ) : (
                      <Award className="w-4 h-4 sm:w-5 sm:h-5 text-purple-400" />
                    )}
                  </div>

                  {/* Card Container */}
                  <div className="ml-10 sm:ml-0 sm:w-1/2 sm:px-8 w-[calc(100%-2.5rem)] sm:w-1/2">
                    <motion.div
                      initial={{ opacity: 0, x: isEven ? 40 : -40 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true, margin: '-60px' }}
                      transition={{ duration: 0.6 }}
                      whileHover={{ y: -4 }}
                      onMouseEnter={playHover}
                      className="p-5 sm:p-7 rounded-3xl bg-midnight-900/85 border border-white/10 hover:border-cyber-cyan/40 backdrop-blur-xl shadow-xl transition-all duration-300"
                    >
                      {/* Badge / Type */}
                      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                        <span className="px-3 py-1 rounded-full text-xs font-mono font-bold bg-cyber-cyan/15 text-cyber-cyan border border-cyber-cyan/30">
                          {item.type}
                        </span>
                        {item.badge && (
                          <span className="px-3 py-1 rounded-full text-xs font-mono font-semibold bg-purple-500/15 text-purple-300 border border-purple-500/30">
                            {item.badge}
                          </span>
                        )}
                      </div>

                      {/* Role & Org */}
                      <h3 className="font-display font-bold text-lg sm:text-2xl text-white">
                        {item.role}
                      </h3>
                      <div className="text-sm sm:text-base font-bold text-purple-300 mt-1">
                        {item.organization}
                      </div>

                      {item.association && (
                        <div className="text-xs sm:text-sm font-mono text-slate-400 mt-1">
                          {item.association}
                        </div>
                      )}

                      {/* Period */}
                      <div className="flex items-center gap-2 text-xs sm:text-sm font-mono text-slate-400 mt-2.5 mb-4">
                        <Calendar className="w-4 h-4 text-cyber-cyan shrink-0" />
                        <span>{item.period}</span>
                        {item.location && <span>• {item.location}</span>}
                      </div>

                      {/* Highlights */}
                      <ul className="space-y-2.5 pt-3.5 border-t border-white/10">
                        {item.highlights.map((h, i) => (
                          <li key={i} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-300 leading-relaxed">
                            <CheckCircle2 className="w-4 h-4 text-cyber-cyan mt-1 shrink-0" />
                            <span>{h}</span>
                          </li>
                        ))}
                      </ul>
                    </motion.div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
};
