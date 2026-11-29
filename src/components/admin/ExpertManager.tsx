import React, { useState } from 'react';
import { Plus, Edit, Trash2, X } from 'lucide-react';
import { useSiteData } from '../../context/SiteDataContext';
import { Expert } from '../../types';
import { CloudinaryUploader } from '../ui/CloudinaryUploader';

export const ExpertManager: React.FC = () => {
  const { experts, saveExpert, deleteExpert } = useSiteData();
  const [editingExpert, setEditingExpert] = useState<Partial<Expert> | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleEditClick = (expert: Expert) => {
    setSuccessMsg(null);
    setErrorMsg(null);
    setEditingExpert({ ...expert });
  };

  const handleCreateClick = () => {
    setSuccessMsg(null);
    setErrorMsg(null);
    setEditingExpert({
      id: `exp-${Date.now()}`,
      name: '',
      role: 'Physiotherapy Specialist',
      qualification: 'BPT',
      experienceYears: 5,
      rating: 4.9,
      reviewsCount: 50,
      specializations: ['Stroke Rehabilitation', 'Post-Op Rehab'],
      biography: '',
      availability: 'Mon - Sat',
      location: 'Chandigarh & Mohali',
      image: '',
    });
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingExpert || !editingExpert.name) return;
    setSuccessMsg(null);
    setErrorMsg(null);
    try {
      await saveExpert(editingExpert as Expert);
      setSuccessMsg('Updated successfully!');
      setTimeout(() => {
        setSuccessMsg(null);
        setEditingExpert(null);
      }, 1500);
    } catch (err) {
      console.error('Failed to save expert:', err);
      setErrorMsg('Unable to save changes. Please try again.');
    }
  };

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-xl font-bold text-text-primary">Doctors & Specialists Management</h3>
          <p className="text-xs text-text-secondary">Add, edit, or delete expert profiles visible on the public site.</p>
        </div>

        <button
          onClick={handleCreateClick}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl font-extrabold text-accent-cta-text bg-accent-cta hover:bg-accent-cta-hover transition-all text-xs cursor-pointer"
        >
          <Plus size={16} /> Add New Doctor
        </button>
      </div>

      {editingExpert && (
        <div className="p-8 rounded-3xl bg-bg-surface border border-border-subtle text-text-primary space-y-6 shadow-md">
          <div className="flex items-center justify-between border-b border-border-subtle pb-4">
            <h4 className="text-lg font-bold">{editingExpert.id ? 'Edit Doctor Profile' : 'New Doctor Profile'}</h4>
            <button onClick={() => setEditingExpert(null)} className="p-1 rounded-lg text-text-secondary hover:text-text-primary cursor-pointer">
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
                <label className="block text-xs font-bold uppercase text-text-secondary mb-1">Doctor Name</label>
                <input
                  type="text"
                  required
                  value={editingExpert.name || ''}
                  onChange={(e) => setEditingExpert({ ...editingExpert, name: e.target.value })}
                  placeholder="Dr. John Doe"
                  className="w-full bg-bg-primary border border-border-subtle rounded-xl px-4 py-2.5 text-xs text-text-primary focus:outline-none focus:border-brand-primary"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase text-text-secondary mb-1">Role / Title</label>
                <input
                  type="text"
                  required
                  value={editingExpert.role || ''}
                  onChange={(e) => setEditingExpert({ ...editingExpert, role: e.target.value })}
                  placeholder="Senior Physiotherapist"
                  className="w-full bg-bg-primary border border-border-subtle rounded-xl px-4 py-2.5 text-xs text-text-primary focus:outline-none focus:border-brand-primary"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs font-bold uppercase text-text-secondary mb-1">Qualifications</label>
                <input
                  type="text"
                  value={editingExpert.qualification || ''}
                  onChange={(e) => setEditingExpert({ ...editingExpert, qualification: e.target.value })}
                  className="w-full bg-bg-primary border border-border-subtle rounded-xl px-4 py-2.5 text-xs text-text-primary focus:outline-none focus:border-brand-primary"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase text-text-secondary mb-1">Experience Years</label>
                <input
                  type="number"
                  value={editingExpert.experienceYears || 5}
                  onChange={(e) => setEditingExpert({ ...editingExpert, experienceYears: parseInt(e.target.value) || 0 })}
                  className="w-full bg-bg-primary border border-border-subtle rounded-xl px-4 py-2.5 text-xs text-text-primary focus:outline-none focus:border-brand-primary"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase text-text-secondary mb-1">Coverage Location</label>
                <input
                  type="text"
                  value={editingExpert.location || ''}
                  onChange={(e) => setEditingExpert({ ...editingExpert, location: e.target.value })}
                  className="w-full bg-bg-primary border border-border-subtle rounded-xl px-4 py-2.5 text-xs text-text-primary focus:outline-none focus:border-brand-primary"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase text-text-secondary mb-1">Specializations (Comma separated)</label>
              <input
                type="text"
                value={editingExpert.specializations?.join(', ') || ''}
                onChange={(e) =>
                  setEditingExpert({
                    ...editingExpert,
                    specializations: e.target.value.split(',').map((s) => s.trim()),
                  })
                }
                className="w-full bg-bg-primary border border-border-subtle rounded-xl px-4 py-2.5 text-xs text-text-primary focus:outline-none focus:border-brand-primary"
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase text-text-secondary mb-1">Biography</label>
              <textarea
                rows={3}
                value={editingExpert.biography || ''}
                onChange={(e) => setEditingExpert({ ...editingExpert, biography: e.target.value })}
                className="w-full bg-bg-primary border border-border-subtle rounded-xl px-4 py-2.5 text-xs text-text-primary focus:outline-none focus:border-brand-primary resize-none"
              />
            </div>

            <CloudinaryUploader
              label="Doctor Profile Photo (Cloudinary Hosted)"
              currentImageUrl={editingExpert.image}
              folder="zk_rehab_experts"
              aspectRatio="aspect-[4/3]"
              onUploadSuccess={(res) => {
                setEditingExpert({ ...editingExpert, image: res.imageUrl });
              }}
              onRemove={() => {
                setEditingExpert({ ...editingExpert, image: '' });
              }}
            />

            <div className="flex justify-end gap-3 pt-4 border-t border-border-subtle">
              <button
                type="button"
                onClick={() => setEditingExpert(null)}
                className="px-5 py-2 rounded-xl text-xs font-bold text-text-secondary bg-bg-secondary hover:bg-border-subtle/50 cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-6 py-2 rounded-xl text-xs font-extrabold text-text-inverse bg-brand-primary hover:bg-brand-primary-hover cursor-pointer"
              >
                Save Doctor Profile
              </button>
            </div>
          </form>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {experts.map((doc) => (
          <div key={doc.id} className="p-6 rounded-3xl bg-bg-surface border border-border-subtle flex flex-col justify-between shadow-sm">
            <div className="flex items-center gap-4 mb-4">
              <img src={doc.image} alt={doc.name} className="w-14 h-14 rounded-2xl object-cover border border-brand-primary/25" />
              <div>
                <h4 className="font-bold text-text-primary text-base">{doc.name}</h4>
                <p className="text-xs text-brand-primary font-semibold">{doc.role}</p>
                <p className="text-[10px] text-text-secondary">{doc.qualification}</p>
              </div>
            </div>

            <div className="pt-4 border-t border-border-subtle flex items-center justify-between">
              <span className="text-[10px] text-text-secondary">{doc.experienceYears}+ Yrs Experience</span>
              <div className="flex gap-2">
                <button
                  onClick={() => handleEditClick(doc)}
                  className="p-2 rounded-xl bg-bg-secondary border border-border-subtle text-brand-primary hover:bg-brand-soft cursor-pointer"
                >
                  <Edit size={14} />
                </button>
                <button
                  onClick={() => deleteExpert(doc.id)}
                  className="p-2 rounded-xl bg-bg-secondary border border-border-subtle text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-500/10 cursor-pointer"
                >
                  <Trash2 size={14} />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
