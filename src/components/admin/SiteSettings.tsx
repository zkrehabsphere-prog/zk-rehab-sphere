import React, { useEffect, useState } from 'react';
import { Save, CheckCircle2, Plus, Trash2 } from 'lucide-react';
import { useSiteData } from '../../context/SiteDataContext';
import { EquipmentSetting, FAQSetting, SiteSettings, StatSetting, TrustPillarSetting } from '../../types';
import {
  DEFAULT_EQUIPMENTS,
  DEFAULT_FAQS,
  DEFAULT_HERO_TITLES,
  DEFAULT_STATS,
  DEFAULT_TRUST_PILLARS,
} from '../../services/siteDefaults';

type SettingsSectionTab = 'general' | 'heroFounder' | 'sections' | 'faqs' | 'social';

export const SiteSettingsEditor: React.FC = () => {
  const { settings, updateSettings } = useSiteData();
  const [formData, setFormData] = useState<SiteSettings>({ ...settings });
  const [activeSection, setActiveSection] = useState<SettingsSectionTab>('general');
  const [saved, setSaved] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  useEffect(() => {
    if (settings && Object.keys(settings).length > 0) {
      setFormData({ ...settings });
    }
  }, [settings]);

  const currentHeroTitles = formData.heroTitles?.length ? formData.heroTitles : DEFAULT_HERO_TITLES;
  const currentStats: StatSetting[] = formData.heroStats?.length ? formData.heroStats : DEFAULT_STATS;
  const currentTrust: TrustPillarSetting[] = formData.trustPillars?.length ? formData.trustPillars : DEFAULT_TRUST_PILLARS;
  const currentEquipments: EquipmentSetting[] = formData.equipments?.length ? formData.equipments : DEFAULT_EQUIPMENTS;
  const currentFaqs: FAQSetting[] = formData.faqs?.length ? formData.faqs : DEFAULT_FAQS;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaved(false);
    setErrorMsg(null);
    try {
      await updateSettings(formData);
      setSaved(true);
      setTimeout(() => setSaved(false), 3000);
    } catch (err) {
      console.error('Failed to update settings:', err);
      setErrorMsg('Unable to save changes. Please verify your admin sign-in and try again.');
    }
  };

  const updateStat = (idx: number, patch: Partial<StatSetting>) => {
    const next = currentStats.map((item, i) => (i === idx ? { ...item, ...patch } : item));
    setFormData({ ...formData, heroStats: next });
  };

  const updateTrust = (idx: number, patch: Partial<TrustPillarSetting>) => {
    const next = currentTrust.map((item, i) => (i === idx ? { ...item, ...patch } : item));
    setFormData({ ...formData, trustPillars: next });
  };

  const updateEquipment = (idx: number, patch: Partial<EquipmentSetting>) => {
    const next = currentEquipments.map((item, i) => (i === idx ? { ...item, ...patch } : item));
    setFormData({ ...formData, equipments: next });
  };

  const updateFaq = (idx: number, patch: Partial<FAQSetting>) => {
    const next = currentFaqs.map((item, i) => (i === idx ? { ...item, ...patch } : item));
    setFormData({ ...formData, faqs: next });
  };

  const addFaq = () => {
    setFormData({
      ...formData,
      faqs: [{ q: 'New Question', a: 'Detailed clinical answer...' }, ...currentFaqs],
    });
  };

  const removeFaq = (idx: number) => {
    setFormData({
      ...formData,
      faqs: currentFaqs.filter((_, i) => i !== idx),
    });
  };

  const inputClass =
    'w-full bg-bg-primary border border-border-subtle rounded-xl px-4 py-2.5 text-xs text-text-primary focus:outline-none focus:border-brand-primary';
  const labelClass = 'block text-xs font-bold uppercase text-text-secondary mb-1';

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h3 className="text-xl font-bold text-text-primary">Complete Website Content & Settings</h3>
          <p className="text-xs text-text-secondary">
            Live edit contact info, hero headlines, founder bio, stats, trust cards, equipment, FAQs, and social links.
          </p>
        </div>
      </div>

      {/* Sub-navigation Tabs */}
      <div className="flex flex-wrap gap-2">
        {[
          { id: 'general', label: 'Clinic & Contact' },
          { id: 'heroFounder', label: 'Hero, Founder & Banners' },
          { id: 'sections', label: 'Stats, Trust & Equipment' },
          { id: 'faqs', label: `FAQs (${currentFaqs.length})` },
          { id: 'social', label: 'Social & SEO' },
        ].map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setActiveSection(tab.id as SettingsSectionTab)}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
              activeSection === tab.id
                ? 'bg-brand-primary text-text-inverse shadow-sm'
                : 'bg-bg-surface border border-border-subtle text-text-secondary hover:border-brand-primary hover:text-brand-primary'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <form onSubmit={handleSubmit} className="p-6 sm:p-8 rounded-3xl bg-bg-surface border border-border-subtle text-text-primary space-y-6 shadow-sm">
        {saved && (
          <div className="flex items-center gap-2 p-3 rounded-xl bg-brand-soft border border-brand-primary/30 text-brand-primary text-xs font-bold">
            <CheckCircle2 size={16} />
            <span>All website settings saved to Firestore! Public website updated live.</span>
          </div>
        )}

        {errorMsg && (
          <div className="flex items-center gap-2 p-3 rounded-xl bg-red-50 dark:bg-red-500/10 border border-red-200 dark:border-red-500/30 text-red-700 dark:text-red-300 text-xs font-bold">
            <span>⚠️</span>
            <span>{errorMsg}</span>
          </div>
        )}

        {activeSection === 'general' && (
          <div className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className={labelClass}>Clinic Name</label>
                <input
                  type="text"
                  value={formData.clinicName || ''}
                  onChange={(e) => setFormData({ ...formData, clinicName: e.target.value })}
                  className={inputClass}
                />
              </div>

              <div>
                <label className={labelClass}>Phone Number</label>
                <input
                  type="text"
                  value={formData.phone || ''}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className={inputClass}
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className={labelClass}>WhatsApp Number</label>
                <input
                  type="text"
                  value={formData.whatsapp || formData.phone || ''}
                  onChange={(e) => setFormData({ ...formData, whatsapp: e.target.value })}
                  className={inputClass}
                />
              </div>

              <div>
                <label className={labelClass}>Email Address</label>
                <input
                  type="email"
                  value={formData.email || ''}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className={inputClass}
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className={labelClass}>Service Coverage Address</label>
                <input
                  type="text"
                  value={formData.address || ''}
                  onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                  className={inputClass}
                />
              </div>

              <div>
                <label className={labelClass}>Opening Hours</label>
                <input
                  type="text"
                  value={formData.openingHours || ''}
                  onChange={(e) => setFormData({ ...formData, openingHours: e.target.value })}
                  className={inputClass}
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className={labelClass}>Cities / Areas Covered (comma separated)</label>
                <input
                  type="text"
                  value={(formData.areasCovered || ['Chandigarh', 'Mohali', 'Kharar']).join(', ')}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      areasCovered: e.target.value.split(',').map((s) => s.trim()).filter(Boolean),
                    })
                  }
                  className={inputClass}
                />
              </div>

              <div>
                <label className={labelClass}>Google Rating Summary Badge</label>
                <input
                  type="text"
                  value={formData.googleRatingText || '4.9 ★ (500+ Reviews)'}
                  onChange={(e) => setFormData({ ...formData, googleRatingText: e.target.value })}
                  className={inputClass}
                />
              </div>
            </div>
          </div>
        )}

        {activeSection === 'heroFounder' && (
          <div className="space-y-5">
            <div>
              <label className={labelClass}>Hero Rotating Headlines (one per line)</label>
              <textarea
                rows={4}
                value={currentHeroTitles.join('\n')}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    heroTitles: e.target.value.split('\n').filter((line) => line.trim().length > 0),
                  })
                }
                className={`${inputClass} font-medium`}
              />
            </div>

            <div>
              <label className={labelClass}>Hero Subtitle</label>
              <textarea
                rows={2}
                value={formData.heroSubtitle || ''}
                onChange={(e) => setFormData({ ...formData, heroSubtitle: e.target.value })}
                className={`${inputClass} resize-none`}
              />
            </div>

            <div className="pt-4 border-t border-border-subtle space-y-4">
              <h4 className="text-xs font-extrabold uppercase tracking-wider text-brand-primary">Founder Section</h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className={labelClass}>Founder Name</label>
                  <input
                    type="text"
                    value={formData.founderName || 'Sajid Khan'}
                    onChange={(e) => setFormData({ ...formData, founderName: e.target.value })}
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className={labelClass}>Founder Title</label>
                  <input
                    type="text"
                    value={formData.founderTitle || 'Founder & Director'}
                    onChange={(e) => setFormData({ ...formData, founderTitle: e.target.value })}
                    className={inputClass}
                  />
                </div>
              </div>
              <div>
                <label className={labelClass}>Founder Bio</label>
                <textarea
                  rows={3}
                  value={formData.founderBio || ''}
                  onChange={(e) => setFormData({ ...formData, founderBio: e.target.value })}
                  className={inputClass}
                />
              </div>
            </div>

            <div className="pt-4 border-t border-border-subtle space-y-4">
              <h4 className="text-xs font-extrabold uppercase tracking-wider text-brand-primary">Emergency Banner & Footer</h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className={labelClass}>Emergency Banner Headline</label>
                  <input
                    type="text"
                    value={formData.emergencyHeadline || 'Need Urgent Home Physiotherapy?'}
                    onChange={(e) => setFormData({ ...formData, emergencyHeadline: e.target.value })}
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className={labelClass}>Emergency Banner Subtitle</label>
                  <input
                    type="text"
                    value={
                      formData.emergencySubtitle ||
                      'Immediate response & certified therapist deployment within 60 minutes across Chandigarh Tricity.'
                    }
                    onChange={(e) => setFormData({ ...formData, emergencySubtitle: e.target.value })}
                    className={inputClass}
                  />
                </div>
              </div>
              <div>
                <label className={labelClass}>Footer About Description</label>
                <textarea
                  rows={2}
                  value={
                    formData.footerDescription ||
                    "Chandigarh Tricity's leading evidence-based home visit physiotherapy network. Recover from pain, stroke, and knee replacement in your living room comfort."
                  }
                  onChange={(e) => setFormData({ ...formData, footerDescription: e.target.value })}
                  className={inputClass}
                />
              </div>
            </div>
          </div>
        )}

        {activeSection === 'sections' && (
          <div className="space-y-6">
            <div className="space-y-3">
              <h4 className="text-xs font-extrabold uppercase tracking-wider text-brand-primary">Homepage Statistics (4 Cards)</h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {currentStats.map((stat, idx) => (
                  <div key={idx} className="p-4 rounded-2xl bg-bg-secondary border border-border-subtle space-y-2.5">
                    <div className="grid grid-cols-2 gap-2">
                      <div>
                        <label className="block text-[10px] font-bold uppercase text-text-secondary mb-1">Number</label>
                        <input
                          type="number"
                          step="0.1"
                          value={stat.value}
                          onChange={(e) => updateStat(idx, { value: Number(e.target.value) })}
                          className={inputClass}
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] font-bold uppercase text-text-secondary mb-1">Suffix</label>
                        <input
                          type="text"
                          value={stat.suffix}
                          onChange={(e) => updateStat(idx, { suffix: e.target.value })}
                          className={inputClass}
                        />
                      </div>
                    </div>
                    <div>
                      <label className="block text-[10px] font-bold uppercase text-text-secondary mb-1">Label</label>
                      <input
                        type="text"
                        value={stat.label}
                        onChange={(e) => updateStat(idx, { label: e.target.value })}
                        className={inputClass}
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-bold uppercase text-text-secondary mb-1">Subtitle</label>
                      <input
                        type="text"
                        value={stat.sub}
                        onChange={(e) => updateStat(idx, { sub: e.target.value })}
                        className={inputClass}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-4 border-t border-border-subtle space-y-3">
              <h4 className="text-xs font-extrabold uppercase tracking-wider text-brand-primary">Why Choose ZK Rehab Sphere (4 Trust Cards)</h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {currentTrust.map((card, idx) => (
                  <div key={card.id || idx} className="p-4 rounded-2xl bg-bg-secondary border border-border-subtle space-y-2.5">
                    <div>
                      <label className="block text-[10px] font-bold uppercase text-text-secondary mb-1">Badge</label>
                      <input
                        type="text"
                        value={card.badge}
                        onChange={(e) => updateTrust(idx, { badge: e.target.value })}
                        className={inputClass}
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-bold uppercase text-text-secondary mb-1">Title</label>
                      <input
                        type="text"
                        value={card.title}
                        onChange={(e) => updateTrust(idx, { title: e.target.value })}
                        className={inputClass}
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-bold uppercase text-text-secondary mb-1">Description</label>
                      <textarea
                        rows={2}
                        value={card.description}
                        onChange={(e) => updateTrust(idx, { description: e.target.value })}
                        className={inputClass}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-4 border-t border-border-subtle space-y-3">
              <h4 className="text-xs font-extrabold uppercase tracking-wider text-brand-primary">Portable Equipment (4 Cards)</h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {currentEquipments.map((eq, idx) => (
                  <div key={idx} className="p-4 rounded-2xl bg-bg-secondary border border-border-subtle space-y-2.5">
                    <div className="grid grid-cols-2 gap-2">
                      <div>
                        <label className="block text-[10px] font-bold uppercase text-text-secondary mb-1">Badge</label>
                        <input
                          type="text"
                          value={eq.badge}
                          onChange={(e) => updateEquipment(idx, { badge: e.target.value })}
                          className={inputClass}
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] font-bold uppercase text-text-secondary mb-1">Title</label>
                        <input
                          type="text"
                          value={eq.title}
                          onChange={(e) => updateEquipment(idx, { title: e.target.value })}
                          className={inputClass}
                        />
                      </div>
                    </div>
                    <div>
                      <label className="block text-[10px] font-bold uppercase text-text-secondary mb-1">Description</label>
                      <textarea
                        rows={2}
                        value={eq.desc}
                        onChange={(e) => updateEquipment(idx, { desc: e.target.value })}
                        className={inputClass}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {activeSection === 'faqs' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h4 className="text-xs font-extrabold uppercase tracking-wider text-brand-primary">Frequently Asked Questions</h4>
              <button
                type="button"
                onClick={addFaq}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-brand-soft border border-brand-primary/30 text-brand-primary text-xs font-bold cursor-pointer hover:bg-brand-primary hover:text-text-inverse transition-colors"
              >
                <Plus size={14} /> Add FAQ
              </button>
            </div>

            <div className="space-y-3 max-h-[520px] overflow-y-auto pr-1">
              {currentFaqs.map((item, idx) => (
                <div key={idx} className="p-4 rounded-2xl bg-bg-secondary border border-border-subtle space-y-2.5">
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex-1">
                      <label className="block text-[10px] font-bold uppercase text-text-secondary mb-1">Question #{idx + 1}</label>
                      <input
                        type="text"
                        value={item.q}
                        onChange={(e) => updateFaq(idx, { q: e.target.value })}
                        className={inputClass}
                      />
                    </div>
                    <button
                      type="button"
                      onClick={() => removeFaq(idx)}
                      className="mt-5 p-2 rounded-lg text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-500/10 cursor-pointer"
                      title="Delete FAQ"
                    >
                      <Trash2 size={15} />
                    </button>
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold uppercase text-text-secondary mb-1">Answer</label>
                    <textarea
                      rows={2}
                      value={item.a}
                      onChange={(e) => updateFaq(idx, { a: e.target.value })}
                      className={inputClass}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeSection === 'social' && (
          <div className="space-y-6">
            <div className="space-y-4">
              <h4 className="text-xs font-extrabold uppercase tracking-wider text-brand-primary">Social Media Links</h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[10px] font-bold uppercase text-text-secondary mb-1">Facebook URL</label>
                  <input
                    type="text"
                    value={formData.socialLinks?.facebook || ''}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        socialLinks: { ...formData.socialLinks, facebook: e.target.value },
                      })
                    }
                    className={inputClass}
                  />
                </div>

                <div>
                  <label className="block text-[10px] font-bold uppercase text-text-secondary mb-1">Instagram URL</label>
                  <input
                    type="text"
                    value={formData.socialLinks?.instagram || ''}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        socialLinks: { ...formData.socialLinks, instagram: e.target.value },
                      })
                    }
                    className={inputClass}
                  />
                </div>

                <div>
                  <label className="block text-[10px] font-bold uppercase text-text-secondary mb-1">LinkedIn URL</label>
                  <input
                    type="text"
                    value={formData.socialLinks?.linkedin || ''}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        socialLinks: { ...formData.socialLinks, linkedin: e.target.value },
                      })
                    }
                    className={inputClass}
                  />
                </div>

                <div>
                  <label className="block text-[10px] font-bold uppercase text-text-secondary mb-1">YouTube URL</label>
                  <input
                    type="text"
                    value={formData.socialLinks?.youtube || ''}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        socialLinks: { ...formData.socialLinks, youtube: e.target.value },
                      })
                    }
                    className={inputClass}
                  />
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-border-subtle space-y-4">
              <h4 className="text-xs font-extrabold uppercase tracking-wider text-brand-primary">SEO Metadata</h4>
              <div>
                <label className={labelClass}>Meta Title</label>
                <input
                  type="text"
                  value={formData.metaTitle || ''}
                  onChange={(e) => setFormData({ ...formData, metaTitle: e.target.value })}
                  className={inputClass}
                />
              </div>
              <div>
                <label className={labelClass}>Meta Description</label>
                <textarea
                  rows={2}
                  value={formData.metaDescription || ''}
                  onChange={(e) => setFormData({ ...formData, metaDescription: e.target.value })}
                  className={inputClass}
                />
              </div>
            </div>
          </div>
        )}

        <div className="pt-4 border-t border-border-subtle flex justify-end">
          <button
            type="submit"
            className="inline-flex items-center gap-2 px-8 py-3.5 rounded-xl font-extrabold text-accent-cta-text bg-accent-cta hover:bg-accent-cta-hover transition-all shadow-md text-xs uppercase tracking-wider cursor-pointer"
          >
            <Save size={16} /> Save All Settings
          </button>
        </div>
      </form>
    </div>
  );
};
