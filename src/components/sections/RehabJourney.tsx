import React from 'react';
import { motion } from 'framer-motion';
import { CalendarCheck, Car, Stethoscope, Search, Activity, FileSpreadsheet, HeartPulse, CheckCircle2 } from 'lucide-react';
import physioTreatment from '../../assets/physio-treatment.png';
import postureCorrection from '../../assets/treatments/posture_correction.png';
import aboutImg from '../../assets/about.png';
import service1 from '../../assets/service-1.png';
import zkReception from '../../assets/zk-reception.png';

const fallbackImg = physioTreatment;

export const RehabJourney: React.FC = () => {
  const steps = [
    {
      step: '01',
      title: 'Appointment Scheduling',
      desc: 'Seamless booking via phone or WhatsApp. Your preferred home visit timing is confirmed across Chandigarh, Mohali, or Kharar.',
      image: zkReception,
      icon: <CalendarCheck size={22} className="text-brand-primary" />
    },
    {
      step: '02',
      title: 'Home Arrival & Hygiene Setup',
      desc: 'Our physiotherapist arrives punctually with sanitized equipment, protective wear, and portable clinical therapy modalities.',
      image: 'https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&w=1200&q=80',
      icon: <Car size={22} className="text-brand-primary" />
    },
    {
      step: '03',
      title: 'Clinical Assessment',
      desc: 'Thorough evaluation of joint range of motion, muscle strength, nerve reflexes, gait pattern, and pain trigger points.',
      image: service1,
      icon: <Stethoscope size={22} className="text-brand-primary" />
    },
    {
      step: '04',
      title: 'Evidence Diagnosis',
      desc: 'Formulating a clinical diagnostic report pinpointing root cause biomechanical dysfunctions or neurological deficits.',
      image: postureCorrection,
      icon: <Search size={22} className="text-brand-primary" />
    },
    {
      step: '05',
      title: 'Targeted Treatment Session',
      desc: 'Hands-on manual therapy, electrotherapy, PNF neuro-developmental exercises, or spinal decompression performed bedside.',
      image: physioTreatment,
      icon: <Activity size={22} className="text-brand-primary" />
    },
    {
      step: '06',
      title: 'Personalized Recovery Plan',
      desc: 'Structured home exercise handbook and daily goal milestones established for patient and family caregivers.',
      image: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=1200&q=80',
      icon: <FileSpreadsheet size={22} className="text-brand-primary" />
    },
    {
      step: '07',
      title: 'Continuous Follow-Up',
      desc: 'Regular re-evaluations, video guidance, and long-term joint care maintenance for sustained independence.',
      image: aboutImg,
      icon: <HeartPulse size={22} className="text-brand-primary" />
    }
  ];

  return (
    <section id="journey" className="py-24 relative z-10 overflow-hidden bg-bg-secondary">
      <div className="container mx-auto px-4 relative z-10">

        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-20 space-y-4">
          <span className="inline-block text-xs font-extrabold uppercase tracking-widest text-brand-primary px-4 py-1.5 rounded-full bg-brand-soft border border-brand-primary/20">
            7-Step Storytelling Home Visit Process
          </span>
          <h2 className="text-3xl sm:text-5xl font-black text-text-primary tracking-tight">
            The <span className="text-brand-primary">Home Visit Experience</span>
          </h2>
          <p className="text-base sm:text-lg text-text-secondary font-medium">
            Every step is transparent, sterile, and guided by certified rehabilitation professionals directly in your home.
          </p>
        </div>

        {/* Storytelling Timeline with Photos */}
        <div className="relative max-w-5xl mx-auto">
          {/* Central Connecting Line */}
          <div className="hidden lg:block absolute left-1/2 top-10 bottom-10 w-0.5 bg-brand-primary/30 transform -translate-x-1/2" />

          <div className="space-y-16">
            {steps.map((item, index) => {
              const isEven = index % 2 === 0;

              return (
                <motion.div
                  key={item.step}
                  initial={{ opacity: 0, y: 35 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.08 }}
                  className={`relative flex flex-col lg:flex-row items-center gap-8 ${
                    isEven ? 'lg:flex-row-reverse' : ''
                  }`}
                >
                  {/* Content Card */}
                  <div className="w-full lg:w-1/2">
                    <div className="p-7 sm:p-8 rounded-3xl bg-bg-surface border border-border-subtle hover:border-brand-primary hover:shadow-lg transition-all group space-y-4 shadow-sm">

                      <div className="flex items-center justify-between">
                        <span className="text-lg font-black text-brand-primary-text bg-brand-primary px-3.5 py-1 rounded-xl">
                          Step {item.step}
                        </span>
                        <div className="w-11 h-11 rounded-2xl bg-brand-soft border border-brand-primary/20 flex items-center justify-center group-hover:scale-110 transition-transform">
                          {item.icon}
                        </div>
                      </div>

                      <h3 className="text-xl font-extrabold text-text-primary group-hover:text-brand-primary transition-colors">
                        {item.title}
                      </h3>

                      <p className="text-sm text-text-secondary leading-relaxed font-medium">
                        {item.desc}
                      </p>

                    </div>
                  </div>

                  {/* Photo Card */}
                  <div className="w-full lg:w-1/2">
                    <div className="relative aspect-[16/10] rounded-3xl overflow-hidden bg-bg-surface border border-border-subtle shadow-md group">
                      <img
                        src={item.image}
                        alt={item.title}
                        onError={(e) => {
                          (e.target as HTMLImageElement).src = fallbackImg;
                        }}
                        className="w-full h-full object-cover transform scale-100 group-hover:scale-105 transition-transform duration-700"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-slate-900/70 via-slate-900/15 to-transparent" />
                      <div className="absolute top-4 right-4 z-10 px-2.5 py-0.5 rounded bg-bg-surface/95 border-l-2 border-brand-primary text-[8px] font-black uppercase text-text-primary shadow-sm tracking-widest">
                        ZK REHAB SPHERE
                      </div>
                      <div className="absolute bottom-4 left-4 z-10 flex items-center gap-2">
                        <CheckCircle2 size={16} className="text-[#CCFBF1]" />
                        <span className="text-xs font-bold text-white tracking-wide">
                          Step {item.step} • {item.title}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Central Node Dot */}
                  <div className="hidden lg:flex absolute left-1/2 transform -translate-x-1/2 w-8 h-8 rounded-full bg-bg-surface border-2 border-brand-primary items-center justify-center z-20 shadow-md">
                    <div className="w-2.5 h-2.5 rounded-full bg-brand-primary" />
                  </div>

                </motion.div>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
};
