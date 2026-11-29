import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Phone, Calendar, Menu, X, Shield, MapPin, Sun, Moon } from 'lucide-react';
import { useSiteData } from '../../context/SiteDataContext';
import { useAuth } from '../../context/AuthContext';
import { useTheme } from '../../context/ThemeContext';
import logoImg from '../../assets/logo.png';

interface FloatingNavProps {
  onOpenBooking: () => void;
}

export const FloatingNav: React.FC<FloatingNavProps> = ({ onOpenBooking }) => {
  const { settings, offers } = useSiteData();
  const { isAdmin } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleHashAndScroll = () => {
      setIsScrolled(window.scrollY > 40);

      const hash = window.location.hash;
      if (hash) {
        setActiveSection(hash.replace('#', ''));
      } else if (window.scrollY < 100) {
        setActiveSection('home');
      }
    };

    handleHashAndScroll();
    window.addEventListener('scroll', handleHashAndScroll);
    window.addEventListener('hashchange', handleHashAndScroll);

    return () => {
      window.removeEventListener('scroll', handleHashAndScroll);
      window.removeEventListener('hashchange', handleHashAndScroll);
    };
  }, []);

  const navItems = [
    { label: 'Home', href: '#home' },
    { label: 'Conditions', href: '#navigator' },
    { label: 'Services', href: '#services' },
    { label: 'Our Team', href: '#experts' },
    { label: 'Founder', href: '#founder' },
    { label: 'Reviews', href: '#testimonials' },
    { label: 'Contact', href: '#contact' },
    { label: 'Blog', href: '#blog' },
    { label: 'Collaborations', href: '#collaborations' },
  ];

  const handleNavClick = (href: string) => {
    setMobileMenuOpen(false);
    if (href === '#book') {
      onOpenBooking();
      return;
    }

    if (['#blog', '#founder', '#testimonials', '#admin', '#collaborations', '#assessment'].includes(href)) {
      setActiveSection(href.replace('#', ''));
      window.location.hash = href;
      return;
    }

    setActiveSection(href.replace('#', ''));
    if (window.location.hash && window.location.hash !== href) {
      window.location.hash = '';
    }

    setTimeout(() => {
      const el = document.querySelector(href);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
      }
    }, 50);
  };

  const hasActiveOffer = offers && offers.some(o => o.isActive);

  return (
    <header className={`fixed left-0 right-0 z-[1000] px-3 sm:px-6 transition-all duration-300 pointer-events-none ${
      hasActiveOffer ? 'top-11 sm:top-12' : 'top-0 pt-3 sm:pt-4'
    }`}>
      <motion.nav
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6 }}
        style={{
          backgroundColor: isScrolled ? 'var(--nav-bg-scrolled)' : 'var(--nav-bg)',
        }}
        className={`mx-auto max-w-[1360px] w-full rounded-2xl sm:rounded-3xl pointer-events-auto transition-all duration-300 backdrop-blur-xl border border-border-subtle ${
          isScrolled
            ? 'shadow-[0_12px_32px_rgba(15,23,42,0.1)] py-2 sm:py-2.5 px-3 sm:px-6 lg:px-8'
            : 'py-2.5 sm:py-3 px-3 sm:px-6 lg:px-8 shadow-[0_8px_24px_rgba(15,23,42,0.06)]'
        }`}
      >
        <div className="flex items-center justify-between gap-2 sm:gap-4 min-w-0">

          {/* Logo Brand Container */}
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('#home');
            }}
            className="flex items-center gap-2 sm:gap-2.5 group min-w-0 shrink"
          >
            {/* Circular Logo Capsule */}
            <div className="relative w-9 h-9 sm:w-11 sm:h-11 rounded-full overflow-hidden bg-white p-1 border-2 border-brand-primary shadow-sm group-hover:scale-105 transition-transform shrink-0">
              <img src={logoImg} alt="ZK Rehab Sphere Logo" className="w-full h-full object-contain" />
            </div>

            <div className="flex flex-col min-w-0">
              <span className="font-black text-xs sm:text-base tracking-tight text-text-primary group-hover:text-brand-primary transition-colors flex items-center gap-1 whitespace-nowrap truncate">
                ZK REHAB <span className="text-brand-primary font-bold">SPHERE</span>
              </span>
              <span className="text-[9px] sm:text-[10px] text-text-secondary font-bold tracking-wider uppercase hidden md:block">
                Home Visit Physiotherapy
              </span>
            </div>
          </a>

          {/* Desktop Navigation Links */}
          <div className="hidden xl:flex items-center gap-1 bg-bg-secondary p-1.5 rounded-full border border-border-subtle shrink-0">
            {navItems.map((item) => {
              const isActive = activeSection === item.href.replace('#', '');
              return (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(item.href);
                  }}
                  className={`relative px-2.5 py-1.5 text-xs font-bold rounded-full whitespace-nowrap transition-all duration-300 ${
                    isActive
                      ? 'text-brand-primary-text font-extrabold'
                      : 'text-text-primary hover:text-brand-primary'
                  }`}
                >
                  {isActive && (
                    <motion.div
                      layoutId="navPill"
                      className="absolute inset-0 rounded-full bg-brand-primary shadow-sm"
                      transition={{ type: 'spring', stiffness: 500, damping: 35 }}
                    />
                  )}
                  <span className="relative z-10">{item.label}</span>
                </a>
              );
            })}
          </div>

          {/* Right Action CTAs */}
          <div className="flex items-center gap-1.5 sm:gap-2.5 shrink-0">

            {/* Direct Phone Call Button */}
            <a
              href={`tel:${settings.phone || '+917340820883'}`}
              className="flex items-center gap-1.5 p-2 sm:px-3 sm:py-2 rounded-xl bg-brand-soft border border-brand-primary/25 text-xs font-extrabold text-brand-primary hover:bg-brand-primary hover:text-brand-primary-text transition-all shrink-0"
              title="Call ZK Rehab Sphere"
            >
              <Phone size={14} className="stroke-[2.5]" />
              <span className="hidden 2xl:inline whitespace-nowrap">{settings.phone || '+91 7340820883'}</span>
            </a>

            {/* Light / Dark Theme Toggle */}
            <button
              type="button"
              onClick={toggleTheme}
              className="flex items-center justify-center p-2 rounded-xl bg-bg-secondary border border-border-subtle text-text-primary hover:border-brand-primary hover:text-brand-primary transition-all shrink-0 cursor-pointer"
              aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
              title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
            >
              {theme === 'dark' ? <Sun size={15} className="text-amber-400" /> : <Moon size={15} className="text-brand-primary" />}
            </button>

            {/* Admin Badge Link (Desktop/Tablet; mobile uses drawer) */}
            <a
              href="#admin"
              onClick={(e) => {
                e.preventDefault();
                window.location.hash = '#admin';
              }}
              className={`hidden sm:flex items-center justify-center p-2 rounded-xl border transition-all shrink-0 ${
                isAdmin
                  ? 'bg-brand-soft border-brand-primary/40 text-brand-primary'
                  : 'bg-bg-secondary border-border-subtle text-text-secondary hover:border-brand-primary hover:text-brand-primary'
              }`}
              title="Admin Panel"
            >
              <Shield size={14} className="text-brand-primary" />
            </a>

            {/* Book Appointment CTA (10% Conversion Accent) */}
            <button
              onClick={onOpenBooking}
              className="relative inline-flex items-center gap-1.5 px-2.5 py-2 sm:px-4 rounded-xl text-xs font-black text-accent-cta-text bg-accent-cta hover:bg-accent-cta-hover transition-all shadow-md hover:shadow-lg hover:scale-105 active:scale-95 shrink-0 cursor-pointer"
            >
              <Calendar size={14} className="stroke-[2.5]" />
              <span className="hidden md:inline whitespace-nowrap">Book Visit</span>
              <span className="hidden sm:inline md:hidden">Book</span>
            </button>

            {/* Mobile / Tablet Hamburger Toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="xl:hidden p-2 rounded-xl bg-bg-secondary border border-border-subtle text-text-primary hover:border-brand-primary hover:text-brand-primary shrink-0 cursor-pointer"
              aria-label="Toggle Navigation"
            >
              {mobileMenuOpen ? <X size={18} /> : <Menu size={18} />}
            </button>

          </div>
        </div>
      </motion.nav>

      {/* Mobile Drawer Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="xl:hidden pointer-events-auto mt-2 mx-auto max-w-7xl rounded-2xl bg-bg-surface border border-border-subtle p-5 shadow-2xl space-y-4"
          >
            <div className="grid grid-cols-2 gap-2">
              {navItems.map((item) => {
                const isActive = activeSection === item.href.replace('#', '');
                return (
                  <a
                    key={item.label}
                    href={item.href}
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavClick(item.href);
                    }}
                    className={`px-4 py-3 rounded-xl border text-xs font-extrabold transition-all ${
                      isActive
                        ? 'bg-brand-primary border-brand-primary text-brand-primary-text'
                        : 'bg-bg-secondary border-border-subtle text-text-primary hover:text-brand-primary hover:border-brand-primary/40'
                    }`}
                  >
                    {item.label}
                  </a>
                );
              })}
            </div>

            <div className="pt-4 border-t border-border-subtle flex flex-col gap-3">
              <button
                type="button"
                onClick={toggleTheme}
                className="flex items-center justify-center gap-2 py-2.5 rounded-xl bg-bg-secondary border border-border-subtle text-xs font-bold text-text-primary cursor-pointer"
              >
                {theme === 'dark' ? <Sun size={15} className="text-amber-400" /> : <Moon size={15} className="text-brand-primary" />}
                <span>Switch to {theme === 'dark' ? 'Light' : 'Dark'} Mode</span>
              </button>

              <a
                href={`tel:${settings.phone || '+917340820883'}`}
                className="flex items-center justify-center gap-2 py-3 rounded-xl bg-brand-soft border border-brand-primary/30 text-xs font-black text-brand-primary"
              >
                <Phone size={16} />
                <span>Call {settings.phone || '+91 7340820883'}</span>
              </a>

              <a
                href="#admin"
                onClick={(e) => {
                  e.preventDefault();
                  setMobileMenuOpen(false);
                  window.location.hash = '#admin';
                }}
                className="flex items-center justify-center gap-2 py-2.5 rounded-xl bg-bg-secondary border border-border-subtle text-xs font-bold text-text-secondary hover:text-brand-primary"
              >
                <Shield size={16} />
                <span>{isAdmin ? 'Access Admin Panel' : 'Admin Login'}</span>
              </a>

              <div className="flex items-center justify-center gap-2 text-xs text-text-secondary font-semibold">
                <MapPin size={14} className="text-brand-primary" />
                <span>Chandigarh | Mohali | Kharar</span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
