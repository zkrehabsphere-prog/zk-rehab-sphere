import React from 'react';
import { motion } from 'framer-motion';
import { CalendarCheck, Home, BriefcaseMedical, Car, Users, Clock, CheckCircle2, ArrowRight } from 'lucide-react';

interface HomeVisitAdvantageProps {
  onOpenBooking: () => void;
}

export const HomeVisitAdvantage: React.FC<HomeVisitAdvantageProps> = ({ onOpenBooking }) => {
  const doorstepSteps = [
    {
      step: '01',
      title: 'Book a Convenient Home Slot',
      description: 'Pick morning, afternoon, or evening — same-day home visit slots available across Chandigarh, Mohali & Kharar.',
      icon: <CalendarCheck size={22} className="text-brand-primary" />,
    },
    {
      step: '02',
      title: 'Specialist Arrives With Portable Kit',
      description: 'A certified BPT/MPT physiotherapist reaches your doorstep within 60 minutes carrying sanitized Ultrasound, TENS & rehab tools.',
      icon: <BriefcaseMedical size={22} className="text-brand-primary" />,
    },
    {
      step: '03',
      title: '1-on-1 Living Room Rehabilitation',
      description: '45–60 minutes of undivided bedside care tailored to your home stairs, bed height, and daily mobility routine.',
      icon: <Home size={22} className="text-brand-primary" />,
    },
  ];

  const advantages = [
    {
      icon: <Car size={18} className="text-brand-primary" />,
      title: 'Zero Painful Travel',
      desc: 'No traffic, stairs, or painful cab rides after surgery, stroke, or acute back pain.',
    },
    {
      icon: <Clock size={18} className="text-brand-primary" />,
      title: 'No Clinic Waiting Rooms',
      desc: 'Your physiotherapist starts right on schedule in the privacy of your own room.',
    },
    {
      icon: <BriefcaseMedical size={18} className="text-brand-primary" />,
      title: 'Hospital Equipment at Home',
      desc: 'Portable therapeutic ultrasound, TENS/EMS, traction belts & balance kits brought to you.',
    },
    {
      icon: <Users size={18} className="text-brand-primary" />,
      title: 'Family Caregiver Guidance',
      desc: 'We train family members on safe transfers, posture support, and daily home exercises.',
    },
  ];

  return (
    <section id="home-visit-process" className="py-20 relative z-10 overflow-hidden bg-bg-primary">
      <div className="container mx-auto px-4 relative z-10">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-14 space-y-4">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-brand-soft border border-brand-primary/20 text-brand-primary text-xs font-extrabold uppercase tracking-widest">
            <Home size={13} />
            100% Doorstep Physiotherapy Model
          </span>
          <h2 className="text-3xl sm:text-5xl font-black text-text-primary tracking-tight">
            Clinic-Grade Rehab, <span className="text-brand-primary">Delivered To Your Home</span>
          </h2>
          <p className="text-text-secondary text-sm sm:text-base leading-relaxed font-medium">
            Skip stressful hospital commutes and crowded waiting halls. Every session happens safely in your own living room.
          </p>
        </div>

        {/* 3-Step Doorstep Flow */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto mb-12">
          {doorstepSteps.map((item, idx) => (
            <motion.div
              key={item.step}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.35 }}
              className="relative p-7 rounded-3xl bg-bg-surface border border-border-subtle hover:border-brand-primary shadow-sm hover:shadow-lg transition-all flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-5">
                  <div className="w-12 h-12 rounded-2xl bg-brand-soft border border-brand-primary/20 flex items-center justify-center">
                    {item.icon}
                  </div>
                  <span className="text-xs font-black tracking-widest px-3 py-1 rounded-full bg-bg-secondary border border-border-subtle text-brand-primary">
                    STEP {item.step}
                  </span>
                </div>
                <h3 className="text-lg font-black text-text-primary mb-2">{item.title}</h3>
                <p className="text-xs sm:text-sm text-text-secondary leading-relaxed font-medium">
                  {item.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Home Visit vs Clinic Comparison Banner */}
        <div className="max-w-6xl mx-auto rounded-3xl bg-bg-secondary border border-border-subtle p-6 sm:p-8 shadow-sm">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 mb-6 pb-6 border-b border-border-subtle">
            <div>
              <span className="text-[11px] font-extrabold uppercase tracking-widest text-brand-primary">
                Why Families Prefer Home Visits
              </span>
              <h3 className="text-xl sm:text-2xl font-black text-text-primary mt-1">
                Faster, Safer Recovery Without Stepping Outside
              </h3>
            </div>
            <button
              onClick={onOpenBooking}
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-2xl bg-accent-cta hover:bg-accent-cta-hover text-accent-cta-text text-xs font-black uppercase tracking-wider shadow-md hover:scale-[1.02] active:scale-95 transition-all cursor-pointer shrink-0"
            >
              <span>Schedule a Home Visit</span>
              <ArrowRight size={15} />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {advantages.map((adv) => (
              <div key={adv.title} className="p-4 rounded-2xl bg-bg-surface border border-border-subtle space-y-2">
                <div className="flex items-center gap-2.5">
                  <div className="w-9 h-9 rounded-xl bg-brand-soft flex items-center justify-center shrink-0">
                    {adv.icon}
                  </div>
                  <h4 className="text-sm font-extrabold text-text-primary">{adv.title}</h4>
                </div>
                <p className="text-xs text-text-secondary leading-relaxed font-medium">{adv.desc}</p>
              </div>
            ))}
          </div>

          <div className="mt-6 pt-4 border-t border-border-subtle flex flex-wrap items-center justify-center gap-x-8 gap-y-2 text-xs font-bold text-text-primary">
            <span className="inline-flex items-center gap-1.5">
              <CheckCircle2 size={14} className="text-brand-primary" />
              Zero Travel Fees Across Tricity
            </span>
            <span className="inline-flex items-center gap-1.5">
              <CheckCircle2 size={14} className="text-brand-primary" />
              60-Min Emergency Home Arrival
            </span>
            <span className="inline-flex items-center gap-1.5">
              <CheckCircle2 size={14} className="text-brand-primary" />
              Sanitized Portable Modalities Included
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};
