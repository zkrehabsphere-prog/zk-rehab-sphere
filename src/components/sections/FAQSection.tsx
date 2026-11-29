import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, ChevronUp, HelpCircle } from 'lucide-react';
import { useSiteData } from '../../context/SiteDataContext';
import { DEFAULT_FAQS } from '../../services/siteDefaults';

export const FAQSection: React.FC = () => {
  const { settings } = useSiteData();
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  const faqs = settings.faqs?.length ? settings.faqs : DEFAULT_FAQS;

  return (
    <section id="faq" className="py-24 relative z-10 bg-bg-secondary">
      <div className="container mx-auto px-4 max-w-4xl">

        {/* Header */}
        <div className="text-center mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-brand-soft border border-brand-primary/20 text-brand-primary text-xs font-bold uppercase tracking-widest">
            <HelpCircle size={16} />
            <span>Got Questions? We Have Answers</span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-black text-text-primary tracking-tight">
            Frequently Asked <span className="text-brand-primary">Questions</span>
          </h2>
          <p className="text-text-secondary text-sm sm:text-base font-medium">
            Everything you need to know about booking, therapists, pricing, and treatment safety in Chandigarh Tricity.
          </p>
        </div>

        {/* Accordions */}
        <div className="space-y-4">
          {faqs.map((faq, idx) => {
            const isOpen = openIdx === idx;

            return (
              <div
                key={idx}
                className="rounded-2xl border border-border-subtle overflow-hidden bg-bg-surface hover:border-brand-primary transition-colors shadow-xs"
              >
                <button
                  onClick={() => setOpenIdx(isOpen ? null : idx)}
                  className="w-full flex items-center justify-between p-5 text-left font-black text-sm sm:text-base text-text-primary hover:text-brand-primary transition-colors cursor-pointer"
                >
                  <span className="pr-4">{idx + 1}. {faq.q}</span>
                  {isOpen ? (
                    <ChevronUp size={18} className="text-brand-primary shrink-0" />
                  ) : (
                    <ChevronDown size={18} className="text-text-secondary shrink-0" />
                  )}
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25, ease: 'easeInOut' }}
                    >
                      <div className="p-5 pt-4 border-t border-border-subtle text-xs sm:text-sm text-text-secondary leading-relaxed font-medium">
                        {faq.a}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
