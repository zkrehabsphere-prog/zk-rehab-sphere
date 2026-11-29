import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import {
  Building2, Users, Calendar, ArrowRight, ShieldCheck,
  MapPin, Award, CheckCircle2, Sparkles, Dumbbell,
  QrCode, Share2, Check
} from 'lucide-react';
// @ts-ignore
import { collaborationsAPI, campaignsAPI, enquiriesAPI } from '../api/axios';
// @ts-ignore
import SEO from '../components/SEO';
import physioGymImg from '../assets/physio-gym.png';
// @ts-ignore
import { resolveImageUrl } from '../utils/imageUtils';

const ORG_TYPES = [
  'Gym',
  'Sports Academy',
  'Fitness Center',
  'Running Club',
  'Sports Club',
  'School',
  'College',
  'Corporate',
  'Other'
];

const COLLAB_SERVICES = [
  'Free Physiotherapy Assessment',
  'Sports Injury Screening',
  'Movement Assessment',
  'Posture Assessment',
  'Injury Prevention',
  'Sports Performance',
  'Physiotherapy Consultation',
  'Recovery Program',
  'Workshop',
  'Awareness Camp',
  'Other'
];

interface EnquiryFormState {
  organizationName: string;
  organizationType: string;
  contactPerson: string;
  phone: string;
  email: string;
  city: string;
  memberCount: string;
  interestedServices: string[];
  preferredDate: string;
  message: string;
}

const Collaborations: React.FC = () => {
  const formRef = useRef<HTMLDivElement>(null);
  const campsRef = useRef<HTMLDivElement>(null);

  const [collaborations, setCollaborations] = useState<any[]>([]);
  const [campaigns, setCampaigns] = useState<any[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  const [enquiryForm, setEnquiryForm] = useState<EnquiryFormState>({
    organizationName: '',
    organizationType: '',
    contactPerson: '',
    phone: '',
    email: '',
    city: '',
    memberCount: '',
    interestedServices: [],
    preferredDate: '',
    message: ''
  });
  const [submitting, setSubmitting] = useState<boolean>(false);
  const [submitSuccess, setSubmitSuccess] = useState<boolean>(false);
  const [errorMsg, setErrorMsg] = useState<string>('');
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [qrModalUrl, setQrModalUrl] = useState<string | null>(null);
  const [qrModalTitle, setQrModalTitle] = useState<string>('');

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [collabRes, campRes] = await Promise.all([
          collaborationsAPI.getAll(),
          campaignsAPI.getAll()
        ]);
        const activeCollabs = (collabRes.data.collaborations || []).filter(
          (c: any) => !c.status || c.status.toLowerCase() !== 'inactive'
        );
        setCollaborations(activeCollabs);
        setCampaigns(campRes.data.campaigns || []);
      } catch (err) {
        console.error('Error fetching collaborations data:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const handleServiceToggle = (service: string) => {
    setEnquiryForm(prev => {
      const services = prev.interestedServices.includes(service)
        ? prev.interestedServices.filter(s => s !== service)
        : [...prev.interestedServices, service];
      return { ...prev, interestedServices: services };
    });
  };

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!enquiryForm.organizationName || !enquiryForm.organizationType || !enquiryForm.contactPerson || !enquiryForm.phone) {
      setErrorMsg('Please fill in all required fields (*).');
      return;
    }
    setSubmitting(true);
    setErrorMsg('');
    try {
      try {
        await enquiriesAPI.create({
          ...enquiryForm,
          memberCount: enquiryForm.memberCount ? Number(enquiryForm.memberCount) : null
        });
      } catch (dbErr) {
        console.warn('Database write failed, proceeding to WhatsApp redirect:', dbErr);
      }

      const message = `*ZK RehabSphere - New Partnership Enquiry*
---------------------------------------------
*Organization:* ${enquiryForm.organizationName}
*Type:* ${enquiryForm.organizationType}
*Contact Person:* ${enquiryForm.contactPerson}
*Phone:* ${enquiryForm.phone}
*Email:* ${enquiryForm.email || 'N/A'}
*City:* ${enquiryForm.city || 'N/A'}
*Members:* ${enquiryForm.memberCount || 'N/A'}
*Interested Services:* ${(enquiryForm.interestedServices || []).join(', ')}
*Preferred Date:* ${enquiryForm.preferredDate || 'N/A'}
*Message:* ${enquiryForm.message || 'None'}
---------------------------------------------
We would like to collaborate with ZK RehabSphere.`;

      const whatsappUrl = `https://wa.me/917340820883?text=${encodeURIComponent(message)}`;
      window.open(whatsappUrl, '_blank');

      setSubmitSuccess(true);
      setEnquiryForm({
        organizationName: '',
        organizationType: '',
        contactPerson: '',
        phone: '',
        email: '',
        city: '',
        memberCount: '',
        interestedServices: [],
        preferredDate: '',
        message: ''
      });
    } catch (err) {
      setErrorMsg('Failed to submit enquiry. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  const scrollToSection = (elementRef: React.RefObject<HTMLDivElement | null>) => {
    elementRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleRegisterRedirect = (campId: string) => {
    window.location.hash = `#assessment?campaign=${campId}`;
  };

  const handleVenueRedirect = (venueId: string) => {
    window.location.hash = `#assessment?venue=${venueId}`;
  };

  const handleShareLink = (url: string, id: string) => {
    navigator.clipboard.writeText(url);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <div className="w-full bg-bg-primary text-text-primary min-h-screen">
      <SEO
        title="Gym & Academy Collaborations - ZK RehabSphere"
        description="Explore collaborations between ZK RehabSphere and premium Chandigarh Tricity fitness centers, schools, and academies. Free diagnostic assessments."
      />

      {/* HERO SECTION */}
      <section className="relative pt-24 pb-8 md:pb-12 overflow-hidden flex items-center justify-center bg-bg-secondary">
        <div className="container mx-auto px-4 max-w-7xl relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-6"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-brand-soft border border-brand-primary/20 text-brand-primary text-sm font-bold tracking-wider uppercase">
              <Sparkles size={14} /> Partner With ZK RehabSphere
            </div>
            <h1 className="text-4xl md:text-6xl font-black tracking-tight leading-tight text-text-primary">
              Better Movement.<br />
              <span className="text-brand-primary">Better Performance.</span><br />
              Better Recovery.
            </h1>
            <p className="text-text-secondary text-lg md:text-xl leading-relaxed max-w-lg font-medium">
              We collaborate with gyms, sports academies, and active communities to provide professional physiotherapy, injury prevention screenings, and advanced movement assessment programs directly to your venue.
            </p>
            <div className="flex flex-wrap gap-4 pt-4">
              <button
                onClick={() => scrollToSection(formRef)}
                className="px-8 py-4 bg-accent-cta hover:bg-accent-cta-hover text-accent-cta-text font-bold rounded-xl shadow-md transform hover:-translate-y-0.5 transition-all flex items-center gap-2 cursor-pointer"
              >
                Partner With Us <ArrowRight size={18} />
              </button>
              <button
                onClick={() => scrollToSection(campsRef)}
                className="px-8 py-4 bg-bg-surface hover:bg-brand-soft text-brand-primary border-2 border-brand-primary/35 font-semibold rounded-xl transition-all cursor-pointer"
              >
                Explore Assessment Camps
              </button>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative lg:h-[480px] rounded-3xl overflow-hidden border border-border-subtle shadow-xl flex items-center justify-center bg-slate-900"
          >
            <img
              src={physioGymImg}
              alt="Physiotherapy Gym Screening"
              className="absolute inset-0 w-full h-full object-cover opacity-55"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-900/50 to-slate-900/30"></div>
            <div className="relative z-10 p-8 text-center text-white space-y-4 max-w-sm">
              <div className="w-16 h-16 bg-brand-primary text-text-inverse rounded-full flex items-center justify-center mx-auto border border-white/25 shadow-lg">
                <Dumbbell size={32} />
              </div>
              <h3 className="text-xl font-bold text-white">On-Site Injury Screenings</h3>
              <p className="text-slate-100 text-sm">
                Advanced diagnostic tools, orthopedic tests, and movement profiling conducted live at partner fitness facilities.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* WHY WE COLLABORATE SECTION */}
      <section className="py-10 md:py-14 border-y border-border-subtle bg-bg-primary relative">
        <div className="container mx-auto px-4 max-w-7xl">
          <div className="text-center max-w-3xl mx-auto mb-8 md:mb-10 space-y-3">
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-text-primary">Why Partner With Us?</h2>
            <p className="text-text-secondary text-base md:text-lg font-medium">
              Add diagnostic excellence to your facility. We help gyms, athletic academies, and fitness centers elevate member retention, prevent training injuries, and provide premium clinical value.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="p-8 bg-bg-surface border border-border-subtle rounded-2xl relative overflow-hidden group hover:border-brand-primary transition-all shadow-sm">
              <div className="w-12 h-12 bg-brand-soft text-brand-primary rounded-xl flex items-center justify-center mb-6">
                <Award size={24} />
              </div>
              <h3 className="text-xl font-bold mb-3 text-text-primary">Ethical Clinical Expertise</h3>
              <p className="text-text-secondary text-sm leading-relaxed">
                Provide members access to verified physiotherapy practitioners specializing in sports biomechanics, pain management, and athletic performance recovery.
              </p>
            </div>

            <div className="p-8 bg-bg-surface border border-border-subtle rounded-2xl relative overflow-hidden group hover:border-brand-primary transition-all shadow-sm">
              <div className="w-12 h-12 bg-brand-soft text-brand-primary rounded-xl flex items-center justify-center mb-6">
                <Users size={24} />
              </div>
              <h3 className="text-xl font-bold mb-3 text-text-primary">Injury Risk Reductions</h3>
              <p className="text-text-secondary text-sm leading-relaxed">
                Screen members for joint instabilities, muscular imbalances, or mobility restrictions before they develop into training setbacks or heavy tears.
              </p>
            </div>

            <div className="p-8 bg-bg-surface border border-border-subtle rounded-2xl relative overflow-hidden group hover:border-brand-primary transition-all shadow-sm">
              <div className="w-12 h-12 bg-brand-soft text-brand-primary rounded-xl flex items-center justify-center mb-6">
                <ShieldCheck size={24} />
              </div>
              <h3 className="text-xl font-bold mb-3 text-text-primary">Premium Added Value</h3>
              <p className="text-text-secondary text-sm leading-relaxed">
                Host customized clinical workshops and movement camps. Position your establishment as a health-first performance hub in your region.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* HOW IT WORKS SECTION */}
      <section className="py-10 md:py-14 bg-bg-secondary">
        <div className="container mx-auto px-4 max-w-7xl">
          <div className="text-center max-w-3xl mx-auto mb-8 md:mb-10 space-y-3">
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-text-primary">How It Works</h2>
            <p className="text-text-secondary text-base font-medium">
              Getting registered and receiving your professional biomechanical assessment is direct and painless.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 relative">
            <div className="space-y-4 p-6 bg-bg-surface border border-border-subtle rounded-2xl shadow-xs">
              <div className="text-4xl font-black text-brand-primary">01</div>
              <h3 className="text-lg font-bold text-text-primary">Choose Your Venue</h3>
              <p className="text-text-secondary text-xs">
                Select your preferred neighborhood gym or upcoming camp location from the live list.
              </p>
            </div>

            <div className="space-y-4 p-6 bg-bg-surface border border-border-subtle rounded-2xl shadow-xs">
              <div className="text-4xl font-black text-brand-primary">02</div>
              <h3 className="text-lg font-bold text-text-primary">Register for Assessment</h3>
              <p className="text-text-secondary text-xs">
                Complete our secure assessment intake form online in under two minutes to reserve your time slot.
              </p>
            </div>

            <div className="space-y-4 p-6 bg-bg-surface border border-border-subtle rounded-2xl shadow-xs">
              <div className="text-4xl font-black text-brand-primary">03</div>
              <h3 className="text-lg font-bold text-text-primary">Visit the Camp</h3>
              <p className="text-text-secondary text-xs">
                Present your Unique Registration ID to the check-in desk at the scheduled date and venue.
              </p>
            </div>

            <div className="space-y-4 p-6 bg-bg-surface border border-border-subtle rounded-2xl shadow-xs">
              <div className="text-4xl font-black text-brand-primary">04</div>
              <h3 className="text-lg font-bold text-text-primary">Get Movement Profile</h3>
              <p className="text-text-secondary text-xs">
                Receive hands-on clinical evaluation, joint mobility report, and injury risk feedback.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ACTIVE PARTNERS & UPCOMING CAMPS */}
      <section ref={campsRef} className="py-10 md:py-14 bg-bg-primary border-t border-border-subtle">
        <div className="container mx-auto px-4 max-w-7xl">
          <div className="text-center max-w-3xl mx-auto mb-8 md:mb-10 space-y-3">
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-text-primary">Active Partners & Upcoming Camps</h2>
            <p className="text-text-secondary font-medium">
              Browse current partners and register for live clinical screening slots near you.
            </p>
          </div>

          {loading ? (
            <div className="flex justify-center py-20">
              <div className="w-10 h-10 border-4 border-brand-primary border-t-transparent rounded-full animate-spin"></div>
            </div>
          ) : collaborations.length === 0 ? (
            <div className="text-center py-16 bg-bg-secondary rounded-2xl border border-dashed border-border-subtle">
              <p className="text-text-secondary font-medium">No active collaborations listed publicly at this moment.</p>
              <button
                onClick={() => scrollToSection(formRef)}
                className="mt-4 px-6 py-2.5 bg-accent-cta hover:bg-accent-cta-hover text-accent-cta-text font-bold rounded-lg text-sm cursor-pointer"
              >
                Inquire to Host a Camp
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {collaborations.map((partner) => {
                const partnerCampaigns = campaigns.filter(
                  c => c.collaborationId === partner._id && c.registrationOpen
                );

                return (
                  <div key={partner._id} className="group relative overflow-hidden bg-bg-surface border border-border-subtle hover:border-brand-primary rounded-3xl p-6 flex flex-col justify-between shadow-sm hover:shadow-xl transition-all duration-300">
                    <div className="absolute top-0 left-0 right-0 h-[3px] bg-brand-primary transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />
                    <div>
                      <div className="flex items-center gap-4 mb-6">
                        <div className="w-14 h-14 bg-bg-secondary rounded-2xl flex items-center justify-center border border-border-subtle shrink-0 overflow-hidden">
                          {partner.logo ? (
                            <img src={resolveImageUrl(partner.logo)} alt={partner.name} className="w-full h-full object-cover" />
                          ) : (
                            <Building2 size={24} className="text-brand-primary" />
                          )}
                        </div>
                        <div>
                          <span className="text-[10px] font-bold text-brand-primary bg-brand-soft px-2.5 py-0.5 rounded-full tracking-wider uppercase">
                            {partner.type}
                          </span>
                          <h3 className="text-lg font-bold text-text-primary mt-1 leading-snug">{partner.name}</h3>
                        </div>
                      </div>

                      <p className="text-text-secondary text-sm leading-relaxed mb-6 line-clamp-3">
                        {partner.description || `Proudly partnering with ${partner.name} to deliver clinical assessment support and injury screenings.`}
                      </p>

                      <div className="flex items-start gap-2.5 text-text-secondary text-xs mb-6">
                        <MapPin size={16} className="text-brand-primary shrink-0 mt-0.5" />
                        <span>{partner.address ? `${partner.address}, ` : ''}{partner.city}, {partner.state}</span>
                      </div>

                      {partner.servicesOffered && Array.isArray(partner.servicesOffered) && partner.servicesOffered.length > 0 && (
                        <div className="mb-8">
                          <p className="text-[10px] font-bold text-text-secondary uppercase tracking-widest mb-3">Collaboration Services</p>
                          <div className="flex flex-wrap gap-1.5">
                            {partner.servicesOffered.slice(0, 3).map((svc: string) => (
                              <span key={svc} className="text-[10px] font-semibold bg-bg-secondary border border-border-subtle text-text-primary px-2 py-0.5 rounded-md">
                                {svc}
                              </span>
                            ))}
                            {partner.servicesOffered.length > 3 && (
                              <span className="text-[10px] text-text-secondary px-1 py-0.5 font-bold">
                                +{partner.servicesOffered.length - 3} more
                              </span>
                            )}
                          </div>
                        </div>
                      )}
                    </div>

                    <div className="pt-6 border-t border-border-subtle space-y-4">
                      {partnerCampaigns.length > 0 && (
                        <div className="bg-bg-secondary border border-brand-primary/20 rounded-2xl p-4">
                          <span className="text-[10px] font-black text-brand-primary uppercase tracking-wider block mb-1">
                            Upcoming: FREE ASSESSMENT CAMP
                          </span>
                          <div className="flex items-center gap-2 text-xs font-bold text-text-primary">
                            <Calendar size={13} className="text-brand-primary" />
                            <span>{(() => {
                              const dateVal = partnerCampaigns[0].date;
                              if (!dateVal) return 'Date TBA';
                              let d: Date;
                              if (typeof dateVal === 'string' || typeof dateVal === 'number') {
                                d = new Date(dateVal);
                              } else if (dateVal && typeof dateVal === 'object' && 'seconds' in dateVal) {
                                d = new Date((dateVal as any).seconds * 1000);
                              } else {
                                return 'Date TBA';
                              }
                              return isNaN(d.getTime()) ? 'Date TBA' : d.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });
                            })()}</span>
                          </div>
                        </div>
                      )}

                      {(() => {
                        const targetId = partnerCampaigns.length > 0 ? partnerCampaigns[0]._id : partner._id;
                        const registerUrl = partnerCampaigns.length > 0
                          ? `${window.location.origin}/#assessment?campaign=${targetId}`
                          : `${window.location.origin}/#assessment?venue=${targetId}`;

                        return (
                          <div className="space-y-2">
                            {partnerCampaigns.length > 0 ? (
                              <button
                                onClick={() => handleRegisterRedirect(partnerCampaigns[0]._id)}
                                className="w-full py-3 bg-accent-cta hover:bg-accent-cta-hover text-accent-cta-text font-bold rounded-xl text-xs tracking-wider uppercase transition-all shadow-sm cursor-pointer flex items-center justify-center gap-1.5"
                              >
                                <span>Register for Free Assessment</span>
                              </button>
                            ) : (
                              <button
                                onClick={() => handleVenueRedirect(partner._id)}
                                className="w-full py-3 bg-accent-cta hover:bg-accent-cta-hover text-accent-cta-text font-bold rounded-xl text-xs transition-all shadow-sm cursor-pointer flex items-center justify-center gap-1.5"
                              >
                                <span>Book Free Appointment</span>
                              </button>
                            )}

                            <div className="grid grid-cols-2 gap-2">
                              <button
                                onClick={() => {
                                  setQrModalUrl(registerUrl);
                                  setQrModalTitle(partner.name);
                                }}
                                className="flex items-center justify-center gap-1.5 py-2.5 bg-bg-secondary hover:bg-brand-soft border border-border-subtle rounded-xl text-[10px] font-bold text-text-primary hover:text-brand-primary transition-all cursor-pointer"
                                title="Scan to register"
                              >
                                <QrCode size={13} className="text-brand-primary" />
                                <span>Scan QR</span>
                              </button>

                              <button
                                onClick={() => handleShareLink(registerUrl, targetId)}
                                className="flex items-center justify-center gap-1.5 py-2.5 bg-bg-secondary hover:bg-brand-soft border border-border-subtle rounded-xl text-[10px] font-bold text-text-primary hover:text-brand-primary transition-all cursor-pointer"
                                title="Copy registration link"
                              >
                                {copiedId === targetId ? (
                                  <>
                                    <Check size={13} className="text-brand-primary" />
                                    <span className="text-brand-primary font-extrabold">Copied!</span>
                                  </>
                                ) : (
                                  <>
                                    <Share2 size={13} className="text-brand-primary" />
                                    <span>Share URL</span>
                                  </>
                                )}
                              </button>
                            </div>
                          </div>
                        );
                      })()}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* PARTNER WITH US CTA */}
      <section ref={formRef} className="py-10 md:py-14 bg-bg-secondary relative overflow-hidden">
        <div className="container mx-auto px-4 max-w-4xl relative z-10">
          <div className="text-center max-w-2xl mx-auto mb-8 md:mb-10 space-y-3">
            <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight text-text-primary">Want to Collaborate?</h2>
            <p className="text-text-secondary text-sm font-medium">
              Bring professional physiotherapy diagnostic support, postural screenings, and injury preventative assessments directly to your athletic venue.
            </p>
          </div>

          <div className="bg-bg-surface border border-border-subtle p-8 md:p-12 rounded-3xl shadow-lg">
            {submitSuccess ? (
              <div className="text-center py-12 space-y-6">
                <div className="w-16 h-16 bg-brand-soft text-brand-primary rounded-full flex items-center justify-center mx-auto border border-brand-primary/30">
                  <CheckCircle2 size={40} />
                </div>
                <h3 className="text-2xl font-bold text-text-primary">Enquiry Received Successfully!</h3>
                <p className="text-text-secondary text-sm max-w-md mx-auto">
                  Thank you for showing interest in partnering with ZK RehabSphere. Our clinical coordination team will review your requirements and reach out to you shortly.
                </p>
                <button
                  onClick={() => setSubmitSuccess(false)}
                  className="px-6 py-2.5 bg-bg-secondary hover:bg-brand-soft text-brand-primary border border-border-subtle rounded-xl text-xs font-semibold transition-all cursor-pointer"
                >
                  Submit Another Enquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleFormSubmit} className="space-y-6">
                {errorMsg && (
                  <p className="bg-red-50 dark:bg-red-500/10 border border-red-200 dark:border-red-500/30 text-red-700 dark:text-red-300 p-4 rounded-xl text-xs font-bold text-center">
                    {errorMsg}
                  </p>
                )}

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-text-secondary mb-2">
                      Organization Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={enquiryForm.organizationName}
                      onChange={e => setEnquiryForm({...enquiryForm, organizationName: e.target.value})}
                      placeholder="e.g. The Platinum Gym"
                      className="w-full bg-bg-primary border border-border-subtle focus:border-brand-primary focus:ring-2 focus:ring-brand-primary/20 rounded-xl px-4 py-3 text-sm text-text-primary placeholder:text-text-secondary/70 outline-none transition-all"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-text-secondary mb-2">
                      Organization Type *
                    </label>
                    <select
                      required
                      value={enquiryForm.organizationType}
                      onChange={e => setEnquiryForm({...enquiryForm, organizationType: e.target.value})}
                      className="w-full bg-bg-primary border border-border-subtle focus:border-brand-primary focus:ring-2 focus:ring-brand-primary/20 rounded-xl px-4 py-3 text-sm text-text-primary outline-none transition-all"
                    >
                      <option value="">Select Type</option>
                      {ORG_TYPES.map(type => (
                        <option key={type} value={type}>{type}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-text-secondary mb-2">
                      Contact Person *
                    </label>
                    <input
                      type="text"
                      required
                      value={enquiryForm.contactPerson}
                      onChange={e => setEnquiryForm({...enquiryForm, contactPerson: e.target.value})}
                      placeholder="Full Name"
                      className="w-full bg-bg-primary border border-border-subtle focus:border-brand-primary focus:ring-2 focus:ring-brand-primary/20 rounded-xl px-4 py-3 text-sm text-text-primary placeholder:text-text-secondary/70 outline-none transition-all"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-text-secondary mb-2">
                      Phone Number *
                    </label>
                    <input
                      type="tel"
                      required
                      value={enquiryForm.phone}
                      onChange={e => setEnquiryForm({...enquiryForm, phone: e.target.value})}
                      placeholder="10-digit number"
                      className="w-full bg-bg-primary border border-border-subtle focus:border-brand-primary focus:ring-2 focus:ring-brand-primary/20 rounded-xl px-4 py-3 text-sm text-text-primary placeholder:text-text-secondary/70 outline-none transition-all"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-text-secondary mb-2">
                      Email Address
                    </label>
                    <input
                      type="email"
                      value={enquiryForm.email}
                      onChange={e => setEnquiryForm({...enquiryForm, email: e.target.value})}
                      placeholder="Optional"
                      className="w-full bg-bg-primary border border-border-subtle focus:border-brand-primary focus:ring-2 focus:ring-brand-primary/20 rounded-xl px-4 py-3 text-sm text-text-primary placeholder:text-text-secondary/70 outline-none transition-all"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-text-secondary mb-2">
                      City
                    </label>
                    <input
                      type="text"
                      value={enquiryForm.city}
                      onChange={e => setEnquiryForm({...enquiryForm, city: e.target.value})}
                      placeholder="e.g. Chandigarh"
                      className="w-full bg-bg-primary border border-border-subtle focus:border-brand-primary focus:ring-2 focus:ring-brand-primary/20 rounded-xl px-4 py-3 text-sm text-text-primary placeholder:text-text-secondary/70 outline-none transition-all"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-text-secondary mb-2">
                      Number of Members / Athletes
                    </label>
                    <input
                      type="number"
                      value={enquiryForm.memberCount}
                      onChange={e => setEnquiryForm({...enquiryForm, memberCount: e.target.value})}
                      placeholder="e.g. 250"
                      className="w-full bg-bg-primary border border-border-subtle focus:border-brand-primary focus:ring-2 focus:ring-brand-primary/20 rounded-xl px-4 py-3 text-sm text-text-primary placeholder:text-text-secondary/70 outline-none transition-all"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-text-secondary mb-3">
                    Interested Services
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 bg-bg-secondary p-5 rounded-2xl border border-border-subtle">
                    {COLLAB_SERVICES.map(svc => {
                      const checked = enquiryForm.interestedServices.includes(svc);
                      return (
                        <button
                          type="button"
                          key={svc}
                          onClick={() => handleServiceToggle(svc)}
                          className={`flex items-center gap-3 px-3 py-2.5 rounded-lg border text-left text-xs font-semibold transition-all cursor-pointer ${
                            checked
                              ? 'bg-brand-soft border-brand-primary text-brand-primary'
                              : 'bg-bg-surface border-border-subtle text-text-secondary hover:border-brand-primary/50'
                          }`}
                        >
                          <div className={`w-4 h-4 rounded border flex items-center justify-center shrink-0 ${
                            checked ? 'border-brand-primary bg-brand-primary text-text-inverse' : 'border-border-subtle bg-bg-primary'
                          }`}>
                            {checked && <CheckCircle2 size={12} className="stroke-[3]" />}
                          </div>
                          <span>{svc}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-text-secondary mb-2">
                      Preferred Collaboration Date
                    </label>
                    <input
                      type="date"
                      value={enquiryForm.preferredDate}
                      onChange={e => setEnquiryForm({...enquiryForm, preferredDate: e.target.value})}
                      className="w-full bg-bg-primary border border-border-subtle focus:border-brand-primary focus:ring-2 focus:ring-brand-primary/20 rounded-xl px-4 py-3 text-sm text-text-primary outline-none transition-all"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-text-secondary mb-2">
                    Message / Special Requests
                  </label>
                  <textarea
                    rows={4}
                    value={enquiryForm.message}
                    onChange={e => setEnquiryForm({...enquiryForm, message: e.target.value})}
                    placeholder="Brief details about your target event..."
                    className="w-full bg-bg-primary border border-border-subtle focus:border-brand-primary focus:ring-2 focus:ring-brand-primary/20 rounded-xl px-4 py-3 text-sm text-text-primary placeholder:text-text-secondary/70 outline-none transition-all min-h-[100px]"
                  />
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full py-4 bg-accent-cta hover:bg-accent-cta-hover disabled:opacity-50 text-accent-cta-text font-black tracking-wider uppercase rounded-xl transition-all shadow-md cursor-pointer"
                >
                  {submitting ? 'Submitting Enquiry...' : 'Start a Collaboration'}
                </button>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* QR Code Modal Overlay */}
      {qrModalUrl && (
        <div
          className="fixed inset-0 z-[20000] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-md"
          onClick={() => setQrModalUrl(null)}
        >
          <div
            className="w-full max-w-sm rounded-3xl bg-bg-surface border border-border-subtle p-6 space-y-6 text-center shadow-2xl relative"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setQrModalUrl(null)}
              className="absolute top-4 right-4 w-8 h-8 flex items-center justify-center rounded-xl bg-bg-secondary border border-border-subtle text-text-secondary hover:text-brand-primary transition-all cursor-pointer text-xs font-bold"
            >
              ✕
            </button>

            <div className="space-y-1">
              <span className="text-[9px] font-black uppercase tracking-widest text-brand-primary">
                Scan to Register
              </span>
              <h3 className="text-lg font-bold text-text-primary leading-tight">
                {qrModalTitle}
              </h3>
            </div>

            <div className="w-48 h-48 bg-white p-3 rounded-2xl mx-auto flex items-center justify-center shadow-inner border border-border-subtle">
              <img
                src={`https://api.qrserver.com/v1/create-qr-code/?size=180x180&data=${encodeURIComponent(qrModalUrl)}`}
                alt="Registration QR Code"
                className="w-full h-full object-contain"
              />
            </div>

            <p className="text-xs text-text-secondary leading-relaxed max-w-xs mx-auto">
              Scan this QR code with your smartphone camera to quickly load the registration form and secure your time slot.
            </p>

            <button
              onClick={() => setQrModalUrl(null)}
              className="w-full py-2.5 bg-brand-primary hover:bg-brand-primary-hover text-xs font-bold text-text-inverse rounded-xl transition-all cursor-pointer"
            >
              Done
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Collaborations;
