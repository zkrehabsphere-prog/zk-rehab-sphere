import React from 'react';
import { motion } from 'framer-motion';
import { useSiteData } from '../../context/SiteDataContext';

export const HeroFrame3D: React.FC = () => {
  const { settings } = useSiteData();
  const waNum = (settings.whatsapp || settings.phone || '917340820883').replace(/[^0-9]/g, '');

  const socials = [
    {
      name: 'WhatsApp',
      subtitle: 'Book Home Visit',
      icon: (
        <svg className="w-5 h-5 text-[#16A34A] fill-current" viewBox="0 0 24 24">
          <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.514 2.266 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.502-5.724-1.455L0 24zm6.59-4.846c1.6.95 3.188 1.449 4.625 1.451 5.436 0 9.851-4.414 9.854-9.855.001-2.63-1.024-5.101-2.887-6.968C16.376 1.916 13.91 .893 11.29.893c-5.44 0-9.856 4.415-9.859 9.858-.001 1.502.404 2.97 1.174 4.254L1.625 21.1l6.12-1.605zM17.41 14.53c-.3-.15-1.77-.875-2.04-.975-.27-.1-.47-.15-.67.15-.2.3-.77.975-.94 1.175-.17.2-.35.225-.65.075-.3-.15-1.28-.47-2.435-1.498-.9-.8-1.5-1.8-1.68-2.1-.17-.3-.02-.45.13-.6.13-.13.3-.35.45-.525.15-.175.2-.3.3-.5.1-.2.05-.375-.025-.525-.075-.15-.67-1.625-.92-2.225-.24-.58-.48-.5-.67-.512-.175-.008-.375-.01-.575-.01-.2 0-.525.075-.8.375-.275.3-1.05 1.025-1.05 2.5s1.075 2.9 1.225 3.1c.15.2 2.11 3.22 5.11 4.52.714.31 1.272.496 1.7.635.717.227 1.37.195 1.885.118.57-.085 1.77-.724 2.02-1.388.25-.664.25-1.23.175-1.388-.075-.15-.275-.225-.575-.375z" />
        </svg>
      ),
      glow: 'border-emerald-500/40 hover:border-emerald-600 text-emerald-600 dark:text-emerald-400',
      url: `https://wa.me/${waNum}`,
      orbitRadius: 145,
      orbitSpeed: 42,
      initialAngle: 20,
    },
    {
      name: 'Instagram',
      subtitle: 'Recovery Stories',
      icon: (
        <svg className="w-5 h-5 text-brand-primary fill-none stroke-current" strokeWidth="2" viewBox="0 0 24 24">
          <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
          <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
          <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
        </svg>
      ),
      glow: 'border-brand-primary/35 hover:border-brand-primary text-brand-primary',
      url: settings.socialLinks?.instagram || 'https://instagram.com/zkrehabsphere',
      orbitRadius: 175,
      orbitSpeed: 48,
      initialAngle: 95,
    },
    {
      name: 'YouTube',
      subtitle: 'Exercise Videos',
      icon: (
        <svg className="w-5 h-5 text-accent-cta fill-current" viewBox="0 0 24 24">
          <path d="M23.498 6.163a3.003 3.003 0 0 0-2.11-2.108C19.53 3.5 12 3.5 12 3.5s-7.53 0-9.388.555A3.003 3.003 0 0 0 .5 6.163C0 8.024 0 12 0 12s0 3.976.5 5.837a3.003 3.003 0 0 0 2.11 2.108c1.858.555 9.388.555 9.388.555s7.53 0 9.388-.555a3.003 3.003 0 0 0 2.11-2.108c.5-1.861.5-5.837.5-5.837s0-3.976-.5-5.837zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
        </svg>
      ),
      glow: 'border-accent-cta/40 hover:border-accent-cta text-accent-cta',
      url: settings.socialLinks?.youtube || 'https://youtube.com/@zkrehabsphere',
      orbitRadius: 205,
      orbitSpeed: 54,
      initialAngle: 170,
    },
    {
      name: 'LinkedIn',
      subtitle: 'Clinical Insights',
      icon: (
        <svg className="w-5 h-5 text-brand-primary fill-current" viewBox="0 0 24 24">
          <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
        </svg>
      ),
      glow: 'border-brand-primary/35 hover:border-brand-primary text-brand-primary',
      url: settings.socialLinks?.linkedin || 'https://linkedin.com/company/zkrehabsphere',
      orbitRadius: 225,
      orbitSpeed: 60,
      initialAngle: 245,
    },
    {
      name: 'Facebook',
      subtitle: 'Patient Community',
      icon: (
        <svg className="w-5 h-5 text-brand-primary fill-current" viewBox="0 0 24 24">
          <path d="M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12c0 4.84 3.44 8.87 8 9.8V15H8v-3h2V9.5C10 7.57 11.57 6 13.5 6H16v3h-2c-.55 0-1 .45-1 1v2h3v3h-3v6.95c4.56-.93 8-4.96 8-9.75z" />
        </svg>
      ),
      glow: 'border-brand-primary/35 hover:border-brand-primary text-brand-primary',
      url: settings.socialLinks?.facebook || 'https://facebook.com/zkrehabsphere',
      orbitRadius: 240,
      orbitSpeed: 66,
      initialAngle: 315,
    }
  ];

  return (
    <div className="relative w-full h-[430px] sm:h-[540px] lg:h-[600px] flex items-center justify-center overflow-hidden select-none perspective-1000">
      <div className="relative w-[540px] h-[540px] flex items-center justify-center scale-[0.66] sm:scale-[0.88] lg:scale-100 shrink-0">

        {/* Soft Clinical Ambient Glow */}
        <div className="absolute w-[420px] h-[420px] rounded-full bg-brand-soft/60 blur-[110px] pointer-events-none" />

        {/* Orbit Rings */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-60 transform-style-3d rotate-x-[68deg] rotate-y-[-10deg]">
          <div className="absolute w-[290px] h-[290px] rounded-full border border-brand-primary/25" />
          <div className="absolute w-[350px] h-[350px] rounded-full border border-brand-primary/20" />
          <div className="absolute w-[410px] h-[410px] rounded-full border border-brand-primary/15" />
          <div className="absolute w-[450px] h-[450px] rounded-full border border-brand-primary/15" />
          <div className="absolute w-[480px] h-[480px] rounded-full border border-brand-primary/10" />
        </div>

        {/* Revolving Social Nodes (Evenly Distributed) */}
        <div className="absolute inset-0 flex items-center justify-center">
          {socials.map((social, idx) => (
            <motion.div
              key={idx}
              initial={{ rotate: social.initialAngle }}
              animate={{
                rotate: [social.initialAngle, social.initialAngle + 360],
              }}
              transition={{
                repeat: Infinity,
                duration: social.orbitSpeed,
                ease: 'linear',
              }}
              style={{
                width: `${social.orbitRadius * 2}px`,
                height: `${social.orbitRadius * 2}px`,
                position: 'absolute',
                transformOrigin: 'center center',
              }}
              className="flex items-start justify-center pointer-events-none"
            >
              <motion.div
                initial={{ rotate: -social.initialAngle }}
                animate={{
                  rotate: [-social.initialAngle, -social.initialAngle - 360],
                }}
                transition={{
                  repeat: Infinity,
                  duration: social.orbitSpeed,
                  ease: 'linear',
                }}
                className="flex flex-col items-center pointer-events-auto"
              >
                <a
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`w-12 h-12 rounded-full bg-bg-surface border-2 flex items-center justify-center shadow-md hover:scale-115 transition-all duration-300 group cursor-pointer ${social.glow}`}
                >
                  <div className="shrink-0">{social.icon}</div>
                </a>

                <div className="text-center mt-1.5 bg-bg-surface/95 border border-border-subtle px-2 py-0.5 rounded-lg shadow-xs backdrop-blur-xs">
                  <p className="text-[10px] font-extrabold text-text-primary leading-none">{social.name}</p>
                  <p className="text-[8px] font-bold text-text-secondary mt-0.5 leading-none">{social.subtitle}</p>
                </div>
              </motion.div>
            </motion.div>
          ))}
        </div>

        {/* Centerpiece Clinical Sphere */}
        <div className="relative z-40 flex flex-col items-center justify-center">
          <div className="absolute -bottom-2 w-36 h-7 rounded-full bg-brand-soft border border-brand-primary/30 shadow-md flex items-center justify-center">
            <div className="w-28 h-4 rounded-full border border-brand-primary/25" />
          </div>

          <motion.div
            animate={{
              y: [0, -10, 0]
            }}
            transition={{
              repeat: Infinity,
              duration: 4,
              ease: 'easeInOut'
            }}
            className="relative w-44 h-44 rounded-full bg-bg-surface border-2 border-brand-primary/30 shadow-[0_20px_50px_-12px_rgba(15,118,110,0.22)] flex flex-col items-center justify-center text-center p-5 group"
          >
            <div className="absolute inset-3 rounded-full bg-bg-secondary border border-brand-primary/20 pointer-events-none" />

            <div className="relative z-10 flex flex-col items-center">
              <span className="text-5xl font-black tracking-tighter text-brand-primary">
                ZK
              </span>
              <h4 className="text-xs font-black tracking-[0.25em] text-text-primary mt-1">
                REHAB
              </h4>
              <span className="text-[8px] font-black text-brand-primary tracking-[0.3em] uppercase block mt-0.5">
                SPHERE
              </span>

              <p className="text-[8px] font-bold text-text-secondary mt-2 tracking-wide whitespace-nowrap">
                Home Visit Physiotherapy
              </p>
            </div>
          </motion.div>
        </div>

        {/* 1. Patient Satisfaction Widget (Top Right) */}
        <motion.div
          animate={{ y: [0, -8, 0] }}
          transition={{ repeat: Infinity, duration: 4.5, ease: 'easeInOut' }}
          className="absolute top-6 right-2 z-50 p-3 rounded-2xl bg-bg-surface border border-border-subtle shadow-lg flex items-center gap-3"
        >
          <div className="w-9 h-9 rounded-xl bg-brand-soft text-[#F59E0B] flex items-center justify-center">
            <svg className="w-5 h-5 fill-current text-[#F59E0B]" viewBox="0 0 24 24">
              <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
            </svg>
          </div>
          <div>
            <p className="text-[10px] text-brand-primary uppercase font-black tracking-wider">Patient Trust</p>
            <p className="text-xs font-extrabold text-text-primary">500+ Happy Patients</p>
            <p className="text-[9px] text-text-secondary font-semibold mt-0.5">4.9/5 Average Rating ★</p>
          </div>
        </motion.div>

        {/* 2. Home Visit Widget (Bottom Left) */}
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 5, ease: 'easeInOut' }}
          className="absolute bottom-6 left-2 z-50 p-3 rounded-2xl bg-bg-surface border border-border-subtle shadow-lg flex items-center gap-3"
        >
          <div className="w-9 h-9 rounded-xl bg-brand-soft text-brand-primary flex items-center justify-center">
            <svg className="w-5 h-5 fill-none stroke-current" strokeWidth="2.5" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 12l8.954-8.955c.44-.439 1.152-.439 1.591 0L21.75 12M4.5 9.75v10.125c0 .621.504 1.125 1.125 1.125H9.75v-4.875c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21h4.125c.621 0 1.125-.504 1.125-1.125V9.75M8.25 21h8.25" />
            </svg>
          </div>
          <div>
            <p className="text-[10px] text-brand-primary uppercase font-black tracking-wider">Doorstep Visits</p>
            <p className="text-xs font-extrabold text-text-primary">At Your Home In 60 Min</p>
            <p className="text-[9px] text-text-secondary font-semibold mt-0.5">Chandigarh • Mohali • Kharar</p>
          </div>
        </motion.div>

      </div>
    </div>
  );
};
