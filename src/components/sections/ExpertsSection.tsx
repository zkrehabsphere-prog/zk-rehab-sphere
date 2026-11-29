import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Star, Award, Calendar, ArrowRight, Globe } from 'lucide-react';
import { useSiteData } from '../../context/SiteDataContext';
import { Expert } from '../../types';
import { ExpertBioModal } from '../modals/ExpertBioModal';
import { useCursor } from '../../context/CursorContext';

interface ExpertsSectionProps {
  onOpenBooking: (doctorName?: string) => void;
}

export const ExpertsSection: React.FC<ExpertsSectionProps> = ({ onOpenBooking }) => {
  const { experts, getManagedImage, getAltText } = useSiteData();
  const { setCursorMode, setCursorText } = useCursor();
  const [selectedExpert, setSelectedExpert] = useState<Expert | null>(null);

  return (
    <section id="experts" className="py-24 relative z-10 overflow-hidden bg-bg-primary">
      <div className="container mx-auto px-4 relative z-10">

        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="inline-block text-xs font-extrabold uppercase tracking-widest text-brand-primary px-4 py-1.5 rounded-full bg-brand-soft border border-brand-primary/20">
            Certified Clinical Specialists & Leadership
          </span>
          <h2 className="text-3xl sm:text-5xl font-black text-text-primary tracking-tight">
            Meet Our <span className="text-brand-primary">Physiotherapy Doctors</span>
          </h2>
          <p className="text-base sm:text-lg text-text-secondary font-medium">
            Certified neurological, orthopedic, and sports rehabilitation specialists providing ethical, evidence-based home visits across Chandigarh, Mohali, & Kharar.
          </p>
        </div>

        {/* Doctors Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto">
          {experts.map((doctor) => (
            <motion.div
              key={doctor.id}
              whileHover={{ y: -8, scale: 1.01 }}
              onMouseEnter={() => {
                setCursorMode('view');
                setCursorText('Profile');
              }}
              onMouseLeave={() => {
                setCursorMode('default');
                setCursorText('');
              }}
              onClick={() => setSelectedExpert(doctor)}
              className="rounded-3xl bg-bg-surface border border-border-subtle p-6 flex flex-col justify-between hover:border-brand-primary hover:shadow-xl transition-all duration-300 cursor-pointer group shadow-sm"
            >
              <div>
                {/* Doctor Photo Frame */}
                <div className="relative w-full h-72 rounded-2xl overflow-hidden mb-6 border border-border-subtle bg-bg-secondary">
                  <img
                    src={getManagedImage(`doctor.${doctor.id}`, doctor.image)}
                    alt={getAltText(`doctor.${doctor.id}`, doctor.name)}
                    loading="lazy"
                    className="w-full h-full object-cover object-top transform group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/50 via-transparent to-transparent" />

                  {/* Rating Badge */}
                  <div className="absolute top-3 right-3 flex items-center gap-1 py-1 px-3 rounded-full bg-bg-surface/95 border border-border-subtle text-text-primary font-extrabold text-xs shadow-sm">
                    <Star size={12} className="fill-[#F59E0B] text-[#F59E0B]" />
                    <span>{doctor.rating}</span>
                  </div>

                  {/* Experience Badge */}
                  <div className="absolute bottom-3 left-3 flex items-center gap-1.5 px-3 py-1 rounded-full bg-bg-surface/95 border border-border-subtle text-brand-primary text-[10px] font-extrabold uppercase tracking-wider shadow-sm">
                    <Award size={12} />
                    <span>{doctor.experienceYears}+ Yrs Experience</span>
                  </div>
                </div>

                {/* Info */}
                <h3 className="text-xl font-extrabold text-text-primary group-hover:text-brand-primary transition-colors">
                  {doctor.name}
                </h3>
                <p className="text-xs font-bold text-brand-primary mb-1">{doctor.role}</p>
                <p className="text-xs text-text-secondary font-medium mb-3">{doctor.qualification}</p>

                {/* Spoken Languages & Availability */}
                <div className="space-y-1.5 pt-2 border-t border-border-subtle mb-4 text-[11px] text-text-secondary font-semibold">
                  <div className="flex items-center gap-1.5">
                    <Globe size={12} className="text-brand-primary" />
                    <span>English, Hindi, Punjabi</span>
                  </div>
                  <div className="flex items-center gap-1.5 text-brand-primary font-bold">
                    <Calendar size={12} />
                    <span>{doctor.availability || 'Mon - Sat (Home Visits)'}</span>
                  </div>
                </div>

                {/* Specializations Tags */}
                <div className="flex flex-wrap gap-1.5 mb-6">
                  {doctor.specializations.slice(0, 3).map((spec, idx) => (
                    <span key={idx} className="px-2.5 py-1 rounded-lg bg-bg-secondary border border-border-subtle text-[10px] font-bold text-text-primary">
                      {spec}
                    </span>
                  ))}
                </div>
              </div>

              {/* Action Button */}
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  setSelectedExpert(doctor);
                }}
                className="w-full py-3 rounded-xl bg-brand-soft border border-brand-primary/25 group-hover:bg-brand-primary group-hover:text-text-inverse text-xs font-black text-brand-primary flex items-center justify-center gap-2 transition-all cursor-pointer"
              >
                <span>View Full Clinical Bio</span>
                <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
              </button>
            </motion.div>
          ))}
        </div>

      </div>

      {/* Expert Profile Modal */}
      <ExpertBioModal
        expert={selectedExpert}
        onClose={() => setSelectedExpert(null)}
        onOpenBooking={onOpenBooking}
      />
    </section>
  );
};
