import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Calendar, ArrowRight, PhoneCall, Star, Clock, ShieldCheck, Home, BriefcaseMedical, Car, ChevronRight } from 'lucide-react';
import { useCursor } from '../../context/CursorContext';
import { useSiteData } from '../../context/SiteDataContext';
import heroDefaultImg from '../../assets/hero.png';

interface HeroSectionProps {
  onOpenBooking: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onOpenBooking }) => {
  const { settings, getManagedImage } = useSiteData();
  const { setCursorMode, setCursorText } = useCursor();

  const [nextSlot, setNextSlot] = useState<string>('11:30 AM');
  const [availabilityLabel, setAvailabilityLabel] = useState<string>('Home Visit Slot Available Today');

  useEffect(() => {
    const calculateSlot = () => {
      const now = new Date();
      const currentHour = now.getHours();
      const currentMinutes = now.getMinutes();

      const slots = [
        { hour: 9, min: 0, label: '9:00 AM' },
        { hour: 11, min: 30, label: '11:30 AM' },
        { hour: 14, min: 0, label: '2:00 PM' },
        { hour: 16, min: 30, label: '4:30 PM' },
        { hour: 19, min: 0, label: '7:00 PM' },
      ];

      const nowTotalMins = currentHour * 60 + currentMinutes;
      const foundSlot = slots.find((s) => s.hour * 60 + s.min > nowTotalMins + 30);

      if (foundSlot) {
        setNextSlot(foundSlot.label);
        setAvailabilityLabel('Home Visit Slot Available Today');
      } else {
        setNextSlot('Tomorrow: 9:00 AM');
        setAvailabilityLabel('Home Visit Slots Open Tomorrow');
      }
    };

    calculateSlot();
    const timer = setInterval(calculateSlot, 5 * 60 * 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section
      id="home"
      className="relative pt-28 pb-16 lg:pt-36 lg:pb-24 flex items-center overflow-hidden bg-gradient-to-b from-bg-secondary via-bg-secondary/70 to-bg-primary"
    >
      {/* Subtle Clinical Background & Calming Gradient Wash */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        <video
          autoPlay
          loop
          muted
          playsInline
          className="w-full h-full object-cover scale-105 opacity-[0.06] dark:opacity-[0.14]"
          poster={getManagedImage('hero.home', heroDefaultImg)}
        >
          <source
            src="https://player.vimeo.com/external/371433846.sd.mp4?s=236da2f3c025f73d7885d511319b4d74f9cf1243&profile_id=139&oauth2_token_id=57447761"
            type="video/mp4"
          />
        </video>
        <div className="absolute inset-0 bg-gradient-to-b from-bg-secondary/92 via-bg-secondary/85 to-bg-primary" />
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[540px] h-[420px] bg-brand-soft/60 rounded-full blur-[140px]" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto text-center space-y-7">

          {/* Centered Live Availability Bar */}
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="max-w-2xl mx-auto"
          >
            <div className="flex flex-wrap items-center justify-between gap-3 px-4 sm:px-6 py-3 rounded-2xl bg-bg-surface border border-border-subtle shadow-sm">
              <div className="flex flex-wrap items-center gap-2.5 sm:gap-3.5 text-xs sm:text-sm">
                <span className="inline-flex items-center gap-2 font-extrabold text-brand-primary">
                  <span className="relative flex h-3 w-3 shrink-0 items-center justify-center rounded-full bg-brand-soft">
                    <span className="h-2 w-2 rounded-full bg-brand-primary" />
                  </span>
                  <span>{availabilityLabel}</span>
                </span>
                <span className="hidden sm:inline-block h-4 w-px bg-border-subtle" />
                <span className="font-semibold text-text-secondary">
                  Next Arrival: <strong className="font-extrabold text-brand-primary">{nextSlot}</strong>
                </span>
              </div>

              <button
                type="button"
                onClick={onOpenBooking}
                className="inline-flex items-center gap-1 text-xs sm:text-sm font-extrabold text-accent-cta hover:text-accent-cta-hover transition-colors cursor-pointer shrink-0"
              >
                <span>Reserve Slot</span>
                <ChevronRight size={15} className="stroke-[2.5]" />
              </button>
            </div>
          </motion.div>

          {/* Centered 4-Badge Trust Row */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.08 }}
            className="flex flex-wrap items-center justify-center gap-2.5 sm:gap-3 pt-1"
          >
            <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-bg-surface border border-border-subtle text-xs font-bold text-text-primary shadow-xs">
              <Star size={13} className="text-[#F59E0B] fill-[#F59E0B]" />
              <span>4.9 Google Rating</span>
            </div>

            <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-brand-soft border border-brand-primary/25 text-xs font-extrabold text-brand-primary shadow-xs">
              <Home size={13} className="text-brand-primary" />
              <span>500+ Home Visits</span>
            </div>

            <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-bg-surface border border-border-subtle text-xs font-bold text-text-primary shadow-xs">
              <ShieldCheck size={13} className="text-brand-primary" />
              <span>Certified Physios</span>
            </div>

            <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-brand-soft border border-brand-primary/25 text-xs font-extrabold text-brand-primary shadow-xs">
              <Clock size={13} className="text-brand-primary" />
              <span>60-Min Response</span>
            </div>
          </motion.div>

          {/* Constant High-Impact Centered Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.14 }}
            className="text-4xl sm:text-6xl lg:text-7xl font-black text-text-primary tracking-tight leading-[1.08]"
          >
            Expert Physiotherapy at
            <br />
            <span className="relative inline-block z-10 text-brand-primary mt-1">
              Your Doorstep
              <span
                className="absolute left-0 right-0 bottom-0 sm:bottom-1 h-2 sm:h-2.5 rounded-full bg-accent-cta/35 -z-10"
                aria-hidden="true"
              />
            </span>
          </motion.h1>

          {/* Centered Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-base sm:text-lg lg:text-xl text-text-secondary leading-relaxed max-w-2xl mx-auto font-medium"
          >
            Skip clinic travel &amp; waiting rooms. Specialized spine, sciatica decompression &amp; rehab care delivered to your home in{' '}
            <strong className="font-extrabold text-text-primary">Chandigarh, Mohali &amp; Kharar.</strong>
          </motion.p>

          {/* Centered Action Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.26 }}
            className="flex flex-wrap items-center justify-center gap-3.5 sm:gap-4 pt-1"
          >
            <button
              onClick={onOpenBooking}
              onMouseEnter={() => {
                setCursorMode('book');
                setCursorText('Book Visit');
              }}
              onMouseLeave={() => {
                setCursorMode('default');
                setCursorText('');
              }}
              className="group inline-flex items-center gap-3 px-8 py-4 rounded-2xl text-sm font-black text-accent-cta-text bg-accent-cta hover:bg-accent-cta-hover transition-all shadow-lg hover:shadow-xl hover:scale-[1.03] active:scale-95 cursor-pointer"
            >
              <Calendar size={18} className="stroke-[2.5]" />
              <span>Book Home Visit</span>
              <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform stroke-[2.5]" />
            </button>

            <a
              href={`tel:${settings.phone || '+917340820883'}`}
              onMouseEnter={() => {
                setCursorMode('explore');
                setCursorText('Call Now');
              }}
              onMouseLeave={() => {
                setCursorMode('default');
                setCursorText('');
              }}
              className="inline-flex items-center gap-2.5 px-7 py-4 rounded-2xl text-sm font-black text-brand-primary bg-bg-surface border-2 border-brand-primary/40 hover:border-brand-primary hover:bg-brand-soft transition-all hover:scale-[1.03] active:scale-95 shadow-sm"
            >
              <PhoneCall size={18} className="text-brand-primary stroke-[2.5]" />
              <span>Call Now</span>
            </a>

            <a
              href={`https://wa.me/${(settings.whatsapp || '917340820883').replace(/[^0-9]/g, '')}?text=Hello%20ZK%20Rehab%20Sphere!%20I%20would%20like%20to%20book%20a%20Home%20Visit%20Physiotherapy%20session.`}
              target="_blank"
              rel="noreferrer"
              onMouseEnter={() => {
                setCursorMode('explore');
                setCursorText('WhatsApp');
              }}
              onMouseLeave={() => {
                setCursorMode('default');
                setCursorText('');
              }}
              className="inline-flex items-center gap-2.5 px-7 py-4 rounded-2xl text-sm font-black text-text-primary bg-bg-surface border border-border-subtle hover:border-brand-primary hover:text-brand-primary transition-all hover:scale-[1.03] active:scale-95 shadow-sm"
            >
              <svg className="w-5 h-5 fill-[#16A34A]" viewBox="0 0 24 24">
                <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z" />
              </svg>
              <span>WhatsApp</span>
            </a>
          </motion.div>

          {/* 3-Point Doorstep Home Visit Promise Strip */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.32 }}
            className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2 max-w-2xl mx-auto text-left"
          >
            <div className="flex items-center gap-2.5 px-4 py-3 rounded-2xl bg-bg-surface/95 border border-border-subtle shadow-xs">
              <div className="w-8 h-8 rounded-xl bg-brand-soft flex items-center justify-center shrink-0">
                <Car size={16} className="text-brand-primary" />
              </div>
              <div>
                <p className="text-xs font-extrabold text-text-primary leading-tight">Zero Travel Stress</p>
                <p className="text-[11px] text-text-secondary">Treatment in your room</p>
              </div>
            </div>
            <div className="flex items-center gap-2.5 px-4 py-3 rounded-2xl bg-bg-surface/95 border border-border-subtle shadow-xs">
              <div className="w-8 h-8 rounded-xl bg-brand-soft flex items-center justify-center shrink-0">
                <BriefcaseMedical size={16} className="text-brand-primary" />
              </div>
              <div>
                <p className="text-xs font-extrabold text-text-primary leading-tight">Equipment Included</p>
                <p className="text-[11px] text-text-secondary">Ultrasound &amp; TENS brought</p>
              </div>
            </div>
            <div className="flex items-center gap-2.5 px-4 py-3 rounded-2xl bg-bg-surface/95 border border-border-subtle shadow-xs">
              <div className="w-8 h-8 rounded-xl bg-brand-soft flex items-center justify-center shrink-0">
                <Clock size={16} className="text-brand-primary" />
              </div>
              <div>
                <p className="text-xs font-extrabold text-text-primary leading-tight">45–60 Min 1-on-1</p>
                <p className="text-[11px] text-text-secondary">Dedicated therapist care</p>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};
