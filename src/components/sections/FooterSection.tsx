import React, { useState } from 'react';
import { ArrowRight, CheckCircle2, Heart, Phone, Star, Award } from 'lucide-react';
import { useSiteData } from '../../context/SiteDataContext';
import { InstallAppButton } from '../ui/InstallAppButton';
import logoImg from '../../assets/logo.png';

import service1 from '../../assets/service-1.png';
import service2 from '../../assets/service-2.png';
import service3 from '../../assets/service-3.png';
import service4 from '../../assets/service-4.png';

export const FooterSection: React.FC = () => {
  const { settings, blogs, subscribeNewsletter } = useSiteData();
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const [subscribing, setSubscribing] = useState(false);
  const [subscribeError, setSubscribeError] = useState('');

  const phone = settings.phone || '+91 7340820883';
  const clinicName = settings.clinicName || 'ZK Rehab Sphere';
  const waNum = (settings.whatsapp || settings.phone || '917340820883').replace(/[^0-9]/g, '');

  const socialLinksList = [
    {
      name: 'WhatsApp',
      url: `https://wa.me/${waNum}`,
      icon: (
        <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
          <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.514 2.266 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.502-5.724-1.455L0 24zm6.59-4.846c1.6.95 3.188 1.449 4.625 1.451 5.436 0 9.851-4.414 9.854-9.855.001-2.63-1.024-5.101-2.887-6.968C16.376 1.916 13.91 .893 11.29.893c-5.44 0-9.856 4.415-9.859 9.858-.001 1.502.404 2.97 1.174 4.254L1.625 21.1l6.12-1.605z" />
        </svg>
      ),
    },
    {
      name: 'Instagram',
      url: settings.socialLinks?.instagram || 'https://www.instagram.com/zkrehabsphere',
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
      url: settings.socialLinks?.youtube || 'https://youtube.com/@zkrehabsphere',
      icon: (
        <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
          <path d="M23.498 6.163a3.003 3.003 0 0 0-2.11-2.108C19.53 3.5 12 3.5 12 3.5s-7.53 0-9.388.555A3.003 3.003 0 0 0 .5 6.163C0 8.024 0 12 0 12s0 3.976.5 5.837a3.003 3.003 0 0 0 2.11 2.108c1.858.555 9.388.555 9.388.555s7.53 0 9.388-.555a3.003 3.003 0 0 0 2.11-2.108c.5-1.861.5-5.837.5-5.837s0-3.976-.5-5.837zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
        </svg>
      ),
    },
    {
      name: 'LinkedIn',
      url: settings.socialLinks?.linkedin || 'https://www.linkedin.com/company/zk-rehab-sphere/',
      icon: (
        <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
          <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
        </svg>
      ),
    },
    {
      name: 'Facebook',
      url: settings.socialLinks?.facebook || 'https://www.facebook.com/share/18UmYRQRDr/',
      icon: (
        <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
          <path d="M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12c0 4.84 3.44 8.87 8 9.8V15H8v-3h2V9.5C10 7.57 11.57 6 13.5 6H16v3h-2c-.55 0-1 .45-1 1v2h3v3h-3v6.95c4.56-.93 8-4.96 8-9.75z" />
        </svg>
      ),
    },
  ];

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = email.trim();
    if (!trimmed || subscribing) return;

    setSubscribing(true);
    setSubscribeError('');
    try {
      await subscribeNewsletter(trimmed);
      setSubscribed(true);
      setEmail('');
    } catch (err) {
      console.error('Newsletter subscription failed:', err);
      setSubscribeError('Unable to subscribe right now. Please try again.');
    } finally {
      setSubscribing(false);
    }
  };

  const latestArticles =
    blogs && blogs.length > 0
      ? blogs.slice(0, 3).map((b) => ({ title: b.title, link: '#blog' }))
      : [
          { title: 'Recovering Safely From Hemiplegic Stroke', link: '#blog' },
          { title: 'Top 5 Exercises For Decompressing Sciatic Nerve', link: '#blog' },
          { title: 'What To Expect After A Total Knee Replacement', link: '#blog' }
        ];

  const instagramFeeds = [service1, service2, service3, service4];

  return (
    <footer className="relative z-10 pt-20 pb-16 bg-bg-footer border-t border-white/15 overflow-hidden text-text-inverse">
      <div className="container mx-auto px-4 relative z-10">

        {/* Core Trust Seals Row */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16 pb-12 border-b border-white/15 items-center">
          {/* Urgent Care Helpline */}
          <div className="flex items-center gap-4 bg-white/10 p-5 rounded-2xl border border-white/15">
            <div className="w-12 h-12 rounded-xl bg-accent-cta text-accent-cta-text flex items-center justify-center shrink-0 shadow-sm">
              <Phone size={22} />
            </div>
            <div>
              <span className="text-[10px] text-white/80 font-black uppercase tracking-wider block">Urgent Care Helpline</span>
              <a href={`tel:${phone.replace(/[^0-9+]/g, '')}`} className="text-lg font-black text-text-inverse hover:text-[#CCFBF1] transition-colors">
                {phone}
              </a>
            </div>
          </div>

          {/* Google Star Seal */}
          <div className="flex items-center gap-4 bg-white/10 p-5 rounded-2xl border border-white/15">
            <div className="w-12 h-12 rounded-xl bg-white/15 flex items-center justify-center text-[#F59E0B] shrink-0">
              <Star className="fill-[#F59E0B] text-[#F59E0B]" size={22} />
            </div>
            <div>
              <span className="text-[10px] text-white/80 font-black uppercase tracking-wider block">Google Business Rating</span>
              <span className="text-lg font-black text-text-inverse">{settings.googleRatingText || '4.9 ★ (500+ Reviews)'}</span>
            </div>
          </div>

          {/* Certifications Badge */}
          <div className="flex items-center gap-4 bg-white/10 p-5 rounded-2xl border border-white/15">
            <div className="w-12 h-12 rounded-xl bg-white/15 flex items-center justify-center text-[#CCFBF1] shrink-0">
              <Award size={22} />
            </div>
            <div>
              <span className="text-[10px] text-white/80 font-black uppercase tracking-wider block">Clinical Standards</span>
              <span className="text-sm font-extrabold text-text-inverse">IAP Certified Specialists</span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">

          {/* Column 1: Brand Info & Certificates */}
          <div className="space-y-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-white p-1 border border-white/30">
                <img src={logoImg} alt="ZK Rehab Sphere" className="w-full h-full object-contain" />
              </div>
              <span className="font-extrabold text-lg text-text-inverse tracking-tight">
                {clinicName}
              </span>
            </div>

            <p className="text-xs leading-relaxed text-white/85 font-medium">
              {settings.footerDescription ||
                "Chandigarh Tricity's leading evidence-based home visit physiotherapy network. Recover from pain, stroke, and knee replacement in your living room comfort."}
            </p>

            <div className="space-y-2 pt-2">
              <span className="text-[10px] text-white/75 font-black uppercase tracking-wider block">Accreditations</span>
              <div className="flex flex-wrap gap-2">
                <span className="px-2.5 py-1 rounded bg-white/10 text-[10px] font-bold text-text-inverse border border-white/15">
                  BPT / MPT Specialists
                </span>
                <span className="px-2.5 py-1 rounded bg-white/10 text-[10px] font-bold text-text-inverse border border-white/15">
                  Certified Neuro-Rehab
                </span>
              </div>
            </div>

            <div className="space-y-2 pt-1">
              <span className="text-[10px] text-white/75 font-black uppercase tracking-wider block">Follow &amp; Connect</span>
              <div className="flex flex-wrap items-center gap-2">
                {socialLinksList.map((social) => (
                  <a
                    key={social.name}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    title={social.name}
                    aria-label={social.name}
                    className="w-9 h-9 rounded-xl bg-white/10 hover:bg-accent-cta border border-white/20 hover:border-accent-cta text-text-inverse flex items-center justify-center transition-all hover:scale-105 shadow-xs"
                  >
                    {social.icon}
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Column 2: Latest Articles Links */}
          <div>
            <h4 className="text-sm font-bold text-text-inverse mb-6 uppercase tracking-wider">Latest Health Articles</h4>
            <ul className="space-y-4 text-xs font-semibold">
              {latestArticles.map((article, idx) => (
                <li key={idx} className="group">
                  <a
                    href={article.link}
                    className="text-white/85 hover:text-text-inverse transition-colors flex items-start gap-2"
                  >
                    <ArrowRight size={12} className="text-[#CCFBF1] shrink-0 mt-0.5" />
                    <span>{article.title}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Instagram Feed Grid */}
          <div>
            <h4 className="text-sm font-bold text-text-inverse mb-6 uppercase tracking-wider">Instagram Feed</h4>
            <div className="grid grid-cols-2 gap-2">
              {instagramFeeds.map((img, idx) => (
                <a
                  key={idx}
                  href={settings.socialLinks?.instagram || 'https://www.instagram.com/zkrehabsphere'}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="relative aspect-square rounded-xl overflow-hidden border border-white/20 group block"
                >
                  <img
                    src={img}
                    alt={`Instagram upload thumbnail ${idx + 1}`}
                    className="w-full h-full object-cover transform scale-100 group-hover:scale-110 transition-transform duration-500"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-slate-900/50 opacity-0 group-hover:opacity-100 transition-all flex items-center justify-center text-[10px] font-black text-white">
                    @zkrehabsphere
                  </div>
                </a>
              ))}
            </div>
          </div>

          {/* Column 4: Newsletter */}
          <div>
            <h4 className="text-sm font-bold text-text-inverse mb-6 uppercase tracking-wider">Newsletter</h4>
            <p className="text-xs text-white/85 mb-4 leading-relaxed font-medium">
              Join 500+ patients in Tricity receiving home recovery tips and guides.
            </p>

            {!subscribed ? (
              <form onSubmit={handleSubscribe} className="space-y-3">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Your email address"
                  className="w-full bg-white/10 border border-white/25 rounded-xl px-4 py-3 text-xs text-text-inverse placeholder:text-white/65 focus:outline-none focus:border-white focus:ring-2 focus:ring-white/25"
                />
                <button
                  type="submit"
                  disabled={subscribing}
                  className="w-full py-3 rounded-xl bg-accent-cta hover:bg-accent-cta-hover disabled:opacity-60 text-accent-cta-text font-extrabold text-xs uppercase tracking-wider transition-all cursor-pointer shadow-md"
                >
                  {subscribing ? 'Subscribing...' : 'Subscribe'}
                </button>
                {subscribeError && (
                  <p className="text-[11px] text-amber-200 font-medium">{subscribeError}</p>
                )}
              </form>
            ) : (
              <div className="flex items-center gap-2 p-3 rounded-xl bg-white/15 border border-white/25 text-text-inverse text-xs font-bold">
                <CheckCircle2 size={16} />
                <span>Thank you for subscribing!</span>
              </div>
            )}
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-white/15 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/80 font-medium">
          <p>&copy; {new Date().getFullYear()} {clinicName}. All rights reserved.</p>
          <div className="flex items-center gap-4">
            <InstallAppButton />
            <a href="#admin" onClick={(e) => { e.preventDefault(); window.location.hash = '#admin'; }} className="hover:text-text-inverse transition-colors">
              Admin Portal
            </a>
            <span>•</span>
            <span className="flex items-center gap-1">
              Built for Chandigarh Tricity with <Heart size={12} className="text-[#CCFBF1] fill-[#CCFBF1]" />
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
};
