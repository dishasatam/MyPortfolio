import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ExternalLink, CheckCircle2, Layers, Cpu, Video, Image as ImageIcon, VolumeX } from 'lucide-react';
import { GithubIcon } from './SocialIcons';
import { Project } from '../types';

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
  playClick?: () => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({ project, onClose, playClick }) => {
  const [activeMediaIndex, setActiveMediaIndex] = useState<number>(0); // 0 = video (if present), 1..n = images
  const videoRef = useRef<HTMLVideoElement | null>(null);

  useEffect(() => {
    setActiveMediaIndex(0);
  }, [project?.id]);

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.muted = true;
      videoRef.current.volume = 0;
    }
  }, [activeMediaIndex, project?.id]);

  if (!project) return null;

  const hasVideo = Boolean(project.demoMedia?.videoUrl);
  const images = project.demoMedia?.images || [];
  const totalMediaCount = (hasVideo ? 1 : 0) + images.length;
  const showingVideo = hasVideo && activeMediaIndex === 0;
  const activeImage = showingVideo ? null : images[hasVideo ? activeMediaIndex - 1 : activeMediaIndex];

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => {
            playClick?.();
            onClose();
          }}
          className="fixed inset-0 bg-midnight-950/80 backdrop-blur-md"
        />

        {/* Modal Window */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ type: 'spring', damping: 25, stiffness: 300 }}
          className="relative w-full max-w-2xl bg-midnight-900 border border-cyber-cyan/30 rounded-2xl sm:rounded-3xl shadow-[0_0_50px_rgba(0,245,255,0.2)] overflow-hidden z-10 my-8"
        >
          {/* Header Banner */}
          <div className="relative p-6 sm:p-8 border-b border-white/10 bg-gradient-to-r from-midnight-850 via-midnight-900 to-midnight-850">
            <div className="flex items-start justify-between">
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <span className="px-2.5 py-0.5 rounded-full text-[11px] font-mono font-semibold bg-cyber-cyan/15 text-cyber-cyan border border-cyber-cyan/30">
                    PROJECT {project.number}
                  </span>
                  <span className="px-2.5 py-0.5 rounded-full text-[11px] font-mono text-slate-300 bg-white/5 border border-white/10">
                    {project.category}
                  </span>
                </div>
                <h3 className="font-display text-2xl sm:text-3xl font-bold text-white tracking-tight">
                  {project.title}
                </h3>
                <p className="text-sm font-medium text-slate-400 mt-1">
                  {project.subtitle}
                </p>
              </div>

              <button
                onClick={() => {
                  playClick?.();
                  onClose();
                }}
                className="p-2 rounded-xl bg-white/5 border border-white/10 text-slate-400 hover:text-white hover:bg-white/10 transition-colors"
                aria-label="Close dialog"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Content Body */}
          <div className="p-5 sm:p-8 space-y-6 max-h-[72vh] overflow-y-auto">
            {/* Live Hardware Demo / Media Gallery */}
            {project.demoMedia && totalMediaCount > 0 && (
              <div className="rounded-2xl bg-midnight-950/90 border border-cyber-cyan/30 p-4 space-y-3.5 shadow-inner">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h4 className="text-xs sm:text-sm uppercase font-mono tracking-widest text-cyber-cyan flex items-center gap-2 font-bold">
                    {showingVideo ? <Video className="w-4 h-4" /> : <ImageIcon className="w-4 h-4" />}
                    <span>Live Hardware Demo</span>
                  </h4>
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-mono bg-white/5 border border-white/10 text-slate-300">
                    <VolumeX className="w-3.5 h-3.5 text-cyber-cyan" />
                    <span>Muted Video &bull; Hardware Gallery</span>
                  </span>
                </div>

                {/* Main Viewer */}
                <div className="relative rounded-xl overflow-hidden bg-black/80 border border-white/10 flex items-center justify-center">
                  {showingVideo && project.demoMedia.videoUrl ? (
                    <video
                      ref={videoRef}
                      src={project.demoMedia.videoUrl}
                      poster={project.demoMedia.videoPoster}
                      controls
                      autoPlay
                      loop
                      muted
                      playsInline
                      preload="metadata"
                      onVolumeChange={(e) => {
                        e.currentTarget.muted = true;
                        e.currentTarget.volume = 0;
                      }}
                      className="w-full max-h-[380px] object-contain"
                    />
                  ) : activeImage ? (
                    <img
                      src={activeImage.src}
                      alt={activeImage.caption}
                      className="w-full max-h-[380px] object-contain"
                    />
                  ) : null}
                </div>

                {/* Caption */}
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                  {showingVideo
                    ? project.demoMedia.videoCaption
                    : activeImage?.caption}
                </p>

                {/* Media Selector Thumbnails */}
                {totalMediaCount > 1 && (
                  <div className="flex flex-wrap gap-2 pt-1">
                    {hasVideo && (
                      <button
                        type="button"
                        onClick={() => {
                          playClick?.();
                          setActiveMediaIndex(0);
                        }}
                        className={`inline-flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-mono font-semibold border transition-all ${
                          activeMediaIndex === 0
                            ? 'bg-cyber-cyan/20 border-cyber-cyan text-cyber-cyan'
                            : 'bg-midnight-900 border-white/10 text-slate-300 hover:border-white/30'
                        }`}
                      >
                        <Video className="w-3.5 h-3.5" />
                        <span>Demo Video (Muted)</span>
                      </button>
                    )}

                    {images.map((img, idx) => {
                      const targetIndex = hasVideo ? idx + 1 : idx;
                      const isSelected = activeMediaIndex === targetIndex;
                      return (
                        <button
                          key={img.src}
                          type="button"
                          onClick={() => {
                            playClick?.();
                            setActiveMediaIndex(targetIndex);
                          }}
                          className={`inline-flex items-center gap-2 px-2.5 py-1.5 rounded-xl text-xs font-mono border transition-all ${
                            isSelected
                              ? 'bg-cyber-cyan/20 border-cyber-cyan text-cyber-cyan'
                              : 'bg-midnight-900 border-white/10 text-slate-300 hover:border-white/30'
                          }`}
                        >
                          <img
                            src={img.src}
                            alt={`Hardware view ${idx + 1}`}
                            className="w-7 h-7 rounded-md object-cover border border-white/10"
                          />
                          <span>Photo {idx + 1}</span>
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>
            )}

            {/* Overview */}
            <div>
              <h4 className="text-xs sm:text-sm uppercase font-mono tracking-widest text-cyber-cyan mb-2.5 flex items-center gap-2">
                <Layers className="w-4 h-4" />
                Architectural Overview
              </h4>
              <p className="text-sm sm:text-base text-slate-200 leading-relaxed">
                {project.longDescription}
              </p>
            </div>

            {/* Core Features */}
            <div>
              <h4 className="text-xs sm:text-sm uppercase font-mono tracking-widest text-purple-400 mb-3 flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4" />
                Key Engineered Capabilities
              </h4>
              <ul className="space-y-2.5">
                {project.features.map((feature, i) => (
                  <li key={i} className="flex items-start gap-2.5 text-sm sm:text-base text-slate-300 leading-relaxed">
                    <span className="w-2 h-2 rounded-full bg-cyber-cyan mt-2 shrink-0" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Tech Stack */}
            <div>
              <h4 className="text-xs sm:text-sm uppercase font-mono tracking-widest text-slate-400 mb-2.5 flex items-center gap-2">
                <Cpu className="w-4 h-4" />
                Technology Stack
              </h4>
              <div className="flex flex-wrap gap-2">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="px-3.5 py-1.5 rounded-xl text-xs sm:text-sm font-mono font-semibold bg-midnight-950 border border-white/10 text-slate-200"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {/* Metrics */}
            {project.metrics && (
              <div className="p-4 rounded-2xl bg-cyber-cyan/5 border border-cyber-cyan/20">
                <span className="text-xs font-mono text-cyber-cyan font-bold block uppercase tracking-wider">
                  Highlight Metric
                </span>
                <span className="text-sm sm:text-base text-slate-200 mt-0.5 block">{project.metrics}</span>
              </div>
            )}
          </div>

          {/* Footer Actions */}
          <div className="p-6 border-t border-white/10 bg-midnight-950 flex flex-wrap items-center justify-between gap-3">
            <div className="text-[11px] font-mono text-slate-400">
              Verified Academic & Portfolio Artifact
            </div>

            <div className="flex items-center gap-3">
              {project.hasGithub && project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={playClick}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold bg-white/5 border border-white/15 text-white hover:bg-white/10 hover:border-white/30 transition-all"
                >
                  <GithubIcon className="w-4 h-4 sm:w-5 sm:h-5" />
                  <span>GitHub Repository</span>
                </a>
              )}
              {project.hasLiveDemo && project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={playClick}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs sm:text-sm bg-cyber-cyan text-midnight-950 hover:bg-white transition-all font-bold shadow-[0_0_20px_rgba(0,245,255,0.4)]"
                >
                  <ExternalLink className="w-4 h-4 sm:w-5 sm:h-5" />
                  <span>Launch Live Project</span>
                </a>
              )}
              <button
                onClick={() => {
                  playClick?.();
                  onClose();
                }}
                className="px-4 py-2.5 rounded-xl text-xs sm:text-sm font-medium text-slate-400 hover:text-white transition-colors"
              >
                Close
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
