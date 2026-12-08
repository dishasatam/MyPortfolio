import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Terminal, Code2, GraduationCap, Award, Compass } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';
import { Interactive3DTech } from '../three/Interactive3DTech';

interface AboutProps {
  playHover: () => void;
}

export const About: React.FC<AboutProps> = ({ playHover }) => {
  return (
    <section id="about" className="relative py-12 sm:py-16 overflow-hidden">
      {/* Background radial accent */}
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-electric-violet/10 blur-[130px] pointer-events-none rounded-full" />
      <div className="absolute bottom-0 right-0 w-80 h-80 bg-cyber-cyan/10 blur-[120px] pointer-events-none rounded-full" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-10 sm:mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/5 border border-white/10 text-cyber-cyan text-xs sm:text-sm font-mono uppercase tracking-widest mb-3">
            <Compass className="w-4 h-4" />
            <span>Profile Overview</span>
          </div>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold text-white tracking-tight">
            The Developer <span className="text-gradient-cyan-violet">Behind the Ideas</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-cyber-cyan to-electric-violet rounded-full mt-4" />
        </div>

        {/* Grid: 3D Tech Core + Narrative */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          
          {/* 3D Tech Core / Visual Column */}
          <div className="lg:col-span-5 flex flex-col items-center justify-center w-full">
            <div className="w-full max-w-sm sm:max-w-md p-4 sm:p-5 rounded-3xl bg-midnight-900/60 border border-white/10 backdrop-blur-xl shadow-2xl relative">
              <Interactive3DTech />
              <div className="text-center mt-2">
                <span className="text-xs font-mono text-slate-300">
                  Interactive WebGL Core • Three.js &amp; R3F
                </span>
              </div>
            </div>
          </div>

          {/* Narrative Column */}
          <div className="lg:col-span-7 space-y-6">
            <div className="p-6 sm:p-8 rounded-3xl bg-midnight-900/80 border border-white/10 backdrop-blur-xl shadow-xl space-y-5">
              <div className="flex items-center gap-2 text-xs sm:text-sm font-mono text-purple-400 uppercase tracking-widest">
                <Terminal className="w-4 h-4 text-cyber-cyan" />
                <span>Mission &amp; Philosophy</span>
              </div>

              <p className="text-base sm:text-xl text-slate-200 leading-relaxed font-normal">
                {personalInfo.bio}
              </p>

              <div className="pt-4 border-t border-white/10 grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm sm:text-base text-slate-300">
                <div className="flex items-start gap-2.5">
                  <div className="w-2.5 h-2.5 rounded-full bg-cyber-cyan mt-1.5 shrink-0" />
                  <div>
                    <span className="font-semibold text-white block">Full-Stack &amp; Mobile Capability</span>
                    <span className="text-xs sm:text-sm text-slate-300 leading-normal">Experienced with Flutter, Android SDK, .NET MAUI, JavaScript, PHP, C#, ASP.NET, and MySQL/SQLite.</span>
                  </div>
                </div>

                <div className="flex items-start gap-2.5">
                  <div className="w-2.5 h-2.5 rounded-full bg-electric-violet mt-1.5 shrink-0" />
                  <div>
                    <span className="font-semibold text-white block">AI/ML &amp; Cloud Engineering</span>
                    <span className="text-xs sm:text-sm text-slate-300 leading-normal">Hands-on with Python, CatBoost, XGBoost, Scikit-learn, AWS Cloud Deployment, and Generative AI.</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Factually Supported Statistics Cards */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5 sm:gap-4">
              {personalInfo.stats.map((stat, i) => (
                <motion.div
                  key={stat.label}
                  whileHover={{ y: -4 }}
                  onMouseEnter={playHover}
                  className="p-4 sm:p-5 rounded-2xl bg-midnight-900/90 border border-white/10 hover:border-cyber-cyan/40 transition-all text-center flex flex-col justify-between shadow-lg"
                >
                  <div className="font-display font-bold text-2xl sm:text-3xl lg:text-4xl text-gradient-cyan-violet">
                    {stat.value}{stat.suffix}
                  </div>
                  <div className="text-xs sm:text-sm font-bold text-slate-100 mt-1">
                    {stat.label}
                  </div>
                  <div className="text-xs font-mono text-slate-300 mt-1">
                    {stat.desc}
                  </div>
                </motion.div>
              ))}
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
