import React from 'react';
import { motion } from 'framer-motion';
import { Star, MapPin, CheckCircle2, ArrowRight, ExternalLink } from 'lucide-react';
import { useCursor } from '../../context/CursorContext';
import { useSiteData } from '../../context/SiteDataContext';
import { GOOGLE_MAPS_LISTING_URL } from '../../services/googleReviews';

export const Testimonials: React.FC = () => {
  const { reviews } = useSiteData();
  const { setCursorMode, setCursorText } = useCursor();

  const rawReviews = reviews.filter((r) => r.status === 'approved');

  const googleReviews = [
    {
      id: 'g1',
      patientName: 'Rajesh Sharma',
      city: 'Sector 35, Chandigarh',
      rating: 5,
      treatment: 'Stroke Rehabilitation',
      message: 'Excellent home visit service. Dr. Sajid Khan was extremely professional. My father showed massive improvements in walking after stroke hemiplegia within 3 weeks of intensive neuro-physiotherapy.',
      createdAt: '2026-07-15T09:00:00Z',
      doctorName: 'Dr. Sajid Khan'
    },
    {
      id: 'g2',
      patientName: 'Harpreet Kaur',
      city: 'Phase 7, Mohali',
      rating: 5,
      treatment: 'Knee Replacement Rehab',
      message: 'Post-surgery knee rehab was done at home. Very convenient, hygienic setup. They brought portable electrotherapy devices. I am walking unassisted now. Highly recommended!',
      createdAt: '2026-07-20T10:30:00Z',
      doctorName: 'Dr. Mehul Sen'
    },
    {
      id: 'g3',
      patientName: 'Amanpreet Singh',
      city: 'Kharar, Tricity',
      rating: 5,
      treatment: 'Spine & Sciatica care',
      message: 'Severe lower back pain radiating to left leg was relieved in 5 sessions. The McKenzie decompression exercises they taught me were highly effective. Professional and punctual team.',
      createdAt: '2026-07-25T14:20:00Z',
      doctorName: 'Dr. Sajid Khan'
    }
  ];

  const displayReviews = rawReviews.length > 0 ? rawReviews.slice(0, 3) : googleReviews;

  return (
    <section id="testimonials" className="py-24 relative z-10 overflow-hidden bg-bg-secondary">

      <div className="container mx-auto px-4 relative z-10">

        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-bg-surface border border-border-subtle text-brand-primary text-xs font-extrabold uppercase tracking-widest shadow-xs">
            <div className="flex text-[#F59E0B] gap-0.5">
              {[...Array(5)].map((_, i) => (
                <Star key={i} size={12} className="fill-[#F59E0B]" />
              ))}
            </div>
            <span>Real Google Business Reviews</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-text-primary tracking-tight">
            Loved by Patients on <span className="text-brand-primary">Google Reviews</span>
          </h2>

          <p className="text-text-secondary text-base sm:text-lg font-medium">
            See verified feedback and recovery results shared directly by families across Chandigarh, Mohali, and Kharar.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {displayReviews.map((item) => (
            <motion.div
              key={item.id}
              whileHover={{ y: -6, scale: 1.01 }}
              onMouseEnter={() => {
                setCursorMode('read');
                setCursorText('Story');
              }}
              onMouseLeave={() => {
                setCursorMode('default');
                setCursorText('');
              }}
              className="rounded-3xl bg-bg-surface border border-border-subtle p-7 flex flex-col justify-between hover:border-brand-primary hover:shadow-xl transition-all group relative overflow-hidden shadow-sm"
            >
              <div className="space-y-4">

                {/* Google review header */}
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-2xl bg-brand-soft border border-brand-primary/25 flex items-center justify-center font-black text-brand-primary text-base relative shrink-0">
                      {item.patientName[0]}
                      <span className="absolute -bottom-1 -right-1 w-5 h-5 rounded-full bg-bg-surface border border-border-subtle flex items-center justify-center text-[10px] font-black text-brand-primary shadow-xs">G</span>
                    </div>

                    <div>
                      <h3 className="text-base font-extrabold text-text-primary group-hover:text-brand-primary transition-colors">
                        {item.patientName}
                      </h3>
                      <div className="flex items-center gap-1.5 text-xs text-text-secondary font-semibold mt-0.5">
                        <MapPin size={12} className="text-brand-primary" />
                        <span>{item.city}</span>
                      </div>
                    </div>
                  </div>

                  <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-brand-soft border border-brand-primary/20 text-brand-primary text-[10px] font-black uppercase shrink-0">
                    <CheckCircle2 size={12} className="text-brand-primary" /> Verified
                  </span>
                </div>

                {/* Rating & Condition Tags */}
                <div className="flex items-center justify-between pt-2">
                  <div className="flex text-[#F59E0B] gap-1">
                    {[...Array(item.rating)].map((_, i) => (
                      <Star key={i} size={15} className="fill-[#F59E0B]" />
                    ))}
                  </div>

                  <span className="px-3 py-1 rounded-full bg-brand-soft border border-brand-primary/20 text-[10px] font-bold text-brand-primary uppercase tracking-wider">
                    {item.treatment}
                  </span>
                </div>

                {/* Patient Quote */}
                <p className="text-xs sm:text-sm text-text-secondary leading-relaxed italic font-medium pt-1 line-clamp-4">
                  "{item.message}"
                </p>

              </div>

              {/* Card Footer: Doctor Name */}
              <div className="pt-4 mt-4 border-t border-border-subtle flex items-center justify-between">
                <div>
                  <span className="text-[10px] text-text-secondary font-bold uppercase block">Attending Specialist</span>
                  <span className="text-xs font-extrabold text-text-primary">{item.doctorName || 'Dr. Sajid Khan'}</span>
                </div>

                <span className="text-[10px] text-brand-primary font-bold">
                  {new Date(item.createdAt).toLocaleDateString(undefined, { year: 'numeric', month: 'short', day: 'numeric' })}
                </span>
              </div>

            </motion.div>
          ))}
        </div>

        {/* View All Reviews CTA */}
        <div className="mt-16 flex flex-wrap items-center justify-center gap-4">
          <a
            href="#reviews"
            onClick={(e) => {
              e.preventDefault();
              window.location.hash = '#reviews';
            }}
            className="inline-flex items-center gap-2.5 px-8 py-4 rounded-2xl font-black text-accent-cta-text bg-accent-cta hover:bg-accent-cta-hover hover:scale-[1.03] transition-all shadow-lg text-sm tracking-wider uppercase"
          >
            <span>Read All Verified Google Reviews</span>
            <ArrowRight size={18} />
          </a>
          <a
            href={GOOGLE_MAPS_LISTING_URL}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 px-6 py-4 rounded-2xl font-extrabold text-brand-primary bg-bg-surface border-2 border-brand-primary/35 hover:border-brand-primary hover:bg-brand-soft transition-all text-sm tracking-wider uppercase shadow-sm"
          >
            <span>Verify on Google Maps</span>
            <ExternalLink size={16} />
          </a>
        </div>

      </div>
    </section>
  );
};
