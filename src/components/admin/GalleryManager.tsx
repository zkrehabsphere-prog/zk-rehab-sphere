import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Plus, Trash2, Edit2 } from 'lucide-react';
import { useSiteData } from '../../context/SiteDataContext';
import { GalleryItem } from '../../types';
import { CloudinaryUploader } from '../ui/CloudinaryUploader';

export const GalleryManager: React.FC = () => {
  const { gallery, saveGalleryItem, deleteGalleryItem } = useSiteData();
  const [editingItem, setEditingItem] = useState<GalleryItem | null>(null);
  const [isFormOpen, setIsFormOpen] = useState(false);

  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('Neurological Care');
  const [image, setImage] = useState('');
  const [beforeImage, setBeforeImage] = useState('');
  const [afterImage, setAfterImage] = useState('');
  const [caption, setCaption] = useState('');
  const [location, setLocation] = useState('Chandigarh');

  const categories = ['Neurological Care', 'Orthopedic Rehab', 'Spine Care', 'Advanced Equipment'];
  const locations = ['Chandigarh', 'Mohali', 'Kharar'];

  const handleOpenAdd = () => {
    setEditingItem(null);
    setTitle('');
    setCategory('Neurological Care');
    setImage('');
    setBeforeImage('');
    setAfterImage('');
    setCaption('');
    setLocation('Chandigarh');
    setIsFormOpen(true);
  };

  const handleOpenEdit = (item: GalleryItem) => {
    setEditingItem(item);
    setTitle(item.title);
    setCategory(item.category);
    setImage(item.image);
    setBeforeImage(item.beforeImage || '');
    setAfterImage(item.afterImage || '');
    setCaption(item.caption);
    setLocation(item.location);
    setIsFormOpen(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !image || !caption) return;

    const newItem: GalleryItem = {
      id: editingItem ? editingItem.id : `gal-${Date.now()}`,
      title,
      category,
      image,
      caption,
      location,
      ...(beforeImage && afterImage ? { beforeImage, afterImage } : {})
    };

    await saveGalleryItem(newItem);
    setIsFormOpen(false);
    setEditingItem(null);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-black text-text-primary">Manage Patient Recovery Gallery</h2>
          <p className="text-xs text-text-secondary">Add, edit, or delete real home session photographs showing recovery progress.</p>
        </div>
        <button
          onClick={handleOpenAdd}
          className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-accent-cta hover:bg-accent-cta-hover text-accent-cta-text font-black text-xs uppercase tracking-wider transition-all cursor-pointer"
        >
          <Plus size={16} />
          <span>Add Photo Card</span>
        </button>
      </div>

      {isFormOpen && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="p-6 rounded-3xl bg-bg-surface border border-border-subtle space-y-4 shadow-md"
        >
          <h3 className="text-sm font-bold text-text-primary uppercase tracking-wider">
            {editingItem ? 'Edit Photo Card' : 'Add New Photo Card'}
          </h3>
          <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="md:col-span-2">
              <label className="block text-[10px] font-bold uppercase text-text-secondary mb-1">Session Title</label>
              <input
                type="text"
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Stroke Rehabilitation Home Session"
                className="w-full bg-bg-primary border border-border-subtle rounded-xl px-4 py-2.5 text-xs text-text-primary focus:outline-none focus:border-brand-primary"
              />
            </div>

            <div>
              <label className="block text-[10px] font-bold uppercase text-text-secondary mb-1">Category</label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full bg-bg-primary border border-border-subtle rounded-xl px-4 py-2.5 text-xs text-text-primary focus:outline-none focus:border-brand-primary"
              >
                {categories.map((cat) => (
                  <option key={cat} value={cat}>{cat}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-[10px] font-bold uppercase text-text-secondary mb-1">Location</label>
              <select
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                className="w-full bg-bg-primary border border-border-subtle rounded-xl px-4 py-2.5 text-xs text-text-primary focus:outline-none focus:border-brand-primary"
              >
                {locations.map((loc) => (
                  <option key={loc} value={loc}>{loc}</option>
                ))}
              </select>
            </div>

            <div className="md:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-4 items-end border-t border-border-subtle pt-4">
              <div>
                <label className="block text-[10px] font-bold uppercase text-text-secondary mb-1">Main Image URL</label>
                <input
                  type="url"
                  required
                  value={image}
                  onChange={(e) => setImage(e.target.value)}
                  placeholder="https://images.unsplash.com/photo-..."
                  className="w-full bg-bg-primary border border-border-subtle rounded-xl px-4 py-2.5 text-xs text-text-primary focus:outline-none focus:border-brand-primary"
                />
              </div>
              <div>
                <CloudinaryUploader
                  label="Or Upload Main Image"
                  aspectRatio="aspect-[21/9]"
                  currentImageUrl={image}
                  onUploadSuccess={(res) => setImage(res.imageUrl)}
                  onRemove={() => setImage('')}
                />
              </div>
            </div>

            <div className="md:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-6 border-t border-border-subtle pt-4">
              <div className="space-y-3">
                <label className="block text-[10px] font-bold uppercase text-text-secondary mb-1">Before Image URL (Optional)</label>
                <input
                  type="url"
                  value={beforeImage}
                  onChange={(e) => setBeforeImage(e.target.value)}
                  placeholder="https://images.unsplash.com/photo-..."
                  className="w-full bg-bg-primary border border-border-subtle rounded-xl px-4 py-2.5 text-xs text-text-primary focus:outline-none focus:border-brand-primary"
                />
                <CloudinaryUploader
                  label="Or Upload Before Image"
                  aspectRatio="aspect-[21/9]"
                  currentImageUrl={beforeImage}
                  onUploadSuccess={(res) => setBeforeImage(res.imageUrl)}
                  onRemove={() => setBeforeImage('')}
                />
              </div>

              <div className="space-y-3">
                <label className="block text-[10px] font-bold uppercase text-text-secondary mb-1">After Image URL (Optional)</label>
                <input
                  type="url"
                  value={afterImage}
                  onChange={(e) => setAfterImage(e.target.value)}
                  placeholder="https://images.unsplash.com/photo-..."
                  className="w-full bg-bg-primary border border-border-subtle rounded-xl px-4 py-2.5 text-xs text-text-primary focus:outline-none focus:border-brand-primary"
                />
                <CloudinaryUploader
                  label="Or Upload After Image"
                  aspectRatio="aspect-[21/9]"
                  currentImageUrl={afterImage}
                  onUploadSuccess={(res) => setAfterImage(res.imageUrl)}
                  onRemove={() => setAfterImage('')}
                />
              </div>
            </div>

            <div className="md:col-span-2">
              <label className="block text-[10px] font-bold uppercase text-text-secondary mb-1">Session Description / Caption</label>
              <textarea
                required
                value={caption}
                onChange={(e) => setCaption(e.target.value)}
                placeholder="Describe the clinical assessment, mobilization tools, and patient outcomes..."
                rows={3}
                className="w-full bg-bg-primary border border-border-subtle rounded-xl p-4 text-xs text-text-primary focus:outline-none focus:border-brand-primary"
              />
            </div>

            <div className="md:col-span-2 flex justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={() => setIsFormOpen(false)}
                className="px-4 py-2.5 rounded-xl border border-border-subtle text-xs font-bold text-text-secondary hover:bg-bg-secondary transition-all cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-5 py-2.5 rounded-xl bg-brand-primary hover:bg-brand-primary-hover text-text-inverse font-black text-xs uppercase tracking-wider transition-all cursor-pointer"
              >
                Save Card
              </button>
            </div>
          </form>
        </motion.div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {gallery.map((item) => (
          <div key={item.id} className="rounded-2xl border border-border-subtle bg-bg-surface overflow-hidden flex flex-col justify-between group shadow-sm">
            <div className="relative aspect-[4/3] bg-bg-secondary">
              <img src={item.image} alt={item.title} className="w-full h-full object-cover" />
              <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
                <span className="px-2.5 py-0.5 rounded-lg bg-bg-surface/95 border border-border-subtle text-[9px] font-black text-brand-primary uppercase tracking-wider">
                  {item.category}
                </span>
                <span className="px-2.5 py-0.5 rounded-lg bg-bg-surface/95 border border-border-subtle text-[9px] font-black text-text-primary uppercase tracking-wider">
                  {item.location}
                </span>
              </div>
            </div>

            <div className="p-4 space-y-2 flex-1 flex flex-col justify-between">
              <div className="space-y-1">
                <h4 className="text-xs font-black text-text-primary line-clamp-1">{item.title}</h4>
                <p className="text-[11px] text-text-secondary line-clamp-2 leading-relaxed">{item.caption}</p>
              </div>

              <div className="pt-3 border-t border-border-subtle flex items-center justify-end gap-2">
                <button
                  onClick={() => handleOpenEdit(item)}
                  className="p-2 rounded-lg bg-bg-secondary hover:bg-brand-soft text-brand-primary transition-colors border border-border-subtle cursor-pointer"
                  title="Edit"
                >
                  <Edit2 size={13} />
                </button>
                <button
                  onClick={() => deleteGalleryItem(item.id)}
                  className="p-2 rounded-lg bg-bg-secondary hover:bg-red-50 dark:hover:bg-red-500/10 text-red-600 dark:text-red-400 transition-colors border border-border-subtle cursor-pointer"
                  title="Delete"
                >
                  <Trash2 size={13} />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
