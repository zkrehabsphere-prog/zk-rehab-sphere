import React from 'react';
import { motion } from 'framer-motion';
import { UserCheck, HeartPulse, Award, CheckCircle2, Home } from 'lucide-react';
import { useSiteData } from '../../context/SiteDataContext';
import { DEFAULT_TRUST_PILLARS } from '../../services/siteDefaults';

import service1Img from '../../assets/service-1.png';
import parkinsonsTherapyImg from '../../assets/treatments/parkinsons_therapy.png';
import lowerBackPainImg from '../../assets/treatments/lower_back_pain.png';
import postSurgeryRehabImg from '../../assets/treatments/post_surgery_rehab.png';
import fallbackImg from '../../assets/physio-treatment.png';

interface FeatureCard {
  id: string;
  badge: string;
  title: string;
  description: string;
  image: string;
  icon: React.ReactNode;
}

export const TrustSection: React.FC = () => {
  const { settings, getManagedImage } = useSiteData();
  const defaultImages = [service1Img, parkinsonsTherapyImg, lowerBackPainImg, postSurgeryRehabImg];
  const defaultIcons = [
    <UserCheck className="text-brand-primary" size={20} />,
    <Home className="text-brand-primary" size={20} />,
    <HeartPulse className="text-brand-primary" size={20} />,
    <Award className="text-brand-primary" size={20} />,
  ];

  const sourceCards = settings.trustPillars?.length ? settings.trustPillars : DEFAULT_TRUST_PILLARS;
  const cards: FeatureCard[] = sourceCards.map((item, idx) => ({
    id: item.id || `trust-${idx}`,
    badge: item.badge,
    title: item.title,
    description: item.description,
    image:
      idx === 1
        ? getManagedImage('about.clinic', defaultImages[idx % defaultImages.length])
        : defaultImages[idx % defaultImages.length],
    icon: defaultIcons[idx % defaultIcons.length],
  }));

  return (
    <section id="trust" className="py-24 relative overflow-hidden bg-bg-secondary">
      <div className="container mx-auto px-4 relative z-10">

        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-brand-soft border border-brand-primary/20 text-brand-primary text-xs font-extrabold uppercase tracking-widest">
            Dedicated Home-Visit Advantage
          </span>
          <h2 className="text-3xl sm:text-5xl font-black text-text-primary tracking-tight">
            Clinical Recovery. <span className="text-brand-primary">Your Living Room.</span>
          </h2>
          <p className="text-text-secondary text-sm sm:text-base leading-relaxed font-medium">
            Trusted home-visit physiotherapy built around sanitized portable modalities, 1-on-1 attention, and your home's comfort.
          </p>
        </div>

        {/* 4 Equal-width Feature Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto mb-12">
          {cards.map((card, idx) => (
            <motion.div
              key={card.id}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="flex flex-col rounded-[24px] overflow-hidden bg-bg-surface border border-border-subtle hover:border-brand-primary shadow-sm hover:shadow-lg transition-all duration-300"
            >
              {/* Image Area */}
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-bg-secondary border-b border-border-subtle">
                <img
                  src={card.image}
                  alt={card.title}
                  loading="lazy"
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = fallbackImg;
                  }}
                  className="w-full h-full object-cover transform hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/50 via-transparent to-transparent" />
                <div className="absolute bottom-3 right-3 z-10 px-2 py-0.5 rounded bg-bg-surface/95 border-l-2 border-brand-primary text-[8px] font-black uppercase text-text-primary shadow-sm tracking-widest">
                  ZK REHAB SPHERE
                </div>

                {/* Floating Badge & Icon */}
                <div className="absolute top-4 left-4 flex items-center gap-2">
                  <span className="px-2.5 py-1 rounded-full bg-bg-surface/95 border border-border-subtle text-[9px] font-black uppercase text-brand-primary">
                    {card.badge}
                  </span>
                </div>
                <div className="absolute top-4 right-4 w-9 h-9 rounded-xl bg-brand-soft border border-brand-primary/25 flex items-center justify-center shadow-sm">
                  {card.icon}
                </div>
              </div>

              {/* Text Info */}
              <div className="p-6 flex-1 flex flex-col justify-between space-y-3">
                <div className="space-y-2">
                  <h3 className="text-base sm:text-lg font-black text-text-primary">
                    {card.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-text-secondary leading-relaxed font-medium">
                    {card.description}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Ethical Statement and Trust Strip */}
        <div className="max-w-4xl mx-auto mt-16 text-center space-y-8 border-t border-border-subtle pt-10">
          <p className="text-xs sm:text-sm text-text-secondary italic font-semibold max-w-2xl mx-auto">
            "Patient-first care built around comfort, dignity, clear communication, and informed treatment decisions."
          </p>

          {/* Static Trust Row Strip */}
          <div className="flex flex-wrap items-center justify-center gap-6 sm:gap-10 text-xs sm:text-sm text-text-primary font-extrabold bg-bg-surface border border-border-subtle rounded-2xl py-4 px-6 shadow-sm">
            <div className="flex items-center gap-2">
              <CheckCircle2 size={16} className="text-brand-primary" />
              <span>Professional Assessment</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 size={16} className="text-brand-primary" />
              <span>Home-Based Care</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 size={16} className="text-brand-primary" />
              <span>Personalized Treatment</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 size={16} className="text-brand-primary" />
              <span>Patient-Centered Approach</span>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};
