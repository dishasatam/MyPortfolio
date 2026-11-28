import React from 'react';
import { motion } from 'framer-motion';
import { Award, ShieldCheck, Sparkles, CheckCircle2, BookmarkCheck } from 'lucide-react';
import { certificationsData } from '../data/portfolioData';

interface CertificationsProps {
  playHover: () => void;
}

export const Certifications: React.FC<CertificationsProps> = ({ playHover }) => {
  return (
    <section id="certifications" className="relative py-12 sm:py-16 overflow-hidden">
      {/* Background ambient lighting */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] bg-electric-violet/10 blur-[150px] pointer-events-none rounded-full" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-10 sm:mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/5 border border-white/10 text-cyber-cyan text-xs sm:text-sm font-mono uppercase tracking-widest mb-3">
            <Award className="w-4 h-4" />
            <span>Honors &amp; Credentials</span>
          </div>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold text-white tracking-tight">
            Certifications &amp; <span className="text-gradient-cyan-violet">Achievements</span>
          </h2>
          <p className="text-slate-300 text-sm sm:text-lg max-w-2xl mt-3 font-normal leading-relaxed">
            Verified credentials in artificial intelligence, modern engineering, cyber defense, and leadership awards.
          </p>
          <div className="w-24 h-1 bg-gradient-to-r from-cyber-cyan to-electric-violet rounded-full mt-4" />
        </div>

        {/* Certifications Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 max-w-6xl mx-auto">
          {certificationsData.map((item, index) => {
            const isAward = item.category === 'award';

            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.4, delay: index * 0.08 }}
                whileHover={{ y: -6, scale: 1.02 }}
                onMouseEnter={playHover}
                className={`group relative p-5 sm:p-7 rounded-3xl backdrop-blur-xl border transition-all duration-300 flex flex-col justify-between shadow-lg ${
                  isAward
                    ? 'bg-gradient-to-br from-midnight-900 via-midnight-850 to-midnight-900 border-purple-500/40 hover:border-purple-400 shadow-[0_0_25px_rgba(168,85,247,0.15)]'
                    : 'bg-midnight-900/85 border-white/10 hover:border-cyber-cyan/40 hover:shadow-[0_0_20px_rgba(0,245,255,0.15)]'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div
                      className={`w-12 h-12 rounded-2xl flex items-center justify-center ${
                        isAward
                          ? 'bg-purple-500/15 border border-purple-500/30 text-purple-400'
                          : 'bg-midnight-950 border border-white/10 text-cyber-cyan'
                      }`}
                    >
                      {isAward ? (
                        <Sparkles className="w-6 h-6" />
                      ) : (
                        <BookmarkCheck className="w-6 h-6" />
                      )}
                    </div>

                    <span
                      className={`text-xs font-mono px-3 py-1 rounded-full uppercase tracking-wider font-bold ${
                        isAward
                          ? 'bg-purple-500/20 text-purple-200 border border-purple-500/30'
                          : 'bg-white/10 text-slate-200 border border-white/15'
                      }`}
                    >
                      {item.category === 'ai' ? 'AI & ML' : isAward ? 'Recognition' : 'Credential'}
                    </span>
                  </div>

                  <h3 className="font-display font-bold text-base sm:text-xl text-white group-hover:text-cyber-cyan transition-colors leading-snug">
                    {item.title}
                  </h3>
                </div>

                <div className="pt-4 mt-5 border-t border-white/10 flex items-center gap-2 text-xs sm:text-sm font-mono text-slate-300">
                  <CheckCircle2 className="w-4 h-4 text-cyber-cyan shrink-0" />
                  <span>Verified Distinction</span>
                </div>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
