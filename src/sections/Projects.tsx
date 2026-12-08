import React from 'react';
import { motion } from 'framer-motion';
import {
  ExternalLink,
  ArrowUpRight,
  FolderGit2,
  ShoppingBag,
  ShieldAlert,
  HeartPulse,
  Cpu,
  Palmtree,
  Waves,
  Play
} from 'lucide-react';
import { GithubIcon } from '../components/SocialIcons';
import { projectsData } from '../data/portfolioData';
import { Project } from '../types';

interface ProjectsProps {
  onSelectProject: (project: Project) => void;
  playHover: () => void;
  playClick: () => void;
}

const getProjectIcon = (name: string) => {
  switch (name) {
    case 'ShoppingBag':
      return <ShoppingBag className="w-5 h-5 text-amber-400" />;
    case 'ShieldAlert':
      return <ShieldAlert className="w-5 h-5 text-pink-400" />;
    case 'HeartPulse':
      return <HeartPulse className="w-5 h-5 text-red-400" />;
    case 'Cpu':
      return <Cpu className="w-5 h-5 text-cyan-400" />;
    case 'Palmtree':
      return <Palmtree className="w-5 h-5 text-emerald-400" />;
    case 'Waves':
      return <Waves className="w-5 h-5 text-sky-400" />;
    default:
      return <FolderGit2 className="w-5 h-5 text-purple-400" />;
  }
};

export const Projects: React.FC<ProjectsProps> = ({
  onSelectProject,
  playHover,
  playClick,
}) => {
  return (
    <section id="projects" className="relative py-12 sm:py-16 overflow-hidden">
      {/* Background ambient lighting */}
      <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-electric-violet/10 blur-[150px] pointer-events-none rounded-full" />
      <div className="absolute bottom-1/3 right-10 w-[450px] h-[450px] bg-cyber-cyan/10 blur-[140px] pointer-events-none rounded-full" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-10 sm:mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/5 border border-white/10 text-cyber-cyan text-xs sm:text-sm font-mono uppercase tracking-widest mb-3">
            <FolderGit2 className="w-4 h-4" />
            <span>Featured Portfolio Works</span>
          </div>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold text-white tracking-tight">
            Engineered <span className="text-gradient-cyan-violet">Creations</span>
          </h2>
          <p className="text-slate-300 text-sm sm:text-lg max-w-2xl mt-3 font-normal leading-relaxed">
            A showcase of six independent applications spanning full-stack e-commerce, coastal ocean safety, mobile SOS architecture, healthcare UI, and IoT hardware engineering.
          </p>
          <div className="w-24 h-1 bg-gradient-to-r from-cyber-cyan to-electric-violet rounded-full mt-4" />
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {projectsData.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -8 }}
              onMouseEnter={playHover}
              className="group relative rounded-3xl bg-midnight-900/85 border border-white/10 hover:border-cyber-cyan/50 backdrop-blur-xl overflow-hidden flex flex-col justify-between shadow-xl transition-all duration-300 hover:shadow-[0_0_35px_rgba(0,245,255,0.18)]"
            >
              {/* Card Top Visual Canvas */}
              <div className={`relative h-48 sm:h-52 bg-gradient-to-br ${project.gradient} p-5 sm:p-6 flex flex-col justify-between overflow-hidden border-b border-white/10`}>
                
                {/* Hardware/Project Preview Image when available */}
                {project.demoMedia?.videoPoster && (
                  <>
                    <img
                      src={project.demoMedia.videoPoster}
                      alt={`${project.title} hardware preview`}
                      loading="lazy"
                      className="absolute inset-0 w-full h-full object-cover opacity-35 group-hover:opacity-50 group-hover:scale-105 transition-all duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-midnight-950/90 via-midnight-950/45 to-midnight-950/60" />
                  </>
                )}

                {/* Tech Badge & Index */}
                <div className="flex items-center justify-between z-10">
                  <div className="flex items-center gap-2">
                    <span className="px-3 py-1 rounded-full text-xs font-mono font-bold bg-midnight-950/90 border border-white/15 text-slate-100">
                      PROJECT {project.number}
                    </span>
                    {(project.hasLiveDemo || project.demoMedia?.videoUrl) && (
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-mono font-bold bg-emerald-500/20 border border-emerald-400/40 text-emerald-300 shadow-[0_0_12px_rgba(16,185,129,0.3)]">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
                        LIVE DEMO
                      </span>
                    )}
                  </div>
                  <span className="px-3 py-1 rounded-full text-xs font-mono font-semibold bg-white/10 backdrop-blur-md text-white border border-white/20">
                    {project.category}
                  </span>
                </div>

                {/* Center Symbol / Graphic */}
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-20 group-hover:opacity-40 transition-opacity">
                  <div className="w-32 h-32 rounded-full border border-white/20 flex items-center justify-center animate-spin-slow">
                    <div className="w-24 h-24 rounded-full border border-dashed border-white/30" />
                  </div>
                </div>

                {/* Bottom title inside canvas */}
                <div className="relative z-10 flex items-center gap-3">
                  <div className="w-11 h-11 rounded-xl bg-midnight-950/95 border border-white/20 flex items-center justify-center shadow-lg shrink-0">
                    {getProjectIcon(project.iconName)}
                  </div>
                  <div className="truncate">
                    <h3 className="font-display font-bold text-lg sm:text-xl text-white group-hover:text-cyber-cyan transition-colors truncate">
                      {project.title}
                    </h3>
                    <p className="text-xs sm:text-sm font-mono text-slate-200 truncate">
                      {project.subtitle}
                    </p>
                  </div>
                </div>
              </div>

              {/* Card Body */}
              <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between">
                <div>
                  <p className="text-sm sm:text-base text-slate-300 leading-relaxed mb-5">
                    {project.description}
                  </p>

                  {/* Technology Tags */}
                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="px-3 py-1 rounded-lg text-xs sm:text-sm font-mono font-medium bg-midnight-950/90 border border-white/10 text-slate-200"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Card Actions */}
                <div className="pt-4 border-t border-white/10 flex items-center justify-between gap-3">
                  <button
                    onClick={() => {
                      playClick();
                      onSelectProject(project);
                    }}
                    className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-cyber-cyan hover:text-white transition-colors"
                  >
                    <span>View Details</span>
                    <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </button>

                  <div className="flex items-center gap-2">
                    {project.hasGithub && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={playClick}
                        title="GitHub Profile"
                        className="p-2 sm:p-2.5 rounded-xl bg-white/5 border border-white/10 text-slate-300 hover:text-white hover:border-white/30 transition-all"
                      >
                        <GithubIcon className="w-4 h-4 sm:w-5 sm:h-5" />
                      </a>
                    )}
                    {project.hasLiveDemo && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={playClick}
                        title="Live Demo"
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 sm:px-3.5 sm:py-2 rounded-xl text-xs sm:text-sm font-bold bg-cyber-cyan text-midnight-950 hover:bg-white hover:shadow-[0_0_20px_rgba(0,245,255,0.4)] transition-all"
                      >
                        <span>Live Demo</span>
                        <ExternalLink className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                      </a>
                    )}
                    {!project.hasLiveDemo && project.demoMedia?.videoUrl && (
                      <button
                        onClick={() => {
                          playClick();
                          onSelectProject(project);
                        }}
                        title="Watch Live Hardware Demo"
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 sm:px-3.5 sm:py-2 rounded-xl text-xs sm:text-sm font-bold bg-cyber-cyan text-midnight-950 hover:bg-white hover:shadow-[0_0_20px_rgba(0,245,255,0.4)] transition-all"
                      >
                        <Play className="w-3.5 h-3.5 sm:w-4 sm:h-4 fill-current" />
                        <span>Live Demo</span>
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};
