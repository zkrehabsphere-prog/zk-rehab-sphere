import React, { useState } from 'react';
import { ArrowRight, CheckCircle2, Heart, Phone, Star, Award } from 'lucide-react';
import { useSiteData } from '../../context/SiteDataContext';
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
                <div key={idx} className="relative aspect-square rounded-xl overflow-hidden border border-white/20 group">
                  <img
                    src={img}
                    alt={`Instagram upload thumbnail ${idx + 1}`}
                    className="w-full h-full object-cover transform scale-100 group-hover:scale-110 transition-transform duration-500"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-slate-900/50 opacity-0 group-hover:opacity-100 transition-all flex items-center justify-center text-[10px] font-black text-white">
                    @zkrehabsphere
                  </div>
                </div>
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
