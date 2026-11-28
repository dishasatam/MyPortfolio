import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export const LoadingScreen: React.FC<{ onComplete: () => void }> = ({ onComplete }) => {
  const [progress, setProgress] = useState(0);
  const [isDone, setIsDone] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(timer);
          setTimeout(() => {
            setIsDone(true);
            setTimeout(onComplete, 600);
          }, 200);
          return 100;
        }
        const step = Math.floor(Math.random() * 15) + 8;
        return Math.min(prev + step, 100);
      });
    }, 70);

    return () => clearInterval(timer);
  }, [onComplete]);

  return (
    <AnimatePresence>
      {!isDone && (
        <motion.div
          className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-midnight-950 text-white select-none"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, y: -20, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] } }}
        >
          {/* Animated Background Ambience */}
          <div className="absolute inset-0 bg-hero-glow opacity-60 pointer-events-none" />

          {/* Monogram Box */}
          <motion.div
            className="relative z-10 flex flex-col items-center"
            initial={{ scale: 0.85, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.5 }}
          >
            <div className="relative mb-6">
              <div className="w-20 h-20 rounded-2xl bg-gradient-to-tr from-midnight-900 via-midnight-850 to-midnight-800 border border-cyber-cyan/40 flex items-center justify-center shadow-[0_0_40px_rgba(0,245,255,0.25)]">
                <span className="font-display font-extrabold text-3xl text-gradient-cyan-violet tracking-wider">
                  DS
                </span>
              </div>
              <motion.div
                className="absolute -inset-1.5 rounded-2xl border border-electric-violet/50 pointer-events-none"
                animate={{ rotate: 360 }}
                transition={{ duration: 8, repeat: Infinity, ease: 'linear' }}
              />
            </div>

            <h1 className="font-display text-xl sm:text-2xl font-bold tracking-tight mb-1 text-slate-100">
              DISHA SATAM
            </h1>
            <p className="text-xs font-mono tracking-widest text-cyber-cyan/90 uppercase mb-8">
              BEYOND CODE • PORTFOLIO
            </p>

            {/* Progress Bar */}
            <div className="w-64 sm:w-72 h-1.5 rounded-full bg-slate-800/80 overflow-hidden border border-white/5 relative">
              <motion.div
                className="h-full bg-gradient-to-r from-cyber-cyan via-electric-violet to-cyber-cyan bg-[length:200%_100%]"
                style={{ width: `${progress}%` }}
                transition={{ ease: 'easeOut', duration: 0.2 }}
              />
            </div>

            <div className="mt-4 flex justify-between w-64 sm:w-72 text-xs font-mono text-slate-400">
              <span>INITIALIZING SYSTEM</span>
              <span className="text-cyber-cyan font-semibold">{progress}%</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
