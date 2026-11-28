import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, Award, BookOpen, Calendar, MapPin } from 'lucide-react';
import { educationData } from '../data/portfolioData';

interface EducationProps {
  playHover: () => void;
}

export const Education: React.FC<EducationProps> = ({ playHover }) => {
  return (
    <section id="education" className="relative py-12 sm:py-16 overflow-hidden">
      {/* Background ambient lighting */}
      <div className="absolute top-1/3 left-10 w-80 h-80 bg-cyber-cyan/10 blur-[130px] pointer-events-none rounded-full" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-10 sm:mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/5 border border-white/10 text-cyber-cyan text-xs sm:text-sm font-mono uppercase tracking-widest mb-3">
            <GraduationCap className="w-4 h-4" />
            <span>Academic Background</span>
          </div>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold text-white tracking-tight">
            Academic <span className="text-gradient-cyan-violet">Excellence</span>
          </h2>
          <p className="text-slate-300 text-sm sm:text-lg max-w-2xl mt-3 font-normal leading-relaxed">
            Formal educational background in Computer Applications, Software Engineering, and Computer Science fundamentals.
          </p>
          <div className="w-24 h-1 bg-gradient-to-r from-cyber-cyan to-electric-violet rounded-full mt-4" />
        </div>

        {/* Education Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 max-w-5xl mx-auto">
          {educationData.map((edu, index) => (
            <motion.div
              key={edu.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -6 }}
              onMouseEnter={playHover}
              className="group relative p-5 sm:p-8 rounded-3xl bg-midnight-900/85 border border-white/10 hover:border-cyber-cyan/40 backdrop-blur-xl shadow-xl transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                {/* Degree & Badge */}
                <div className="flex items-start justify-between gap-3 mb-4">
                  <div className="w-12 h-12 rounded-2xl bg-midnight-950 border border-white/15 group-hover:border-cyber-cyan/40 flex items-center justify-center text-cyber-cyan transition-colors">
                    <GraduationCap className="w-6 h-6" />
                  </div>
                  {edu.badge && (
                    <span className="px-3 py-1 rounded-full text-xs sm:text-sm font-mono font-bold bg-cyber-cyan/15 text-cyber-cyan border border-cyber-cyan/30">
                      {edu.badge}
                    </span>
                  )}
                </div>

                <h3 className="font-display font-bold text-xl sm:text-2xl text-white group-hover:text-cyber-cyan transition-colors">
                  {edu.degree}
                </h3>
                <div className="text-sm sm:text-base font-bold text-purple-300 mt-1">
                  {edu.institution}
                </div>

                <div className="flex items-center gap-2 text-xs sm:text-sm font-mono text-slate-400 mt-2.5 mb-4">
                  <Calendar className="w-4 h-4 text-cyber-cyan" />
                  <span>{edu.period}</span>
                </div>

                {edu.details && (
                  <p className="text-sm sm:text-base text-slate-300 leading-relaxed mb-6">
                    {edu.details}
                  </p>
                )}
              </div>

              {/* Score Metric Banner */}
              <div className="pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-2">
                <div>
                  <span className="text-xs font-mono text-slate-400 uppercase tracking-wider block">
                    Academic Score
                  </span>
                  <span className="font-display font-bold text-lg sm:text-2xl text-white">
                    {edu.score}
                  </span>
                </div>
                {edu.scoreDetail && (
                  <span className="text-xs sm:text-sm font-mono text-cyber-cyan bg-cyber-cyan/10 px-3 py-1 rounded-xl border border-cyber-cyan/25 font-semibold">
                    {edu.scoreDetail}
                  </span>
                )}
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};
