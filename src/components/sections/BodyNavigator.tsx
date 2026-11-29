import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Activity, CheckCircle2, Star, Clock,
  Dumbbell, Compass, ChevronRight, Zap
} from 'lucide-react';
import { bodyConditions } from '../../services/seedData';
import { BodyPartCondition } from '../../types';
import { useSiteData } from '../../context/SiteDataContext';
import { useCursor } from '../../context/CursorContext';

// Import high-resolution condition images
import bodyNeckImg from '../../assets/treatments/body_neck.png';
import bodyShoulderImg from '../../assets/treatments/joint_pain_management.png';
import bodyBackImg from '../../assets/treatments/lower_back_pain.png';
import bodyKneeImg from '../../assets/treatments/post_surgery_rehab.png';
import fallbackImg from '../../assets/physio-treatment.png';

interface BodyNavigatorProps {
  onOpenBooking: (serviceName?: string) => void;
}

const regionVisuals: Record<string, {
  image: string;
  timeline: string;
  explanation: string;
  milestones: { week: string; goal: string }[];
}> = {
  neck: {
    image: bodyNeckImg,
    timeline: '2–4 Weeks (8–10 Sessions)',
    explanation: 'Cervical spondylosis and neck stiffness are treated using gentle joint decompression, myofascial release, and upper trapezius posture realignment.',
    milestones: [
      { week: 'Week 1', goal: 'Relieve pain & release muscle stiffness' },
      { week: 'Week 2', goal: 'Restore range of head rotation' },
      { week: 'Week 3-4', goal: 'Ergonomic training & posture correction' }
    ]
  },
  shoulder: {
    image: bodyShoulderImg,
    timeline: '4–8 Weeks (12–16 Sessions)',
    explanation: 'Adhesive capsulitis (Frozen Shoulder) and rotator cuff tendinitis require progressive joint capsular stretching, passive elevation, and active resistance training.',
    milestones: [
      { week: 'Week 1-2', goal: 'Pain mitigation & passive flex mobilization' },
      { week: 'Week 3-4', goal: 'Active assistive rotation exercises' },
      { week: 'Week 5-8', goal: 'Functional strength load recovery' }
    ]
  },
  back: {
    image: bodyBackImg,
    timeline: '3–6 Weeks (10–14 Sessions)',
    explanation: 'Sciatica and disc herniation (L4-L5) respond rapidly to McKenzie disc extension centralization, core stabilization, and sciatic nerve flossing.',
    milestones: [
      { week: 'Week 1', goal: 'Decompression & pain centralization' },
      { week: 'Week 2-3', goal: 'Lumbar spine stability & core activation' },
      { week: 'Week 4-6', goal: 'Flexibility retention & lift training' }
    ]
  },
  hip: {
    image: 'https://images.unsplash.com/photo-1582719471384-894fca16e374?auto=format&fit=crop&w=1200&q=80',
    timeline: '4–8 Weeks Post-Op',
    explanation: 'Total Hip Replacement (THR) and hip osteoarthritis home rehab focuses on progressive weight-bearing, gait correction, and gluteus medius strengthening.',
    milestones: [
      { week: 'Week 1-2', goal: 'Assisted mobilization & scar management' },
      { week: 'Week 3-4', goal: 'Hip abductor activation & gate stance correction' },
      { week: 'Week 5-8', goal: 'Unassisted balance & stairs climbing' }
    ]
  },
  knee: {
    image: bodyKneeImg,
    timeline: '3–6 Weeks Post-Op',
    explanation: 'Total Knee Replacement (TKR) and ACL ligament tears require early terminal knee extension, quad activation, swelling reduction, and stairs training.',
    milestones: [
      { week: 'Week 1', goal: 'Pain management & 90-degree flexion arc' },
      { week: 'Week 2-3', goal: 'Terminal quad extension & leg raise' },
      { week: 'Week 4-6', goal: 'Progressive load bearing & gait cycle' }
    ]
  },
  ankle: {
    image: 'https://images.unsplash.com/photo-1597764690523-15bea4c581c9?auto=format&fit=crop&w=1200&q=80',
    timeline: '2–4 Weeks (6–8 Sessions)',
    explanation: 'Plantar fasciitis and chronic ankle sprains are managed with proprioception balance training, calf stretching, and arch support guidance.',
    milestones: [
      { week: 'Week 1', goal: 'Joint stability & swelling reduction' },
      { week: 'Week 2', goal: 'Proprioception balance board practice' },
      { week: 'Week 3-4', goal: 'Achilles loading & dynamic mobility' }
    ]
  }
};

export const BodyNavigator: React.FC<BodyNavigatorProps> = ({ onOpenBooking }) => {
  const { experts, getManagedImage, getAltText } = useSiteData();
  const { setCursorMode, setCursorText } = useCursor();
  const [viewAngle, setViewAngle] = useState<'front' | 'back'>('front');
  const [selectedPartKey, setSelectedPartKey] = useState<string>('knee');

  const selectedCondition: BodyPartCondition =
    bodyConditions.find((b) => b.partKey === selectedPartKey) || bodyConditions[0];

  const assignedExperts = experts.filter((e) => selectedCondition.relatedExpertIds.includes(e.id));
  const activeVisual = regionVisuals[selectedPartKey] || regionVisuals['knee'];

  const nodes = [
    { key: 'neck', name: 'Neck / Cervical', view: 'both', top: '18%', left: '50%', labelClass: 'left-11 top-1/2 -translate-y-1/2 translate-z-[45px] hover:translate-z-[55px]' },
    { key: 'shoulder', name: 'Shoulders', view: 'front', top: '24%', left: '32%', labelClass: 'right-11 top-1/2 -translate-y-1/2 translate-z-[45px] hover:translate-z-[55px]' },
    { key: 'back', name: 'Lumbar Back', view: 'back', top: '40%', left: '50%', labelSide: 'right', labelClass: 'left-11 top-1/2 -translate-y-1/2 translate-z-[45px] hover:translate-z-[55px]' },
    { key: 'hip', name: 'Hip & Pelvis', view: 'both', top: '55%', left: '42%', labelClass: 'right-11 top-1/2 -translate-y-1/2 translate-z-[45px] hover:translate-z-[55px]' },
    { key: 'knee', name: 'Knee Joint', view: 'both', top: '75%', left: '44%', labelClass: 'left-11 top-1/2 -translate-y-1/2 translate-z-[45px] hover:translate-z-[55px]' },
    { key: 'ankle', name: 'Ankle & Foot', view: 'front', top: '91%', left: '42%', labelClass: 'right-11 top-1/2 -translate-y-1/2 translate-z-[45px] hover:translate-z-[55px]' },
  ];

  return (
    <section id="navigator" className="py-24 relative z-10 overflow-hidden bg-bg-primary">

      <div className="container mx-auto px-4 relative z-10">

        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-widest text-brand-primary px-4 py-1.5 rounded-full bg-brand-soft border border-brand-primary/20">
            <Zap size={14} className="text-brand-primary" /> Interactive Joint Assessment
          </span>
          <h2 className="text-3xl sm:text-5xl font-black text-text-primary tracking-tight">
            Anatomical Body <span className="text-brand-primary">Explorer</span>
          </h2>
          <p className="text-base text-text-secondary font-medium">
            Select a highlighted joint node on the diagnostic blueprint to view the clinical recovery roadmap, home protocols, and matched specialists.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start max-w-7xl mx-auto">

          {/* Left Column: Blueprint Map */}
          <div className="lg:col-span-5 flex flex-col items-center">
            {/* Front / Back Toggle */}
            <div className="flex items-center gap-2 p-1.5 rounded-2xl bg-bg-secondary border border-border-subtle mb-8 shadow-sm">
              <button
                onClick={() => setViewAngle('front')}
                className={`px-5 py-2.5 rounded-xl text-xs font-black uppercase tracking-wider transition-all cursor-pointer ${
                  viewAngle === 'front'
                    ? 'bg-brand-primary text-brand-primary-text shadow-sm scale-105'
                    : 'text-text-secondary hover:text-brand-primary'
                }`}
              >
                Anterior (Front)
              </button>
              <button
                onClick={() => setViewAngle('back')}
                className={`px-5 py-2.5 rounded-xl text-xs font-black uppercase tracking-wider transition-all cursor-pointer ${
                  viewAngle === 'back'
                    ? 'bg-brand-primary text-brand-primary-text shadow-sm scale-105'
                    : 'text-text-secondary hover:text-brand-primary'
                }`}
              >
                Posterior (Back)
              </button>
            </div>

            {/* Anatomical Graphic Box */}
            <div className="relative w-[320px] h-[520px] rounded-[32px] bg-bg-secondary border border-border-subtle p-6 flex items-center justify-center shadow-lg perspective-1000 transform-style-3d">
              {/* Anatomical Outline SVG */}
              <motion.div
                animate={{ rotateY: [-8, 8, -8] }}
                transition={{ repeat: Infinity, duration: 12, ease: 'easeInOut' }}
                className="relative w-full h-full flex items-center justify-center opacity-85 select-none transform-style-3d"
              >
                <svg viewBox="0 0 200 400" className="w-full h-full stroke-brand-primary/50 fill-brand-soft/40 stroke-[2.2]">
                  <circle cx="100" cy="55" r="18" className="stroke-[2.5] stroke-brand-primary/60" />
                  <line x1="100" y1="73" x2="100" y2="210" className="stroke-[2.5] stroke-brand-primary/60 stroke-dasharray-[2,2]" />
                  <line x1="64" y1="96" x2="136" y2="96" className="stroke-[3.5] stroke-brand-primary/60" />
                  <path d="M78,210 L122,210 L115,225 L85,225 Z" className="fill-brand-soft stroke-[2.5]" />
                  <path d="M78,96 L64,120 L72,210 L128,210 L136,120 L122,96 Z" className="fill-none stroke-brand-primary/45" />
                  <path d="M64,96 L45,150 L38,200" className="fill-none stroke-brand-primary/45 stroke-[4.5]" strokeLinecap="round" />
                  <path d="M136,96 L155,150 L162,200" className="fill-none stroke-brand-primary/45 stroke-[4.5]" strokeLinecap="round" />
                  <path d="M85,225 L88,300 L84,370" className="fill-none stroke-brand-primary/45 stroke-[5.5]" strokeLinecap="round" />
                  <path d="M115,225 L112,300 L116,370" className="fill-none stroke-brand-primary/45 stroke-[5.5]" strokeLinecap="round" />
                </svg>
              </motion.div>

              {/* Anatomical Nodes Map */}
              {nodes
                .filter((node) => node.view === 'both' || node.view === viewAngle)
                .map((node) => {
                  const isSelected = selectedPartKey === node.key;

                  return (
                    <button
                      key={node.key}
                      style={{
                        top: node.top,
                        left: node.left,
                        transform: 'translate(-50%, -50%)',
                        transformStyle: 'preserve-3d'
                      }}
                      onClick={() => setSelectedPartKey(node.key)}
                      onMouseEnter={() => {
                        setCursorMode('explore');
                        setCursorText(node.name);
                      }}
                      onMouseLeave={() => {
                        setCursorMode('default');
                        setCursorText('');
                      }}
                      className="absolute group cursor-pointer z-30 transform-style-3d"
                    >
                      <span
                        className={`absolute -inset-3.5 rounded-full transition-all duration-300 ${
                          isSelected
                            ? 'bg-accent-cta/25 animate-ping opacity-100'
                            : 'bg-brand-primary/10 group-hover:bg-brand-primary/20'
                        }`}
                      />
                      <div
                        className={`relative w-9 h-9 rounded-full border-2 flex items-center justify-center transition-all duration-500 transform-style-3d ${
                          isSelected
                            ? 'bg-accent-cta border-white text-accent-cta-text scale-110 shadow-md translate-z-[30px]'
                            : 'bg-bg-surface border-brand-primary/50 text-brand-primary group-hover:scale-105 translate-z-[15px]'
                        }`}
                      >
                        <div className={`w-3 h-3 rounded-full ${isSelected ? 'bg-white' : 'bg-brand-primary animate-pulse'}`} />
                      </div>

                      {/* Joint Label */}
                      <span
                        className={`absolute whitespace-nowrap text-[9px] font-black uppercase tracking-widest px-2.5 py-1 rounded-md border transition-all duration-300 transform-style-3d ${node.labelClass} ${
                          isSelected
                            ? 'bg-brand-primary text-brand-primary-text border-brand-primary shadow-md z-40 scale-105'
                            : 'bg-bg-surface text-text-primary border-border-subtle opacity-90 group-hover:opacity-100 group-hover:border-brand-primary z-20 shadow-xs'
                        }`}
                      >
                        {node.name}
                      </span>
                    </button>
                  );
                })}
            </div>
          </div>

          {/* Right Column: Detail Card */}
          <div className="lg:col-span-7">
            <AnimatePresence mode="wait">
              <motion.div
                key={selectedCondition.id}
                initial={{ opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.97 }}
                transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                className="rounded-[32px] bg-bg-surface border border-border-subtle p-6 sm:p-8 space-y-6 shadow-lg"
              >
                {/* Header Pane */}
                <div className="flex flex-wrap items-center justify-between gap-4 border-b border-border-subtle pb-4">
                  <div className="space-y-1">
                    <span className="text-[10px] font-black uppercase tracking-widest text-brand-primary">
                      Anatomical Diagnostic Region
                    </span>
                    <h3 className="text-2xl sm:text-3xl font-black text-text-primary">
                      {selectedCondition.partName}
                    </h3>
                  </div>

                  <button
                    onClick={() => onOpenBooking(`${selectedCondition.partName} Care`)}
                    className="px-5 py-3 rounded-xl text-xs font-black uppercase tracking-wider text-accent-cta-text bg-accent-cta hover:bg-accent-cta-hover hover:scale-[1.03] active:scale-95 transition-all shadow-md cursor-pointer"
                  >
                    Book Home Consult
                  </button>
                </div>

                {/* Treatment Image & Recovery Timeline */}
                <div className="grid grid-cols-1 sm:grid-cols-12 gap-6 items-center">
                  <div className="sm:col-span-5 relative aspect-[16/11] rounded-2xl overflow-hidden bg-bg-secondary border border-border-subtle shadow-sm">
                    <img
                      src={getManagedImage(`condition.${selectedPartKey}`, activeVisual.image)}
                      alt={getAltText(`condition.${selectedPartKey}`, selectedCondition.partName)}
                      onError={(e) => {
                        (e.target as HTMLImageElement).src = fallbackImg;
                      }}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-900/50 via-transparent to-transparent" />
                    <div className="absolute top-3 right-3 z-10 px-2 py-0.5 rounded bg-bg-surface/95 border-l-2 border-brand-primary text-[8px] font-black uppercase text-text-primary shadow-sm tracking-widest">
                      ZK REHAB SPHERE
                    </div>
                    <span className="absolute bottom-3 left-3 text-[9px] font-black uppercase tracking-widest text-brand-primary bg-bg-surface/95 px-2.5 py-1 rounded-md border border-border-subtle">
                      Verified Session
                    </span>
                  </div>

                  <div className="sm:col-span-7 space-y-4">
                    <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-brand-soft border border-brand-primary/25 text-brand-primary text-xs font-black uppercase tracking-wider">
                      <Clock size={14} className="text-brand-primary" />
                      <span>Timeline: {activeVisual.timeline}</span>
                    </div>

                    <p className="text-xs sm:text-sm text-text-secondary leading-relaxed font-medium">
                      {activeVisual.explanation}
                    </p>
                  </div>
                </div>

                {/* Stage Progression Milestones */}
                <div className="p-5 rounded-2xl bg-bg-secondary border border-border-subtle space-y-3.5">
                  <h4 className="text-[10px] font-black uppercase tracking-widest text-text-secondary flex items-center gap-2">
                    <Compass size={14} className="text-brand-primary" /> Clinical Progression Timeline
                  </h4>
                  <div className="grid grid-cols-1 gap-2.5">
                    {activeVisual.milestones?.map((m, idx) => (
                      <div key={idx} className="flex items-start gap-3 text-xs">
                        <span className="px-2.5 py-0.5 rounded bg-brand-soft border border-brand-primary/25 text-brand-primary font-black text-[10px] uppercase tracking-wide shrink-0">
                          {m.week}
                        </span>
                        <p className="text-text-primary font-semibold leading-relaxed">{m.goal}</p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Symptoms & Diagnoses */}
                <div className="space-y-2">
                  <h4 className="text-[10px] font-black uppercase tracking-widest text-text-secondary flex items-center gap-2">
                    <Activity size={14} className="text-brand-primary" /> Symptoms & Diagnoses
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {selectedCondition.commonSymptoms.map((sym, idx) => (
                      <span key={idx} className="px-3.5 py-1.5 rounded-xl bg-bg-secondary border border-border-subtle text-xs font-bold text-text-primary">
                        {sym}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Recommended Exercises */}
                {selectedCondition.exercises && selectedCondition.exercises.length > 0 && (
                  <div className="space-y-2">
                    <h4 className="text-[10px] font-black uppercase tracking-widest text-text-secondary flex items-center gap-2">
                      <Dumbbell size={14} className="text-brand-primary" /> Recommended Home Exercises
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {selectedCondition.exercises.map((ex, idx) => (
                        <span key={idx} className="px-3.5 py-1.5 rounded-xl bg-brand-soft border border-brand-primary/20 text-xs font-bold text-brand-primary">
                          {ex}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {/* Matched Specialist */}
                {assignedExperts.length > 0 && (
                  <div className="pt-5 mt-2 border-t border-border-subtle flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div className="flex items-center gap-3">
                      <img
                        src={assignedExperts[0].image}
                        alt={assignedExperts[0].name}
                        className="w-12 h-12 rounded-xl object-cover border border-brand-primary/30 shadow-sm shrink-0"
                      />
                      <div>
                        <div className="flex items-center gap-1.5">
                          <p className="text-xs sm:text-sm font-black text-text-primary">{assignedExperts[0].name}</p>
                          <div className="flex items-center text-[#F59E0B] text-[10px] font-bold">
                            <Star size={10} className="fill-[#F59E0B] mr-0.5" />
                            <span>{assignedExperts[0].rating}</span>
                          </div>
                        </div>
                        <p className="text-[10px] text-brand-primary font-bold">{assignedExperts[0].role} • {assignedExperts[0].qualification}</p>
                      </div>
                    </div>

                    <button
                      onClick={() => onOpenBooking(assignedExperts[0].name)}
                      className="px-4 py-2.5 rounded-xl bg-bg-secondary border border-brand-primary/30 hover:bg-brand-primary hover:text-text-inverse text-xs font-bold text-brand-primary transition-all flex items-center gap-1.5 group/btn cursor-pointer"
                    >
                      <span>Book with {assignedExperts[0].name.split(' ')[0]}</span>
                      <ChevronRight size={14} className="group-hover/btn:translate-x-1 transition-transform" />
                    </button>
                  </div>
                )}

              </motion.div>
            </AnimatePresence>
          </div>

        </div>
      </div>
    </section>
  );
};
