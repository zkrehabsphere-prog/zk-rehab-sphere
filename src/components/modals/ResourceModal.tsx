import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Download } from 'lucide-react';
import { ResourceItem } from '../../types';

interface ResourceModalProps {
  resource: ResourceItem | null;
  onClose: () => void;
}

export const ResourceModal: React.FC<ResourceModalProps> = ({ resource, onClose }) => {
  if (!resource) return null;

  const handleDownload = () => {
    alert(`Thank you for requesting "${resource.title}". The PDF handbook is prepared for download.`);
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[10000] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-md">
        <motion.div
          initial={{ scale: 0.94, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.94, opacity: 0 }}
          className="relative w-full max-w-2xl rounded-3xl bg-bg-surface border border-border-subtle p-8 text-text-primary shadow-2xl overflow-y-auto max-h-[90vh]"
        >
          <button
            onClick={onClose}
            aria-label="Close resource modal"
            className="absolute top-6 right-6 p-2 rounded-full bg-bg-secondary border border-border-subtle text-text-secondary hover:text-brand-primary hover:border-brand-primary transition-all cursor-pointer"
          >
            <X size={20} />
          </button>

          <div className="flex flex-col sm:flex-row gap-6 mb-6">
            <div className="w-full sm:w-44 h-56 rounded-2xl overflow-hidden border border-border-subtle shrink-0 bg-bg-secondary">
              <img src={resource.coverImage} alt={resource.title} className="w-full h-full object-cover" />
            </div>

            <div className="space-y-3">
              <span className="inline-block text-[10px] font-extrabold uppercase tracking-widest text-brand-primary px-3 py-1 rounded-full bg-brand-soft border border-brand-primary/20">
                {resource.category} • {resource.readTimeOrPages}
              </span>
              <h3 className="text-2xl font-black text-text-primary">{resource.title}</h3>
              <p className="text-xs font-semibold text-text-secondary">By {resource.author}</p>
              <p className="text-sm text-text-secondary leading-relaxed">{resource.subtitle}</p>
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-bg-secondary border border-border-subtle text-xs text-text-secondary mb-6">
            <h4 className="font-bold mb-1 uppercase tracking-wider text-[10px] text-brand-primary">Summary</h4>
            <p>{resource.summary}</p>
          </div>

          <div className="flex gap-4">
            <button
              onClick={handleDownload}
              className="flex-1 inline-flex items-center justify-center gap-2 py-3.5 rounded-xl font-bold text-accent-cta-text bg-accent-cta hover:bg-accent-cta-hover transition-all shadow-md cursor-pointer"
            >
              <Download size={18} />
              <span>Download PDF Resource</span>
            </button>
            <button
              onClick={onClose}
              className="px-6 py-3.5 rounded-xl font-bold text-text-primary bg-bg-secondary border border-border-subtle hover:border-brand-primary transition-all cursor-pointer"
            >
              Close
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
