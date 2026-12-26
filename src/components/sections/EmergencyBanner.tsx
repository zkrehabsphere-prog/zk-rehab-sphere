import React from 'react';
import { Phone, Clock, MessageSquare } from 'lucide-react';
import { useSiteData } from '../../context/SiteDataContext';

export const EmergencyBanner: React.FC = () => {
  const { settings } = useSiteData();
  const phone = settings.phone || '+917340820883';
  const whatsapp = settings.whatsapp || '917340820883';

  return (
    <section className="relative z-20 py-6 bg-[#115E59] dark:bg-bg-secondary shadow-md overflow-hidden border-y border-white/15 dark:border-border-subtle">
      <div className="container mx-auto px-4 relative z-10">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">

          <div className="flex items-center gap-3.5 text-center md:text-left">
            <div className="w-11 h-11 rounded-2xl bg-white/15 border border-white/20 flex items-center justify-center shrink-0">
              <Clock size={22} className="text-text-inverse" />
            </div>
            <div>
              <span className="inline-block text-[10px] font-black uppercase tracking-widest text-amber-300 mb-0.5">
                Same-Day Doorstep Arrival • Zero Clinic Visit Required
              </span>
              <h3 className="text-lg sm:text-xl font-black text-text-inverse tracking-tight">
                {settings.emergencyHeadline || 'Need Urgent Home Physiotherapy?'}
              </h3>
              <p className="text-xs sm:text-sm text-white/90 font-medium">
                {settings.emergencySubtitle || 'Immediate response & certified therapist deployment to your home within 60 minutes across Chandigarh Tricity.'}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <a
              href={`tel:${phone.replace(/[^0-9]/g, '')}`}
              className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-accent-cta hover:bg-accent-cta-hover text-accent-cta-text transition-all font-black text-xs sm:text-sm shadow-md"
            >
              <Phone size={14} className="stroke-[2.5]" />
              <span>Call Now</span>
            </a>
            <a
              href={`https://wa.me/${whatsapp.replace(/[^0-9]/g, '')}?text=URGENT%20PHYSIO%20NEEDED:%20I%20need%20urgent%20home%20visit%20physiotherapy%20services.`}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white text-[#115E59] hover:bg-[#F0FDFA] transition-all font-extrabold text-xs sm:text-sm shadow-md"
            >
              <MessageSquare size={14} className="text-[#16A34A]" />
              <span>WhatsApp</span>
            </a>
          </div>

        </div>
      </div>
    </section>
  );
};
