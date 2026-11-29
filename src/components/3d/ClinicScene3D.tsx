import React from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, HeartPulse, Activity } from 'lucide-react';

export const ClinicScene3D: React.FC = () => {
  return (
    <div className="w-full h-[380px] sm:h-[450px] relative flex items-center justify-center overflow-hidden">
      {/* Outer Rotating Teal Ring */}
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ repeat: Infinity, duration: 25, ease: 'linear' }}
        className="absolute w-72 h-72 rounded-full border border-dashed border-brand-primary/35"
      />

      {/* Inner Counter Rotating Ring */}
      <motion.div
        animate={{ rotate: -360 }}
        transition={{ repeat: Infinity, duration: 20, ease: 'linear' }}
        className="absolute w-56 h-56 rounded-full border border-brand-primary/25"
      />

      {/* Center 3D Floating Card */}
      <motion.div
        animate={{ y: [0, -15, 0] }}
        transition={{ repeat: Infinity, duration: 4, ease: 'easeInOut' }}
        className="relative z-10 w-32 h-32 rounded-3xl bg-bg-surface border border-border-subtle shadow-xl flex flex-col items-center justify-center text-brand-primary gap-2"
      >
        <div className="w-12 h-12 rounded-2xl bg-brand-soft border border-brand-primary/25 text-brand-primary flex items-center justify-center">
          <Activity size={28} />
        </div>
        <span className="text-[10px] font-black uppercase tracking-wider text-text-primary">Evidence Care</span>
      </motion.div>

      {/* Orbiting Satellite Badges */}
      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 3.5, ease: 'easeInOut' }}
        className="absolute top-10 left-10 p-3 rounded-2xl bg-bg-surface border border-border-subtle shadow-md text-xs font-bold text-text-primary flex items-center gap-2"
      >
        <ShieldCheck size={16} className="text-brand-primary" />
        <span>100% Home Visit</span>
      </motion.div>

      <motion.div
        animate={{ y: [0, -10, 0] }}
        transition={{ repeat: Infinity, duration: 4.5, ease: 'easeInOut' }}
        className="absolute bottom-10 right-10 p-3 rounded-2xl bg-bg-surface border border-border-subtle shadow-md text-xs font-bold text-text-primary flex items-center gap-2"
      >
        <HeartPulse size={16} className="text-brand-primary" />
        <span>98.4% Recovery Rate</span>
      </motion.div>
    </div>
  );
};
