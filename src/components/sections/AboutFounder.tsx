import React, { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { Award, GraduationCap, Clock, MapPin, Sparkles } from 'lucide-react';
import founderImg from '../../assets/founder.jpeg';
import { useCursor } from '../../context/CursorContext';
import { useSiteData } from '../../context/SiteDataContext';

export const AboutFounder: React.FC = () => {
  const { settings, getManagedImage, getAltText } = useSiteData();
  const { setCursorMode, setCursorText } = useCursor();
  const founderName = settings.founderName || 'Sajid Khan';
  const founderTitle = settings.founderTitle || 'Founder & Director';
  const founderBio =
    settings.founderBio ||
    '"Our single mission at ZK Rehab Sphere is to deliver hospital-grade clinical precision directly inside the comfortable, familiar environment of the patient’s home. Pain and mobility loss should never require grueling daily clinic commutes."';
  const phone = settings.phone || '+91 7340820883';
  const cardRef = useRef<HTMLDivElement>(null);
  const [rotateX, setRotateX] = useState(0);
  const [rotateY, setRotateY] = useState(0);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const rX = ((y - centerY) / centerY) * -10;
    const rY = ((x - centerX) / centerX) * 10;

    setRotateX(rX);
    setRotateY(rY);
  };

  const handleMouseLeave = () => {
    setRotateX(0);
    setRotateY(0);
  };

  const milestones = [
    { year: '2016', title: 'Graduated BPT', desc: 'Top academic honors in neurological diagnostic therapy.' },
    { year: '2019', title: 'MPT Neurology Specialization', desc: 'Advanced clinical mastery in stroke & spinal rehab protocols.' },
    { year: '2021', title: 'Home Care Initiative', desc: 'Pioneered evidence-based home visit physiotherapy across Chandigarh.' },
    { year: 'Present', title: 'Founder - ZK Rehab Sphere', desc: 'Leading 500+ successful home patient recoveries across Tricity.' }
  ];

  return (
    <section id="about-founder" className="py-24 relative overflow-hidden bg-bg-primary">
      <div className="container mx-auto px-4 relative z-10">

        {/* Section Header Pill */}
        <div className="flex justify-center mb-12">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-brand-soft border border-brand-primary/20 text-brand-primary text-xs font-extrabold uppercase tracking-widest"
          >
            <Sparkles size={16} className="text-brand-primary" />
            <span>Leadership & Expertise</span>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">

          {/* Left Column: 3D Mouse Parallax Portrait */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="relative w-full max-w-md perspective-1000">
              <motion.div
                ref={cardRef}
                onMouseMove={handleMouseMove}
                onMouseLeave={handleMouseLeave}
                animate={{ rotateX, rotateY }}
                transition={{ type: 'spring', stiffness: 250, damping: 20 }}
                onMouseEnter={() => {
                  setCursorMode('explore');
                  setCursorText(founderName);
                }}
                className="relative rounded-3xl overflow-hidden bg-bg-surface border border-border-subtle shadow-xl transform-style-3d group cursor-pointer"
              >
                <div className="relative aspect-[4/5] overflow-hidden bg-bg-secondary">
                  <img
                    src={getManagedImage('about.founder', founderImg)}
                    alt={getAltText('about.founder', `${founderName} - Founder ZK Rehab Sphere`)}
                    className="w-full h-full object-cover transform scale-105 group-hover:scale-110 transition-transform duration-700 object-top"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/45 via-transparent to-transparent" />
                </div>

                <div className="p-6 bg-bg-surface border-t border-border-subtle">
                  <h3 className="text-2xl font-black text-text-primary tracking-tight">{founderName}</h3>
                  <p className="text-sm font-semibold text-brand-primary">{founderTitle}</p>

                  <div className="flex items-center gap-4 mt-3 pt-3 border-t border-border-subtle text-xs text-text-secondary">
                    <span className="flex items-center gap-1 font-bold text-text-primary">
                      <Award size={14} className="text-brand-primary" /> 8+ Yrs Experience
                    </span>
                    <span className="flex items-center gap-1 font-bold text-text-primary">
                      <MapPin size={14} className="text-brand-primary" /> Chandigarh Tricity
                    </span>
                  </div>
                </div>

              </motion.div>
            </div>
          </div>

          {/* Right Column */}
          <div className="lg:col-span-7 space-y-8">
            <div className="space-y-4">
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-text-primary tracking-tight leading-tight">
                Meet <span className="text-brand-primary">{founderName}</span>
              </h2>
              <p className="text-lg font-bold text-brand-primary">
                Pioneering Ethical, Science-Backed Home Visit Physiotherapy Across North India.
              </p>
              <p className="text-text-secondary text-base leading-relaxed font-medium">
                {founderBio}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="p-4 rounded-2xl bg-bg-secondary border border-border-subtle flex items-start gap-3">
                <div className="w-10 h-10 rounded-xl bg-brand-soft border border-brand-primary/20 text-brand-primary flex items-center justify-center shrink-0">
                  <GraduationCap size={20} />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-text-primary">Academic Qualifications</h4>
                  <p className="text-xs text-text-secondary mt-0.5">BPT, MPT (Neurology Rehabilitation Specialist)</p>
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-bg-secondary border border-border-subtle flex items-start gap-3">
                <div className="w-10 h-10 rounded-xl bg-brand-soft border border-brand-primary/20 text-brand-primary flex items-center justify-center shrink-0">
                  <Award size={20} />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-text-primary">Specialized Certifications</h4>
                  <p className="text-xs text-text-secondary mt-0.5">Dry Needling, Hijama & Spinal Decompression</p>
                </div>
              </div>
            </div>

            <div className="space-y-3 pt-2">
              <h4 className="text-xs font-extrabold uppercase tracking-widest text-brand-primary flex items-center gap-2">
                <Clock size={16} /> Clinical & Leadership Journey
              </h4>

              <div className="relative border-l-2 border-brand-primary/30 ml-3 space-y-6 pl-6 pt-2">
                {milestones.map((item, idx) => (
                  <div key={idx} className="relative group">
                    <div className="absolute -left-[31px] top-1 w-4 h-4 rounded-full bg-bg-surface border-2 border-brand-primary group-hover:bg-brand-primary transition-colors" />

                    <div className="flex items-center gap-2">
                      <span className="text-xs font-black text-brand-primary bg-brand-soft px-2 py-0.5 rounded border border-brand-primary/20">
                        {item.year}
                      </span>
                      <h5 className="text-sm font-bold text-text-primary">{item.title}</h5>
                    </div>
                    <p className="text-xs text-text-secondary mt-1">{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-4 flex items-center justify-between border-t border-border-subtle">
              <div>
                <span className="text-xs text-text-secondary font-semibold block">Official Director Signature</span>
                <span className="font-serif italic text-2xl font-bold text-brand-primary tracking-wide">{founderName}</span>
              </div>
              <div className="text-right">
                <span className="text-xs text-text-secondary block">Direct Consultations</span>
                <span className="text-xs font-bold text-brand-primary">{phone}</span>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
