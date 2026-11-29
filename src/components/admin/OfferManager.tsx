import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Plus, Trash2, Edit3, Save, ToggleLeft, ToggleRight, Gift, Calendar, AlertCircle } from 'lucide-react';
import { useSiteData } from '../../context/SiteDataContext';
import { Offer } from '../../types';

export const OfferManager: React.FC = () => {
  const { offers, saveOffer, deleteOffer } = useSiteData();
  const [isEditing, setIsEditing] = useState(false);
  const [currentOffer, setCurrentOffer] = useState<Partial<Offer>>({
    id: '',
    title: '',
    description: '',
    isActive: true,
  });

  const [formError, setFormError] = useState('');

  const handleOpenNewForm = () => {
    setCurrentOffer({
      id: `offer-${Date.now()}`,
      title: '',
      description: '',
      isActive: true,
    });
    setIsEditing(true);
    setFormError('');
  };

  const handleOpenEditForm = (offer: Offer) => {
    setCurrentOffer({ ...offer });
    setIsEditing(true);
    setFormError('');
  };

  const handleFormChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setCurrentOffer((prev) => ({ ...prev, [name]: value }));
  };

  const handleToggleActive = async (offer: Offer) => {
    const updatedOffer = { ...offer, isActive: !offer.isActive };

    if (updatedOffer.isActive) {
      for (const o of offers) {
        if (o.id !== offer.id && o.isActive) {
          await saveOffer({ ...o, isActive: false });
        }
      }
    }

    await saveOffer(updatedOffer);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentOffer.title?.trim() || !currentOffer.description?.trim()) {
      setFormError('Please fill in both title and description.');
      return;
    }

    const offerToSave: Offer = {
      id: currentOffer.id || `offer-${Date.now()}`,
      title: currentOffer.title.trim(),
      description: currentOffer.description.trim(),
      isActive: currentOffer.isActive ?? true,
      createdAt: currentOffer.createdAt || new Date().toISOString(),
    };

    if (offerToSave.isActive) {
      for (const o of offers) {
        if (o.id !== offerToSave.id && o.isActive) {
          await saveOffer({ ...o, isActive: false });
        }
      }
    }

    await saveOffer(offerToSave);
    setIsEditing(false);
  };

  const handleDelete = async (id: string) => {
    if (window.confirm('Are you sure you want to delete this offer? The banner UI will adjust automatically.')) {
      await deleteOffer(id);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <span className="text-[10px] font-extrabold uppercase tracking-widest text-brand-primary">
            Promotions Management
          </span>
          <h2 className="text-xl font-black text-text-primary">Interactive Offers</h2>
        </div>
        {!isEditing && (
          <button
            onClick={handleOpenNewForm}
            className="flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-accent-cta hover:bg-accent-cta-hover text-accent-cta-text text-xs font-black shadow-sm transition-all cursor-pointer"
          >
            <Plus size={16} className="stroke-[2.5]" />
            <span>Create Offer</span>
          </button>
        )}
      </div>

      {isEditing ? (
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          className="rounded-3xl bg-bg-surface border border-border-subtle p-6 space-y-6 shadow-md"
        >
          <div>
            <h3 className="text-sm font-bold text-text-primary uppercase tracking-wider">
              {currentOffer.createdAt ? 'Edit Offer Detail' : 'New Offer Setup'}
            </h3>
            <p className="text-[11px] text-text-secondary">
              Set details for the announcement ticker displayed under the main site navigation.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-extrabold uppercase text-text-secondary mb-1">
                Offer Title / Headline (Vibrant & Short)
              </label>
              <input
                type="text"
                name="title"
                value={currentOffer.title || ''}
                onChange={handleFormChange}
                placeholder="e.g. Get 15 Min Free On-Call Consultation!"
                className="w-full bg-bg-primary border border-border-subtle rounded-xl px-4 py-3 text-sm text-text-primary focus:outline-none focus:border-brand-primary"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-extrabold uppercase text-text-secondary mb-1">
                Detailed Description (Displayed on larger screens)
              </label>
              <textarea
                name="description"
                value={currentOffer.description || ''}
                onChange={handleFormChange}
                placeholder="e.g. Schedule a call with lead specialist Sajid Khan to get answers to your spinal or stroke recovery questions."
                rows={3}
                className="w-full bg-bg-primary border border-border-subtle rounded-xl px-4 py-3 text-sm text-text-primary focus:outline-none focus:border-brand-primary"
                required
              />
            </div>

            <div className="flex items-center gap-3 pt-2">
              <button
                type="button"
                onClick={() =>
                  setCurrentOffer((prev) => ({ ...prev, isActive: !prev.isActive }))
                }
                className="text-text-secondary hover:text-text-primary flex items-center gap-2 text-xs font-bold cursor-pointer"
              >
                {currentOffer.isActive ? (
                  <ToggleRight size={28} className="text-brand-primary" />
                ) : (
                  <ToggleLeft size={28} className="text-text-secondary" />
                )}
                <span>Display on Website immediately</span>
              </button>
            </div>

            {formError && (
              <div className="flex items-center gap-2 p-3.5 rounded-xl bg-red-50 dark:bg-red-500/10 border border-red-200 dark:border-red-500/30 text-red-700 dark:text-red-300 text-xs font-semibold">
                <AlertCircle size={16} />
                <span>{formError}</span>
              </div>
            )}

            <div className="flex items-center gap-3 pt-4 border-t border-border-subtle">
              <button
                type="submit"
                className="flex items-center gap-1.5 px-5 py-3 rounded-xl bg-brand-primary hover:bg-brand-primary-hover text-text-inverse text-xs font-black shadow-sm transition-all cursor-pointer"
              >
                <Save size={16} className="stroke-[2.5]" />
                <span>Save Promotion</span>
              </button>
              <button
                type="button"
                onClick={() => setIsEditing(false)}
                className="px-5 py-3 rounded-xl bg-bg-secondary border border-border-subtle text-xs font-bold text-text-secondary hover:text-text-primary cursor-pointer"
              >
                Cancel
              </button>
            </div>
          </form>
        </motion.div>
      ) : (
        <div className="grid gap-4">
          {offers && offers.length > 0 ? (
            offers.map((offer) => (
              <motion.div
                key={offer.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className={`p-6 rounded-3xl bg-bg-surface border transition-all shadow-sm ${
                  offer.isActive
                    ? 'border-brand-primary'
                    : 'border-border-subtle'
                }`}
              >
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <div
                        className={`p-1.5 rounded-lg border ${
                          offer.isActive
                            ? 'bg-brand-soft border-brand-primary/30 text-brand-primary'
                            : 'bg-bg-secondary border-border-subtle text-text-secondary'
                        }`}
                      >
                        <Gift size={16} />
                      </div>
                      <h4 className="font-bold text-text-primary text-sm">{offer.title}</h4>
                      {offer.isActive && (
                        <span className="text-[9px] font-black uppercase bg-brand-soft text-brand-primary border border-brand-primary/30 px-2 py-0.5 rounded-md">
                          Live Banner
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-text-secondary pl-8">{offer.description}</p>
                    <div className="flex items-center gap-1 text-[10px] text-text-secondary pl-8">
                      <Calendar size={12} />
                      <span>
                        Created: {new Date(offer.createdAt).toLocaleDateString()}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 self-end sm:self-center">
                    <button
                      onClick={() => handleToggleActive(offer)}
                      className={`px-3 py-1.5 rounded-xl border text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer ${
                        offer.isActive
                          ? 'bg-brand-soft border-brand-primary/30 text-brand-primary'
                          : 'bg-bg-secondary border-border-subtle text-text-secondary hover:text-text-primary'
                      }`}
                      title={offer.isActive ? 'Deactivate banner' : 'Activate banner'}
                    >
                      {offer.isActive ? 'Active' : 'Inactive'}
                    </button>
                    <button
                      onClick={() => handleOpenEditForm(offer)}
                      className="p-2 rounded-xl bg-bg-secondary border border-border-subtle text-text-secondary hover:text-brand-primary transition-all cursor-pointer"
                      title="Edit offer details"
                    >
                      <Edit3 size={15} />
                    </button>
                    <button
                      onClick={() => handleDelete(offer.id)}
                      className="p-2 rounded-xl bg-bg-secondary border border-border-subtle text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-500/10 transition-all cursor-pointer"
                      title="Delete offer"
                    >
                      <Trash2 size={15} />
                    </button>
                  </div>
                </div>
              </motion.div>
            ))
          ) : (
            <div className="p-8 rounded-3xl bg-bg-surface border border-border-subtle text-center space-y-2 shadow-sm">
              <Gift className="mx-auto text-text-secondary" size={32} />
              <h4 className="font-extrabold text-text-primary text-sm">No Offers Active</h4>
              <p className="text-xs text-text-secondary max-w-sm mx-auto">
                Create a special offer to run below the navigation bar. You can add, edit, or toggle displays on-the-fly.
              </p>
              <button
                onClick={handleOpenNewForm}
                className="mt-2 inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-accent-cta hover:bg-accent-cta-hover text-accent-cta-text text-xs font-black shadow-sm cursor-pointer"
              >
                <Plus size={14} className="stroke-[2.5]" />
                <span>Create One Now</span>
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
