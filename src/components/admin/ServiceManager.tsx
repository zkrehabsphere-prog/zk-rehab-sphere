import React, { useState } from 'react';
import { Plus, Edit, Trash2, X } from 'lucide-react';
import { useSiteData } from '../../context/SiteDataContext';
import { Service } from '../../types';
import { CloudinaryUploader } from '../ui/CloudinaryUploader';

export const ServiceManager: React.FC = () => {
  const { services, saveService, deleteService } = useSiteData();
  const [editingService, setEditingService] = useState<Partial<Service> | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleEditClick = (service: Service) => {
    setSuccessMsg(null);
    setErrorMsg(null);
    setEditingService({ ...service });
  };

  const handleCreateClick = () => {
    setSuccessMsg(null);
    setErrorMsg(null);
    setEditingService({
      id: `serv-${Date.now()}`,
      title: '',
      shortDesc: '',
      description: '',
      iconName: 'Activity',
      image: '',
      category: 'physiotherapy',
      features: ['Personalized 1-on-1 sessions', 'Certified expert care'],
      gradient: 'from-teal-700 to-teal-600',
      duration: '45–60 Mins',
      recoveryLevel: 5,
    });
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingService || !editingService.title) return;
    setSuccessMsg(null);
    setErrorMsg(null);
    try {
      await saveService(editingService as Service);
      setSuccessMsg('Updated successfully!');
      setTimeout(() => {
        setSuccessMsg(null);
        setEditingService(null);
      }, 1500);
    } catch (err) {
      console.error('Failed to save service:', err);
      setErrorMsg('Unable to save changes. Please try again.');
    }
  };

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-xl font-bold text-text-primary">Services & Treatments Management</h3>
          <p className="text-xs text-text-secondary">Add, edit, or delete primary services, text descriptions, and visual cards.</p>
        </div>

        <button
          onClick={handleCreateClick}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl font-extrabold text-accent-cta-text bg-accent-cta hover:bg-accent-cta-hover transition-all text-xs uppercase tracking-wider cursor-pointer"
        >
          <Plus size={16} /> Add New Service
        </button>
      </div>

      {editingService && (
        <div className="p-8 rounded-3xl bg-bg-surface border border-border-subtle text-text-primary space-y-6 shadow-md">
          <div className="flex items-center justify-between border-b border-border-subtle pb-4">
            <h4 className="text-lg font-bold uppercase tracking-wide">
              {editingService.title ? 'Edit Service details' : 'Create New Service Card'}
            </h4>
            <button onClick={() => setEditingService(null)} className="p-1 rounded-lg text-text-secondary hover:text-text-primary cursor-pointer">
              <X size={18} />
            </button>
          </div>

          <form onSubmit={handleSave} className="space-y-4">
            {successMsg && (
              <div className="flex items-center gap-2 p-3 rounded-xl bg-brand-soft border border-brand-primary/30 text-brand-primary text-xs font-bold">
                <span>✓</span>
                <span>{successMsg}</span>
              </div>
            )}
            {errorMsg && (
              <div className="flex items-center gap-2 p-3 rounded-xl bg-red-50 dark:bg-red-500/10 border border-red-200 dark:border-red-500/30 text-red-700 dark:text-red-300 text-xs font-bold">
                <span>⚠️</span>
                <span>{errorMsg}</span>
              </div>
            )}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold uppercase text-text-secondary mb-1">Service Title</label>
                <input
                  type="text"
                  required
                  value={editingService.title || ''}
                  onChange={(e) => setEditingService({ ...editingService, title: e.target.value })}
                  placeholder="e.g. Pediatric & Geriatric Therapy"
                  className="w-full bg-bg-primary border border-border-subtle rounded-xl px-4 py-2.5 text-xs text-text-primary focus:outline-none focus:border-brand-primary"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase text-text-secondary mb-1">Category</label>
                <select
                  value={editingService.category || 'physiotherapy'}
                  onChange={(e) => setEditingService({ ...editingService, category: e.target.value as any })}
                  className="w-full bg-bg-primary border border-border-subtle rounded-xl px-4 py-2.5 text-xs text-text-primary focus:outline-none focus:border-brand-primary"
                >
                  <option value="physiotherapy">Physiotherapy Care</option>
                  <option value="neurology">Neurological Care</option>
                  <option value="orthopedic">Orthopedic Rehab</option>
                  <option value="wellness">Wellness & Holistic</option>
                  <option value="education">Education & Support</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase text-text-secondary mb-1">Short Description (Sub-heading)</label>
              <input
                type="text"
                required
                value={editingService.shortDesc || ''}
                onChange={(e) => setEditingService({ ...editingService, shortDesc: e.target.value })}
                placeholder="Brief one-line summary..."
                className="w-full bg-bg-primary border border-border-subtle rounded-xl px-4 py-2.5 text-xs text-text-primary focus:outline-none focus:border-brand-primary"
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase text-text-secondary mb-1">Detailed Description</label>
              <textarea
                rows={3}
                required
                value={editingService.description || ''}
                onChange={(e) => setEditingService({ ...editingService, description: e.target.value })}
                placeholder="Comprehensive description of clinical procedure, target patients, and outcomes..."
                className="w-full bg-bg-primary border border-border-subtle rounded-xl p-4 text-xs text-text-primary focus:outline-none focus:border-brand-primary resize-none"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold uppercase text-text-secondary mb-1">Icon Name (Lucide Icon)</label>
                <select
                  value={editingService.iconName || 'Activity'}
                  onChange={(e) => setEditingService({ ...editingService, iconName: e.target.value })}
                  className="w-full bg-bg-primary border border-border-subtle rounded-xl px-4 py-2.5 text-xs text-text-primary focus:outline-none focus:border-brand-primary"
                >
                  <option value="Activity">Activity (Pulse)</option>
                  <option value="Brain">Brain (Neuro)</option>
                  <option value="Bone">Bone (Orthopedic)</option>
                  <option value="Sparkles">Sparkles (Cupping/Hijama)</option>
                  <option value="Zap">Zap (Electrotherapy)</option>
                  <option value="Accessibility">Accessibility (Mobility)</option>
                  <option value="Dumbbell">Dumbbell (Rehab)</option>
                  <option value="Award">Award (Certificates)</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase text-text-secondary mb-1">Background Gradient Class</label>
                <input
                  type="text"
                  required
                  value={editingService.gradient || 'from-teal-700 to-teal-600'}
                  onChange={(e) => setEditingService({ ...editingService, gradient: e.target.value })}
                  placeholder="from-... to-..."
                  className="w-full bg-bg-primary border border-border-subtle rounded-xl px-4 py-2.5 text-xs text-text-primary focus:outline-none focus:border-brand-primary font-mono"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold uppercase text-text-secondary mb-1">Estimated Duration</label>
                <input
                  type="text"
                  value={editingService.duration || '45–60 Mins'}
                  onChange={(e) => setEditingService({ ...editingService, duration: e.target.value })}
                  placeholder="e.g. 6–12 Weeks or 45–60 Mins"
                  className="w-full bg-bg-primary border border-border-subtle rounded-xl px-4 py-2.5 text-xs text-text-primary focus:outline-none focus:border-brand-primary"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase text-text-secondary mb-1">Recovery Rating (1–5)</label>
                <select
                  value={editingService.recoveryLevel ?? 5}
                  onChange={(e) => setEditingService({ ...editingService, recoveryLevel: Number(e.target.value) })}
                  className="w-full bg-bg-primary border border-border-subtle rounded-xl px-4 py-2.5 text-xs text-text-primary focus:outline-none focus:border-brand-primary"
                >
                  <option value={5}>5 Stars</option>
                  <option value={4}>4 Stars</option>
                  <option value={3}>3 Stars</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase text-text-secondary mb-1">Key Features (One per line)</label>
              <textarea
                rows={3}
                value={editingService.features?.join('\n') || ''}
                onChange={(e) => setEditingService({ ...editingService, features: e.target.value.split('\n').filter(Boolean) })}
                placeholder="Feature 1&#10;Feature 2&#10;Feature 3"
                className="w-full bg-bg-primary border border-border-subtle rounded-xl p-4 text-xs text-text-primary focus:outline-none focus:border-brand-primary font-mono"
              />
            </div>

            <CloudinaryUploader
              label="Service Main Visual Photo"
              currentImageUrl={editingService.image}
              folder="zk_rehab_services"
              aspectRatio="aspect-[16/10]"
              onUploadSuccess={(res) => {
                setEditingService({ ...editingService, image: res.imageUrl });
              }}
              onRemove={() => {
                setEditingService({ ...editingService, image: '' });
              }}
            />

            <div className="flex justify-end gap-3 pt-4 border-t border-border-subtle">
              <button
                type="button"
                onClick={() => setEditingService(null)}
                className="px-5 py-2 rounded-xl text-xs font-bold text-text-secondary bg-bg-secondary hover:bg-border-subtle/50 cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-6 py-2 rounded-xl text-xs font-extrabold text-text-inverse bg-brand-primary hover:bg-brand-primary-hover cursor-pointer"
              >
                Save Service Card
              </button>
            </div>
          </form>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {services.map((serv) => (
          <div key={serv.id} className="p-6 rounded-3xl bg-bg-surface border border-border-subtle flex flex-col justify-between hover:border-brand-primary transition-all duration-300 shadow-sm">
            <div className="space-y-4">
              <div className="relative aspect-[16/10] bg-bg-secondary rounded-2xl overflow-hidden border border-border-subtle">
                <img src={serv.image} alt={serv.title} className="w-full h-full object-cover" />
                <div className="absolute top-3 left-3">
                  <span className="px-2.5 py-0.5 rounded-lg bg-bg-surface/95 border border-border-subtle text-[9px] font-black text-brand-primary uppercase tracking-wider">
                    {serv.category}
                  </span>
                </div>
              </div>

              <div>
                <h4 className="font-bold text-text-primary text-base leading-tight">{serv.title}</h4>
                <p className="text-[11px] text-text-secondary font-medium line-clamp-2 mt-1 leading-relaxed">{serv.shortDesc}</p>
              </div>
            </div>

            <div className="pt-4 border-t border-border-subtle mt-4 flex items-center justify-end gap-2">
              <button
                onClick={() => handleEditClick(serv)}
                className="p-2 rounded-xl bg-bg-secondary border border-border-subtle text-brand-primary hover:bg-brand-soft cursor-pointer"
                title="Edit Service Details"
              >
                <Edit size={14} />
              </button>
              <button
                onClick={() => deleteService(serv.id)}
                className="p-2 rounded-xl bg-bg-secondary border border-border-subtle text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-500/10 cursor-pointer"
                title="Delete Service Card"
              >
                <Trash2 size={14} />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
