import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Activity, Star, Clock, Brain, Dumbbell, Award,
  Sparkles, ShieldCheck, HeartPulse, Accessibility, Compass, Zap, Cpu
} from 'lucide-react';
import { useSiteData } from '../../context/SiteDataContext';

// Import treatment images
import strokeRehabImg from '../../assets/treatments/stroke_rehab.png';
import parkinsonsTherapyImg from '../../assets/treatments/parkinsons_therapy.png';
import balanceGaitImg from '../../assets/treatments/balance_gait.png';
import postSurgeryRehabImg from '../../assets/treatments/post_surgery_rehab.png';
import sportsInjuryRehabImg from '../../assets/treatments/sports_injury_rehab.png';
import jointPainManagementImg from '../../assets/treatments/joint_pain_management.png';
import cervicalPainTherapyImg from '../../assets/treatments/cervical_pain_therapy.png';
import lowerBackPainImg from '../../assets/treatments/lower_back_pain.png';
import postureCorrectionImg from '../../assets/treatments/posture_correction.png';
import shockwaveTherapyImg from '../../assets/treatments/shockwave_therapy.png';
import electrotherapyImg from '../../assets/treatments/electrotherapy.png';
import roboticRehabImg from '../../assets/treatments/robotic_rehab.png';
import fallbackImg from '../../assets/physio-treatment.png';

interface TreatmentCard {
  id: string;
  title: string;
  category: 'Neurological Care' | 'Orthopedic Rehab' | 'Spine Care' | 'Advanced Equipment';
  description: string;
  duration: string;
  recoveryLevel: number;
  image: string;
  icon: React.ReactNode;
}

interface ServicesGridProps {
  onOpenBooking: (serviceName?: string) => void;
  previewOnly?: boolean;
}

export const ServicesGrid: React.FC<ServicesGridProps> = ({ onOpenBooking, previewOnly = false }) => {
  const { services, getManagedImage, getAltText } = useSiteData();
  const [selectedFilter, setSelectedFilter] = useState<string>('All');
  const [hoveredCardId, setHoveredCardId] = useState<string | null>(null);
  const [showAll, setShowAll] = useState(false);

  const categoryLabels: Record<string, string> = {
    neurology: 'Neurological Care',
    orthopedic: 'Orthopedic Rehab',
    physiotherapy: 'Physiotherapy Care',
    wellness: 'Wellness & Holistic',
    education: 'Education & Support',
  };

  const getIconByName = (iconName?: string): React.ReactNode => {
    switch (iconName) {
      case 'Brain':
        return <Brain className="text-brand-primary" size={20} />;
      case 'Bone':
      case 'Dumbbell':
        return <Dumbbell className="text-brand-primary" size={20} />;
      case 'Sparkles':
        return <Sparkles className="text-brand-primary" size={20} />;
      case 'Zap':
        return <Zap className="text-brand-primary" size={20} />;
      case 'Accessibility':
        return <Accessibility className="text-brand-primary" size={20} />;
      case 'Award':
        return <Award className="text-brand-primary" size={20} />;
      case 'HeartPulse':
        return <HeartPulse className="text-brand-primary" size={20} />;
      case 'Shield':
      case 'ShieldCheck':
        return <ShieldCheck className="text-brand-primary" size={20} />;
      default:
        return <Activity className="text-brand-primary" size={20} />;
    }
  };

  const getMediaSlotForTitle = (title: string): string => {
    const lower = title.toLowerCase();
    if (lower.includes('stroke')) return 'service.strokeRehab';
    if (lower.includes('parkinson')) return 'service.parkinsons';
    if (lower.includes('balance') || lower.includes('gait')) return 'service.balanceGait';
    if (lower.includes('surgery') || lower.includes('surgical')) return 'service.postSurgery';
    if (lower.includes('sports') || lower.includes('acl')) return 'service.sportsInjury';
    if (lower.includes('joint') || lower.includes('shoulder')) return 'service.jointPain';
    if (lower.includes('cervical') || lower.includes('neck')) return 'service.cervicalPain';
    if (lower.includes('back') || lower.includes('sciatica')) return 'service.lowerBackPain';
    if (lower.includes('posture')) return 'service.postureCorrection';
    if (lower.includes('shockwave')) return 'service.shockwave';
    if (lower.includes('electro')) return 'service.electrotherapy';
    if (lower.includes('robotic')) return 'service.robotic';
    return '';
  };

  const defaultTreatments: TreatmentCard[] = [
    {
      id: 'neuro-1',
      title: 'Stroke Rehabilitation',
      category: 'Neurological Care',
      description: 'Personalized recovery programs to improve mobility, balance, strength, and independence after stroke.',
      duration: '8–12 Weeks',
      recoveryLevel: 5,
      image: getManagedImage('service.strokeRehab', strokeRehabImg),
      icon: <Brain className="text-brand-primary" size={20} />
    },
    {
      id: 'neuro-2',
      title: "Parkinson's Therapy",
      category: 'Neurological Care',
      description: 'Improve gait, coordination, flexibility, and quality of life with evidence-based exercises.',
      duration: '6–10 Weeks',
      recoveryLevel: 4,
      image: getManagedImage('service.parkinsons', parkinsonsTherapyImg),
      icon: <HeartPulse className="text-brand-primary" size={20} />
    },
    {
      id: 'neuro-3',
      title: 'Balance & Gait Training',
      category: 'Neurological Care',
      description: 'Advanced therapy focused on improving walking patterns and preventing falls.',
      duration: '4–8 Weeks',
      recoveryLevel: 5,
      image: getManagedImage('service.balanceGait', balanceGaitImg),
      icon: <Accessibility className="text-brand-primary" size={20} />
    },
    {
      id: 'ortho-1',
      title: 'Post Surgery Rehabilitation',
      category: 'Orthopedic Rehab',
      description: 'Accelerated recovery after knee replacement, ACL reconstruction, fractures, and orthopedic surgeries.',
      duration: '6–16 Weeks',
      recoveryLevel: 5,
      image: getManagedImage('service.postSurgery', postSurgeryRehabImg),
      icon: <Dumbbell className="text-brand-primary" size={20} />
    },
    {
      id: 'ortho-2',
      title: 'Sports Injury Rehabilitation',
      category: 'Orthopedic Rehab',
      description: 'Restore performance after ligament injuries, muscle tears, sprains, and overuse injuries.',
      duration: '4–12 Weeks',
      recoveryLevel: 5,
      image: getManagedImage('service.sportsInjury', sportsInjuryRehabImg),
      icon: <Activity className="text-brand-primary" size={20} />
    },
    {
      id: 'ortho-3',
      title: 'Joint Pain Management',
      category: 'Orthopedic Rehab',
      description: 'Reduce pain and restore movement for shoulder, hip, elbow, and knee disorders.',
      duration: '4–8 Weeks',
      recoveryLevel: 4,
      image: getManagedImage('service.jointPain', jointPainManagementImg),
      icon: <Compass className="text-brand-primary" size={20} />
    },
    {
      id: 'spine-1',
      title: 'Cervical Pain Therapy',
      category: 'Spine Care',
      description: 'Effective treatment for neck stiffness, cervical spondylosis, and posture correction.',
      duration: '4–8 Weeks',
      recoveryLevel: 4,
      image: getManagedImage('service.cervicalPain', cervicalPainTherapyImg),
      icon: <Award className="text-brand-primary" size={20} />
    },
    {
      id: 'spine-2',
      title: 'Lower Back Pain Therapy',
      category: 'Spine Care',
      description: 'Evidence-based rehabilitation for chronic and acute lower back pain.',
      duration: '6 Weeks',
      recoveryLevel: 5,
      image: getManagedImage('service.lowerBackPain', lowerBackPainImg),
      icon: <ShieldCheck className="text-brand-primary" size={20} />
    },
    {
      id: 'spine-3',
      title: 'Posture Correction Program',
      category: 'Spine Care',
      description: 'Improve spinal alignment, ergonomics, and muscular balance for long-term health.',
      duration: '4 Weeks',
      recoveryLevel: 4,
      image: getManagedImage('service.postureCorrection', postureCorrectionImg),
      icon: <Sparkles className="text-brand-primary" size={20} />
    },
    {
      id: 'equip-1',
      title: 'Shockwave Therapy',
      category: 'Advanced Equipment',
      description: 'Non-invasive treatment for chronic tendon pain and musculoskeletal disorders.',
      duration: '6 Sessions',
      recoveryLevel: 5,
      image: getManagedImage('service.shockwave', shockwaveTherapyImg),
      icon: <Zap className="text-brand-primary" size={20} />
    },
    {
      id: 'equip-2',
      title: 'Electrotherapy',
      category: 'Advanced Equipment',
      description: 'Pain management and muscle stimulation using advanced electrotherapy devices.',
      duration: '10 Sessions',
      recoveryLevel: 4,
      image: getManagedImage('service.electrotherapy', electrotherapyImg),
      icon: <Cpu className="text-brand-primary" size={20} />
    },
    {
      id: 'equip-3',
      title: 'Robotic Rehabilitation',
      category: 'Advanced Equipment',
      description: 'Technology-assisted rehabilitation for neurological and orthopedic patients.',
      duration: 'Custom Plan',
      recoveryLevel: 5,
      image: getManagedImage('service.robotic', roboticRehabImg),
      icon: <Accessibility className="text-brand-primary" size={20} />
    }
  ];

  const treatments =
    services && services.length > 0
      ? services.map((s) => {
          const slotKey = getMediaSlotForTitle(s.title);
          const resolvedImage = slotKey
            ? getManagedImage(slotKey, s.image || fallbackImg)
            : getManagedImage(`service.${s.id}`, s.image || fallbackImg);
          const alt = slotKey ? getAltText(slotKey, s.title) : getAltText(`service.${s.id}`, s.title);
          return {
            id: s.id,
            title: s.title,
            category: categoryLabels[s.category] || 'Physiotherapy Care',
            description: s.shortDesc || s.description,
            duration: s.duration || '45–60 Mins',
            recoveryLevel: s.recoveryLevel ?? 5,
            image: resolvedImage,
            alt,
            icon: getIconByName(s.iconName),
          };
        })
      : defaultTreatments.map((t) => ({ ...t, alt: t.title }));

  const categories = ['All', ...Array.from(new Set(treatments.map((t) => t.category)))];
  const activeFilter = categories.includes(selectedFilter) ? selectedFilter : 'All';

  const filteredTreatments = activeFilter === 'All'
    ? treatments
    : treatments.filter((t) => t.category === activeFilter);

  const displayedTreatments = previewOnly
    ? filteredTreatments.slice(0, 3)
    : showAll
    ? filteredTreatments
    : filteredTreatments.slice(0, 6);

  return (
    <section id="services" className="py-24 relative z-10 overflow-hidden bg-bg-secondary">

      <div className="container mx-auto px-4">

        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="inline-block text-xs font-extrabold uppercase tracking-widest text-brand-primary px-4 py-1.5 rounded-full bg-brand-soft border border-brand-primary/20">
            Home-Delivered Physiotherapy
          </span>
          <h2 className="text-3xl sm:text-5xl font-black text-text-primary tracking-tight">
            Specialised Care <span className="text-brand-primary">Delivered At Home</span>
          </h2>
          <p className="text-text-secondary text-sm sm:text-base leading-relaxed font-medium">
            Our certified specialists bring portable hospital-grade modalities directly to your living room — zero clinic commute required.
          </p>
        </div>

        {/* Filter Badges (hidden in concise Home preview) */}
        {!previewOnly && (
          <div className="flex flex-wrap items-center justify-center gap-3 mb-16">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedFilter(cat)}
                className={`px-5 py-2.5 rounded-xl text-xs font-bold transition-all duration-300 cursor-pointer ${
                  activeFilter === cat
                    ? 'bg-brand-primary text-brand-primary-text shadow-md scale-105'
                    : 'bg-bg-surface border border-border-subtle text-text-secondary hover:border-brand-primary hover:text-brand-primary'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        )}

        {/* Treatment Cards Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto"
        >
          <AnimatePresence mode="popLayout">
            {displayedTreatments.map((t) => (
              <motion.div
                key={t.id}
                layout
                initial={{ opacity: 0, scale: 0.95, y: 24 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 24 }}
                transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                onMouseEnter={() => setHoveredCardId(t.id)}
                onMouseLeave={() => setHoveredCardId(null)}
                className="group relative rounded-[24px] overflow-hidden bg-bg-surface border border-border-subtle hover:border-brand-primary shadow-sm hover:shadow-xl flex flex-col justify-between h-[480px] transition-all duration-300"
                style={{
                  transform: hoveredCardId === t.id ? 'translateY(-6px)' : 'none'
                }}
              >

                {/* Top Image Panel */}
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-bg-secondary">
                  <img
                    src={t.image}
                    alt={t.alt || t.title}
                    loading="lazy"
                    onError={(e) => {
                      (e.target as HTMLImageElement).src = fallbackImg;
                    }}
                    className="w-full h-full object-cover transform scale-100 group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 via-transparent to-transparent" />

                  {/* Branding Overlay */}
                  <div className="absolute bottom-3 right-3 z-10 px-2.5 py-0.5 rounded bg-bg-surface/95 border-l-2 border-brand-primary text-[8px] font-black uppercase text-text-primary shadow-sm tracking-widest">
                    ZK REHAB SPHERE
                  </div>

                  {/* Floating category badge & medical icon */}
                  <div className="absolute top-4 left-4 flex items-center gap-2">
                    <span className="px-3 py-1 rounded-full bg-bg-surface/95 border border-border-subtle text-[10px] font-extrabold uppercase text-brand-primary shadow-xs">
                      {t.category}
                    </span>
                  </div>

                  <div className="absolute top-4 right-4 w-10 h-10 rounded-xl bg-brand-soft border border-brand-primary/25 flex items-center justify-center shadow-sm">
                    {t.icon}
                  </div>
                </div>

                {/* Body Content */}
                <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                  <div className="space-y-2">
                    <h3 className="text-base sm:text-lg font-black text-text-primary group-hover:text-brand-primary transition-colors">
                      {t.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-text-secondary leading-relaxed font-medium line-clamp-2">
                      {t.description}
                    </p>
                  </div>

                  {/* Metadata Row */}
                  <div className="flex items-center justify-between text-xs border-t border-border-subtle pt-3">
                    <span className="flex items-center gap-1.5 text-text-secondary font-bold">
                      <Clock size={13} className="text-brand-primary" />
                      {t.duration}
                    </span>
                    <span className="flex items-center gap-1">
                      <span className="text-[10px] text-text-secondary font-bold mr-1">Recovery:</span>
                      <div className="flex text-[#F59E0B] gap-0.5">
                        {[...Array(t.recoveryLevel)].map((_, i) => (
                          <Star key={i} size={11} className="fill-[#F59E0B]" />
                        ))}
                        {[...Array(5 - t.recoveryLevel)].map((_, i) => (
                          <Star key={i} size={11} className="text-border-subtle" />
                        ))}
                      </div>
                    </span>
                  </div>

                  {/* CTA Buttons */}
                  <div className="flex gap-2.5 pt-2">
                    <button
                      onClick={() => onOpenBooking(t.title)}
                      className="flex-1 py-2.5 rounded-xl text-[10px] sm:text-xs font-black uppercase tracking-wider text-accent-cta-text bg-accent-cta hover:bg-accent-cta-hover hover:scale-[1.02] active:scale-95 transition-all shadow-sm cursor-pointer"
                    >
                      Book Home Visit
                    </button>
                    <button
                      onClick={() => onOpenBooking(t.title)}
                      className="flex-1 py-2.5 rounded-xl text-[10px] sm:text-xs font-black uppercase tracking-wider text-brand-primary bg-bg-secondary border border-brand-primary/30 hover:bg-brand-soft hover:border-brand-primary transition-all cursor-pointer"
                    >
                      Learn More
                    </button>
                  </div>

                </div>

              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {previewOnly ? (
          <div className="flex justify-center mt-12">
            <a
              href="#services"
              onClick={(e) => {
                e.preventDefault();
                window.location.hash = '#services';
              }}
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-2xl bg-brand-primary hover:bg-brand-primary-hover text-brand-primary-text text-xs font-black uppercase tracking-wider transition-all cursor-pointer shadow-md hover:scale-105 active:scale-95"
            >
              Explore All Services &amp; Equipment →
            </a>
          </div>
        ) : (
          filteredTreatments.length > 6 && (
            <div className="flex justify-center mt-12">
              <button
                onClick={() => setShowAll(!showAll)}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl bg-bg-surface border border-border-subtle hover:border-brand-primary text-xs font-black uppercase tracking-wider text-brand-primary hover:bg-brand-soft transition-all cursor-pointer shadow-sm hover:scale-105 active:scale-95"
              >
                {showAll ? 'Show Less Treatments' : 'Show All Treatments'}
              </button>
            </div>
          )
        )}

      </div>
    </section>
  );
};
