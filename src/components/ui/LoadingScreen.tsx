import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Activity, HeartPulse } from 'lucide-react';
import logoImg from '../../assets/logo.png';

export const LoadingScreen: React.FC<{ onComplete: () => void }> = ({ onComplete }) => {
  const [progress, setProgress] = useState(0);
  const [isFinished, setIsFinished] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => {
            setIsFinished(true);
            setTimeout(onComplete, 200);
          }, 100);
          return 100;
        }
        const increment = Math.floor(Math.random() * 25) + 15;
        return Math.min(100, prev + increment);
      });
    }, 40);

    return () => clearInterval(interval);
  }, [onComplete]);

  return (
    <AnimatePresence>
      {!isFinished && (
        <motion.div
          exit={{ opacity: 0, scale: 1.03 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="fixed inset-0 z-[10000] flex flex-col items-center justify-center bg-bg-primary text-text-primary select-none overflow-hidden"
        >
          {/* Background Ambient Glow */}
          <div className="absolute w-[400px] h-[400px] rounded-full bg-brand-soft/60 blur-[100px] animate-pulse" />

          {/* Center Brand Container */}
          <div className="relative z-10 flex flex-col items-center max-w-sm px-6 text-center">
            {/* Animated Logo Container */}
            <motion.div
              initial={{ scale: 0.85, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.4 }}
              className="relative w-24 h-24 mb-6 rounded-2xl bg-white border-2 border-brand-primary/30 p-3 shadow-lg flex items-center justify-center"
            >
              <img src={logoImg} alt="ZK Rehab Sphere" className="w-full h-full object-contain rounded-xl" />

              {/* Heartbeat pulse badge */}
              <motion.div
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ repeat: Infinity, duration: 1.5 }}
                className="absolute -top-2 -right-2 w-7 h-7 rounded-full bg-brand-primary text-text-inverse flex items-center justify-center shadow-md"
              >
                <HeartPulse size={16} />
              </motion.div>
            </motion.div>

            {/* Title */}
            <h2 className="text-2xl font-bold tracking-tight text-text-primary mb-1">
              ZK REHAB <span className="text-brand-primary">SPHERE</span>
            </h2>
            <p className="text-xs text-text-secondary font-semibold tracking-widest uppercase mb-8">
              Evidence-Based Rehabilitation Ecosystem
            </p>

            {/* Progress Bar Container */}
            <div className="w-full bg-bg-secondary rounded-full h-2.5 p-0.5 border border-border-subtle mb-4 relative overflow-hidden">
              <motion.div
                className="h-full bg-brand-primary rounded-full"
                style={{ width: `${progress}%` }}
                transition={{ ease: 'easeOut' }}
              />
            </div>

            {/* Progress % and Status */}
            <div className="w-full flex items-center justify-between text-xs text-text-secondary font-mono">
              <span className="flex items-center gap-1.5 text-brand-primary font-semibold">
                <Activity size={12} className="animate-spin" /> Loading...
              </span>
              <span className="font-bold text-text-primary">{progress}%</span>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
