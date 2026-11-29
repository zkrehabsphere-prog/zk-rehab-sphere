import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Star, User, Phone, Mail, CheckCircle2, Sparkles } from 'lucide-react';
import confetti from 'canvas-confetti';
import { useSiteData } from '../../context/SiteDataContext';

interface SubmitReviewModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const SubmitReviewModal: React.FC<SubmitReviewModalProps> = ({ isOpen, onClose }) => {
  const { submitPublicReview, experts } = useSiteData();
  const [formData, setFormData] = useState({
    patientName: '',
    patientPhone: '',
    patientEmail: '',
    city: 'Chandigarh',
    treatment: 'Orthopedic',
    condition: '',
    rating: 5,
    message: '',
    doctorName: '',
    patientPhoto: '',
  });

  const [hoverRating, setHoverRating] = useState<number | null>(null);
  const [isSubmitted, setIsSubmitted] = useState(false);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await submitPublicReview({
      patientName: formData.patientName,
      patientPhone: formData.patientPhone,
      patientEmail: formData.patientEmail,
      city: formData.city,
      treatment: formData.treatment,
      condition: formData.condition || `${formData.treatment} Patient`,
      rating: formData.rating,
      message: formData.message,
      doctorName: formData.doctorName || 'ZK Medical Specialist',
      patientPhoto: formData.patientPhoto || undefined,
    });
    setIsSubmitted(true);
    confetti({ particleCount: 120, spread: 80, origin: { y: 0.6 } });
  };

  const handleReset = () => {
    setIsSubmitted(false);
    onClose();
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[10000] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-md">
        <motion.div
          initial={{ scale: 0.94, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.94, opacity: 0 }}
          className="relative w-full max-w-xl rounded-3xl bg-bg-surface border border-border-subtle p-8 text-text-primary shadow-2xl overflow-y-auto max-h-[90vh]"
        >
          {/* Close Button */}
          <button
            onClick={onClose}
            aria-label="Close review modal"
            className="absolute top-6 right-6 p-2.5 rounded-full bg-bg-secondary border border-border-subtle text-text-secondary hover:text-brand-primary hover:border-brand-primary transition-all cursor-pointer"
          >
            <X size={20} />
          </button>

          {!isSubmitted ? (
            <div className="space-y-6">
              <div className="space-y-1">
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-brand-soft border border-brand-primary/20 text-brand-primary text-[10px] font-black uppercase tracking-widest">
                  <Sparkles size={12} className="text-brand-primary" />
                  <span>Verified Patient Feedback</span>
                </div>
                <h3 className="text-2xl font-black text-text-primary">Share Your Recovery Experience</h3>
                <p className="text-xs text-text-secondary">Your review helps other Tricity families find trusted home visit physiotherapy care.</p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">

                {/* Rating Selector */}
                <div>
                  <label className="block text-xs font-extrabold uppercase text-text-secondary mb-2">Overall Patient Rating</label>
                  <div className="flex items-center gap-2">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        key={star}
                        type="button"
                        onClick={() => setFormData({ ...formData, rating: star })}
                        onMouseEnter={() => setHoverRating(star)}
                        onMouseLeave={() => setHoverRating(null)}
                        className="p-1 text-[#F59E0B] hover:scale-120 transition-transform cursor-pointer"
                      >
                        <Star
                          size={28}
                          className={(hoverRating !== null ? star <= hoverRating : star <= formData.rating) ? 'fill-[#F59E0B] text-[#F59E0B]' : 'text-border-subtle'}
                        />
                      </button>
                    ))}
                    <span className="ml-2 text-xs font-bold text-brand-primary">
                      {formData.rating} out of 5 Stars
                    </span>
                  </div>
                </div>

                {/* Patient Name & Phone */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold uppercase text-text-secondary mb-1.5">Full Name</label>
                    <div className="relative">
                      <User size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-text-secondary" />
                      <input
                        type="text"
                        required
                        value={formData.patientName}
                        onChange={(e) => setFormData({ ...formData, patientName: e.target.value })}
                        placeholder="e.g. Rajeev Sharma"
                        className="w-full bg-bg-primary border border-border-subtle rounded-xl pl-10 pr-4 py-3 text-sm text-text-primary placeholder:text-text-secondary/70 focus:outline-none focus:border-brand-primary focus:ring-2 focus:ring-brand-primary/20"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase text-text-secondary mb-1.5">Phone Number (For Verification)</label>
                    <div className="relative">
                      <Phone size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-text-secondary" />
                      <input
                        type="tel"
                        required
                        value={formData.patientPhone}
                        onChange={(e) => setFormData({ ...formData, patientPhone: e.target.value })}
                        placeholder="+91 98765 43210"
                        className="w-full bg-bg-primary border border-border-subtle rounded-xl pl-10 pr-4 py-3 text-sm text-text-primary placeholder:text-text-secondary/70 focus:outline-none focus:border-brand-primary focus:ring-2 focus:ring-brand-primary/20"
                      />
                    </div>
                  </div>
                </div>

                {/* Email & City */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold uppercase text-text-secondary mb-1.5">Email Address</label>
                    <div className="relative">
                      <Mail size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-text-secondary" />
                      <input
                        type="email"
                        required
                        value={formData.patientEmail}
                        onChange={(e) => setFormData({ ...formData, patientEmail: e.target.value })}
                        placeholder="rajeev@example.com"
                        className="w-full bg-bg-primary border border-border-subtle rounded-xl pl-10 pr-4 py-3 text-sm text-text-primary placeholder:text-text-secondary/70 focus:outline-none focus:border-brand-primary focus:ring-2 focus:ring-brand-primary/20"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase text-text-secondary mb-1.5">Tricity Location</label>
                    <select
                      value={formData.city}
                      onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                      className="w-full bg-bg-primary border border-border-subtle rounded-xl px-4 py-3 text-sm text-text-primary focus:outline-none focus:border-brand-primary focus:ring-2 focus:ring-brand-primary/20"
                    >
                      <option value="Chandigarh">Chandigarh</option>
                      <option value="Mohali">Mohali</option>
                      <option value="Kharar">Kharar</option>
                    </select>
                  </div>
                </div>

                {/* Treatment Category & Condition */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold uppercase text-text-secondary mb-1.5">Treatment Received</label>
                    <select
                      value={formData.treatment}
                      onChange={(e) => setFormData({ ...formData, treatment: e.target.value })}
                      className="w-full bg-bg-primary border border-border-subtle rounded-xl px-4 py-3 text-sm text-text-primary focus:outline-none focus:border-brand-primary focus:ring-2 focus:ring-brand-primary/20"
                    >
                      <option value="Stroke Rehab">Stroke Rehabilitation</option>
                      <option value="Orthopedic">Orthopedic & TKR Care</option>
                      <option value="Sports Injury">Sports Injury Rehab</option>
                      <option value="Back Pain">Back Pain & Sciatica</option>
                      <option value="Post Surgery">Post-Surgery Mobilization</option>
                      <option value="Hijama">Cupping / Hijama Therapy</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase text-text-secondary mb-1.5">Attending Specialist (Optional)</label>
                    <select
                      value={formData.doctorName}
                      onChange={(e) => setFormData({ ...formData, doctorName: e.target.value })}
                      className="w-full bg-bg-primary border border-border-subtle rounded-xl px-4 py-3 text-sm text-text-primary focus:outline-none focus:border-brand-primary focus:ring-2 focus:ring-brand-primary/20"
                    >
                      <option value="">Any ZK Specialist</option>
                      {experts.map((exp) => (
                        <option key={exp.id} value={exp.name}>
                          {exp.name}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Specific Condition */}
                <div>
                  <label className="block text-xs font-bold uppercase text-text-secondary mb-1.5">Condition Treated (Optional)</label>
                  <input
                    type="text"
                    value={formData.condition}
                    onChange={(e) => setFormData({ ...formData, condition: e.target.value })}
                    placeholder="e.g. Post Knee Replacement, L4-L5 Sciatica"
                    className="w-full bg-bg-primary border border-border-subtle rounded-xl px-4 py-3 text-sm text-text-primary placeholder:text-text-secondary/70 focus:outline-none focus:border-brand-primary focus:ring-2 focus:ring-brand-primary/20"
                  />
                </div>

                {/* Review Message */}
                <div>
                  <label className="block text-xs font-bold uppercase text-text-secondary mb-1.5">Your Patient Review & Story</label>
                  <textarea
                    required
                    rows={4}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Share how ZK Rehab Sphere helped your recovery at home..."
                    className="w-full bg-bg-primary border border-border-subtle rounded-xl px-4 py-3 text-sm text-text-primary placeholder:text-text-secondary/70 focus:outline-none focus:border-brand-primary focus:ring-2 focus:ring-brand-primary/20 resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-4 rounded-2xl font-black text-accent-cta-text bg-accent-cta hover:bg-accent-cta-hover hover:scale-[1.01] transition-all shadow-md text-sm tracking-wider uppercase cursor-pointer"
                >
                  Submit Patient Review for Verification
                </button>
              </form>
            </div>
          ) : (
            <div className="text-center py-8 space-y-4">
              <div className="w-16 h-16 rounded-full bg-brand-soft border border-brand-primary/30 text-brand-primary flex items-center justify-center mx-auto shadow-sm">
                <CheckCircle2 size={36} />
              </div>
              <h3 className="text-2xl font-black text-text-primary">Review Submitted for Verification!</h3>
              <p className="text-sm text-text-secondary leading-relaxed max-w-md mx-auto">
                Thank you <strong className="text-brand-primary">{formData.patientName}</strong>! Your review has been sent to our clinical team. Once verified, it will display publicly on our website with a <strong className="text-brand-primary">✔ Verified Patient</strong> badge.
              </p>
              <button
                onClick={handleReset}
                className="px-8 py-3 rounded-xl font-bold text-text-inverse bg-brand-primary hover:bg-brand-primary-hover transition-colors text-xs uppercase tracking-wider cursor-pointer"
              >
                Done
              </button>
            </div>
          )}
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
