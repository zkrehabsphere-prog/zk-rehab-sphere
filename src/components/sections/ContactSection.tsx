import React, { useState } from 'react';
import { MapPin, Phone, Mail, CheckCircle2, MessageSquare } from 'lucide-react';
import confetti from 'canvas-confetti';
import { useSiteData } from '../../context/SiteDataContext';

export const ContactSection: React.FC = () => {
  const { settings } = useSiteData();
  const [formData, setFormData] = useState({ name: '', email: '', phone: '', message: '' });
  const [isSent, setIsSent] = useState(false);

  const waNum = (settings.whatsapp || '917340820883').replace(/[^0-9]/g, '');

  const getWhatsAppUrl = () => {
    const text = `Hello ZK Rehab Sphere! I submitted a consultation inquiry on your website:

👤 *Patient Name*: ${formData.name}
📞 *Phone*: ${formData.phone}
✉️ *Email*: ${formData.email}
📝 *Message/Query*: ${formData.message}`;

    return `https://wa.me/${waNum}?text=${encodeURIComponent(text)}`;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSent(true);
    confetti({ particleCount: 80, spread: 60, origin: { y: 0.7 } });

    const url = getWhatsAppUrl();
    window.open(url, '_blank');
  };

  return (
    <section id="contact" className="py-24 relative z-10 overflow-hidden bg-bg-secondary">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="inline-block text-xs font-extrabold uppercase tracking-widest text-brand-primary px-4 py-1.5 rounded-full bg-brand-soft border border-brand-primary/20">
            Get In Touch
          </span>
          <h2 className="text-3xl sm:text-5xl font-black text-text-primary tracking-tight">
            Connect With <span className="text-brand-primary">ZK Rehab Sphere</span>
          </h2>
          <p className="text-base text-text-secondary font-medium">
            Reach out for home visit appointments, clinical inquiries, professional collaborations, or patient support.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch max-w-6xl mx-auto">

          {/* Left Column: Contact Cards & Info */}
          <div className="lg:col-span-5 space-y-6 flex flex-col justify-between">
            <div className="space-y-4">
              {/* Coverage Location Card */}
              <div className="p-6 rounded-3xl bg-bg-surface border border-border-subtle flex items-start gap-4 hover:border-brand-primary transition-all shadow-sm">
                <div className="w-12 h-12 rounded-2xl bg-brand-soft text-brand-primary flex items-center justify-center shrink-0 border border-brand-primary/20">
                  <MapPin size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-text-primary text-base">Service Coverage Area</h4>
                  <p className="text-xs text-brand-primary font-bold mt-0.5">Chandigarh Tricity Region</p>
                  <p className="text-xs text-text-secondary mt-1">Chandigarh | Mohali | Kharar</p>
                </div>
              </div>

              {/* Phone Card */}
              <a
                href={`tel:${settings.phone || '+917340820883'}`}
                className="p-6 rounded-3xl bg-bg-surface border border-border-subtle flex items-start gap-4 hover:border-brand-primary transition-all group block shadow-sm"
              >
                <div className="w-12 h-12 rounded-2xl bg-brand-soft text-brand-primary flex items-center justify-center shrink-0 border border-brand-primary/20 group-hover:scale-110 transition-transform">
                  <Phone size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-text-primary text-base">Call / Direct Consultation</h4>
                  <p className="text-sm font-extrabold text-brand-primary mt-0.5">{settings.phone || '+91 7340820883'}</p>
                  <p className="text-xs text-text-secondary mt-1">Available for Home Appointments</p>
                </div>
              </a>

              {/* Email Card */}
              <a
                href={`mailto:${settings.email || 'zkrehabsphere@gmail.com'}`}
                className="p-6 rounded-3xl bg-bg-surface border border-border-subtle flex items-start gap-4 hover:border-brand-primary transition-all group block shadow-sm"
              >
                <div className="w-12 h-12 rounded-2xl bg-brand-soft text-brand-primary flex items-center justify-center shrink-0 border border-brand-primary/20 group-hover:scale-110 transition-transform">
                  <Mail size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-text-primary text-base">Email Enquiries</h4>
                  <p className="text-sm font-bold text-brand-primary mt-0.5">{settings.email || 'zkrehabsphere@gmail.com'}</p>
                  <p className="text-xs text-text-secondary mt-1">Response within 24 hours</p>
                </div>
              </a>
            </div>

            {/* Direct WhatsApp Button */}
            <a
              href={`https://wa.me/${waNum}?text=${encodeURIComponent('Hello ZK Rehab Sphere! I would like to inquire about Home Visit Physiotherapy.')}`}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-4 rounded-2xl bg-[#16A34A] hover:bg-[#15803D] text-white font-extrabold text-sm flex items-center justify-center gap-3 transition-all shadow-md"
            >
              <MessageSquare size={20} className="text-white" />
              <span>Chat Directly on WhatsApp (+91 7340820883)</span>
            </a>
          </div>

          {/* Right Column: Contact Form */}
          <div className="lg:col-span-7">
            <div className="rounded-3xl bg-bg-surface border border-border-subtle p-8 text-text-primary shadow-lg h-full flex flex-col justify-between">
              {!isSent ? (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <h3 className="text-2xl font-black text-text-primary mb-1">Request Consultation or Callback</h3>
                  <p className="text-xs text-brand-primary font-bold mb-6 flex items-center gap-1.5">
                    <MessageSquare size={14} /> Requests automatically open in WhatsApp for quick conversation!
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold uppercase text-text-secondary mb-1.5">Full Name</label>
                      <input
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="John Doe"
                        className="w-full bg-bg-primary border border-border-subtle rounded-xl px-4 py-3 text-sm text-text-primary placeholder:text-text-secondary/70 focus:outline-none focus:border-brand-primary focus:ring-2 focus:ring-brand-primary/20 transition-all"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold uppercase text-text-secondary mb-1.5">Phone Number</label>
                      <input
                        type="tel"
                        required
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        placeholder="+91 98765 43210"
                        className="w-full bg-bg-primary border border-border-subtle rounded-xl px-4 py-3 text-sm text-text-primary placeholder:text-text-secondary/70 focus:outline-none focus:border-brand-primary focus:ring-2 focus:ring-brand-primary/20 transition-all"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase text-text-secondary mb-1.5">Email Address</label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="john@example.com"
                      className="w-full bg-bg-primary border border-border-subtle rounded-xl px-4 py-3 text-sm text-text-primary placeholder:text-text-secondary/70 focus:outline-none focus:border-brand-primary focus:ring-2 focus:ring-brand-primary/20 transition-all"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase text-text-secondary mb-1.5">Your Message / Medical Query</label>
                    <textarea
                      rows={4}
                      required
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="How can ZK Rehab Sphere assist your recovery?"
                      className="w-full bg-bg-primary border border-border-subtle rounded-xl px-4 py-3 text-sm text-text-primary placeholder:text-text-secondary/70 focus:outline-none focus:border-brand-primary focus:ring-2 focus:ring-brand-primary/20 transition-all resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-4 rounded-2xl font-black text-accent-cta-text bg-accent-cta hover:bg-accent-cta-hover hover:scale-[1.01] transition-all shadow-md text-sm flex items-center justify-center gap-2 uppercase tracking-wider cursor-pointer"
                  >
                    <MessageSquare size={18} />
                    <span>Send Inquiry to WhatsApp (+91 7340820883)</span>
                  </button>
                </form>
              ) : (
                <div className="text-center py-12 space-y-4 my-auto">
                  <div className="w-16 h-16 rounded-full bg-brand-soft border border-brand-primary/30 text-brand-primary flex items-center justify-center mx-auto shadow-sm">
                    <CheckCircle2 size={36} />
                  </div>
                  <h3 className="text-2xl font-black text-text-primary">Inquiry Sent to WhatsApp!</h3>
                  <p className="text-sm text-text-secondary max-w-sm mx-auto">
                    Thank you <strong className="text-brand-primary">{formData.name}</strong>. Your message details have been routed to WhatsApp (+91 7340820883).
                  </p>
                  <button
                    onClick={() => {
                      setIsSent(false);
                      setFormData({ name: '', email: '', phone: '', message: '' });
                    }}
                    className="px-6 py-2.5 rounded-xl text-xs font-bold text-brand-primary bg-bg-secondary border border-border-subtle hover:border-brand-primary transition-all cursor-pointer"
                  >
                    Send Another Query
                  </button>
                </div>
              )}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
