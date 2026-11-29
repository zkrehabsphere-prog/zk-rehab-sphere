import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Gift, ArrowRight } from 'lucide-react';
import { useSiteData } from '../../context/SiteDataContext';

export const OfferBanner: React.FC = () => {
  const { settings, offers } = useSiteData();
  const activeOffer = offers.find((o) => o.isActive);

  if (!activeOffer) return null;

  const phoneNum = (settings.phone || '+917340820883').replace(/[^0-9]/g, '');

  return (
    <AnimatePresence>
      <motion.div
        initial={{ height: 0, opacity: 0 }}
        animate={{ height: 'auto', opacity: 1 }}
        exit={{ height: 0, opacity: 0 }}
        className="w-full fixed top-0 left-0 right-0 z-[10001] bg-brand-primary text-brand-primary-text text-xs font-bold shadow-sm overflow-hidden border-b border-brand-primary-hover"
      >
        <div className="max-w-7xl mx-auto px-3 sm:px-4 py-2.5 flex items-center justify-center gap-2 text-center min-w-0">
          <span className="flex items-center gap-1 bg-accent-cta text-accent-cta-text px-2 py-0.5 rounded-full text-[10px] uppercase font-black tracking-wider shrink-0">
            <Gift size={10} className="stroke-[2.5]" />
            Offer
          </span>
          <span className="font-extrabold text-brand-primary-text truncate min-w-0">
            {activeOffer.title}
          </span>
          <span className="text-[10px] opacity-90 font-semibold hidden lg:inline-block truncate max-w-md">
            — {activeOffer.description}
          </span>
          <a
            href={`tel:+${phoneNum}`}
            className="inline-flex items-center gap-0.5 text-[10px] font-black text-brand-primary-text underline underline-offset-2 shrink-0 pl-1 whitespace-nowrap"
          >
            <span>Claim Now</span>
            <ArrowRight size={10} className="stroke-[2.5]" />
          </a>
        </div>
      </motion.div>
    </AnimatePresence>
  );
};
