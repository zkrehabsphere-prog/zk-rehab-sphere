import React, { lazy, Suspense } from 'react';
import { ArrowUpRight, Share2 } from 'lucide-react';
import { useSiteData } from '../../context/SiteDataContext';

const HeroFrame3D = lazy(() => import('../3d/HeroFrame3D').then((m) => ({ default: m.HeroFrame3D })));

export const SocialCircleSection: React.FC = () => {
  const { settings } = useSiteData();
  const waNum = (settings.whatsapp || settings.phone || '917340820883').replace(/[^0-9]/g, '');

  const channels = [
    {
      name: 'WhatsApp',
      handle: 'Instant Home Visit Desk',
      url: `https://wa.me/${waNum}`,
      accent: 'text-[#16A34A] bg-[#16A34A]/10 border-[#16A34A]/25',
      icon: (
        <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
          <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.514 2.266 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.502-5.724-1.455L0 24zm6.59-4.846c1.6.95 3.188 1.449 4.625 1.451 5.436 0 9.851-4.414 9.854-9.855.001-2.63-1.024-5.101-2.887-6.968C16.376 1.916 13.91 .893 11.29.893c-5.44 0-9.856 4.415-9.859 9.858-.001 1.502.404 2.97 1.174 4.254L1.625 21.1l6.12-1.605z" />
        </svg>
      ),
    },
    {
      name: 'Instagram',
      handle: 'Daily Recovery Stories',
      url: settings.socialLinks?.instagram || 'https://www.instagram.com/zkrehabsphere',
      accent: 'text-brand-primary bg-brand-soft border-brand-primary/25',
      icon: (
        <svg className="w-4 h-4 fill-none stroke-current" strokeWidth="2" viewBox="0 0 24 24">
          <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
          <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
          <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
        </svg>
      ),
    },
    {
      name: 'YouTube',
      handle: 'Guided Home Exercises',
      url: settings.socialLinks?.youtube || 'https://youtube.com/@zkrehabsphere',
      accent: 'text-accent-cta bg-accent-cta/10 border-accent-cta/25',
      icon: (
        <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
          <path d="M23.498 6.163a3.003 3.003 0 0 0-2.11-2.108C19.53 3.5 12 3.5 12 3.5s-7.53 0-9.388.555A3.003 3.003 0 0 0 .5 6.163C0 8.024 0 12 0 12s0 3.976.5 5.837a3.003 3.003 0 0 0 2.11 2.108c1.858.555 9.388.555 9.388.555s7.53 0 9.388-.555a3.003 3.003 0 0 0 2.11-2.108c.5-1.861.5-5.837.5-5.837s0-3.976-.5-5.837zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
        </svg>
      ),
    },
    {
      name: 'LinkedIn',
      handle: 'Clinical Research & Team',
      url: settings.socialLinks?.linkedin || 'https://www.linkedin.com/company/zk-rehab-sphere/',
      accent: 'text-brand-primary bg-brand-soft border-brand-primary/25',
      icon: (
        <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
          <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
        </svg>
      ),
    },
    {
      name: 'Facebook',
      handle: 'Tricity Patient Community',
      url: settings.socialLinks?.facebook || 'https://www.facebook.com/share/18UmYRQRDr/',
      accent: 'text-brand-primary bg-brand-soft border-brand-primary/25',
      icon: (
        <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
          <path d="M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12c0 4.84 3.44 8.87 8 9.8V15H8v-3h2V9.5C10 7.57 11.57 6 13.5 6H16v3h-2c-.55 0-1 .45-1 1v2h3v3h-3v6.95c4.56-.93 8-4.96 8-9.75z" />
        </svg>
      ),
    },
  ];

  return (
    <section id="social-community" className="py-20 relative z-10 overflow-hidden bg-bg-primary">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center max-w-6xl mx-auto">
          {/* Left Column: Social Channel Cards */}
          <div className="lg:col-span-6 space-y-6">
            <div className="space-y-3 text-center lg:text-left">
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-brand-soft border border-brand-primary/20 text-brand-primary text-xs font-extrabold uppercase tracking-widest">
                <Share2 size={13} />
                Connected Care Ecosystem
              </span>
              <h2 className="text-3xl sm:text-4xl font-black text-text-primary tracking-tight">
                Join Our <span className="text-brand-primary">Recovery Community</span>
              </h2>
              <p className="text-sm sm:text-base text-text-secondary font-medium leading-relaxed">
                Follow home-exercise guides, real stroke &amp; knee recovery milestones, and direct support channels across all platforms.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {channels.map((ch) => (
                <a
                  key={ch.name}
                  href={ch.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between gap-3 p-3.5 rounded-2xl bg-bg-surface border border-border-subtle hover:border-brand-primary hover:shadow-md transition-all"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div className={`w-10 h-10 rounded-xl border flex items-center justify-center shrink-0 ${ch.accent}`}>
                      {ch.icon}
                    </div>
                    <div className="min-w-0">
                      <p className="text-sm font-extrabold text-text-primary truncate group-hover:text-brand-primary transition-colors">
                        {ch.name}
                      </p>
                      <p className="text-[11px] font-medium text-text-secondary truncate">{ch.handle}</p>
                    </div>
                  </div>
                  <ArrowUpRight size={15} className="text-text-secondary group-hover:text-brand-primary shrink-0 transition-colors" />
                </a>
              ))}
            </div>
          </div>

          {/* Right Column: Orbital Social Media Circle */}
          <div className="lg:col-span-6 flex justify-center">
            <Suspense
              fallback={
                <div className="w-full h-[390px] flex items-center justify-center text-xs font-bold text-brand-primary">
                  Loading social circle...
                </div>
              }
            >
              <HeroFrame3D />
            </Suspense>
          </div>
        </div>
      </div>
    </section>
  );
};
