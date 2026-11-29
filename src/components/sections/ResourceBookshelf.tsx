import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Search, Eye } from 'lucide-react';
import { useSiteData } from '../../context/SiteDataContext';
import { ResourceItem } from '../../types';
import { ResourceModal } from '../modals/ResourceModal';
import { useCursor } from '../../context/CursorContext';

export const ResourceBookshelf: React.FC = () => {
  const { resources } = useSiteData();
  const { setCursorMode, setCursorText } = useCursor();
  const [selectedResource, setSelectedResource] = useState<ResourceItem | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState<string>('All');

  const categories = ['All', 'Patient Guide', 'Checklist', 'Academic Notes'];

  const filteredResources = resources.filter((res) => {
    const matchesCategory = activeCategory === 'All' || res.category === activeCategory;
    const matchesSearch =
      res.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      res.summary.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <section id="resources" className="py-24 relative z-10 overflow-hidden bg-bg-secondary">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-4">
          <span className="inline-block text-xs font-extrabold uppercase tracking-widest text-brand-primary px-4 py-1.5 rounded-full bg-brand-soft border border-brand-primary/20">
            Educational & Patient Materials
          </span>
          <h2 className="text-3xl sm:text-5xl font-black text-text-primary tracking-tight">
            Resource <span className="text-brand-primary">Bookshelf</span>
          </h2>
          <p className="text-base text-text-secondary font-medium">
            Download free clinical exercise handbooks, recovery checklists, and physiotherapy academic notes.
          </p>
        </div>

        {/* Filter & Search Bar */}
        <div className="max-w-4xl mx-auto mb-12 flex flex-col sm:flex-row items-center justify-between gap-4 p-2 rounded-2xl bg-bg-surface border border-border-subtle shadow-sm">
          <div className="flex items-center gap-1.5 overflow-x-auto w-full sm:w-auto p-1">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition-all whitespace-nowrap cursor-pointer ${
                  activeCategory === cat
                    ? 'bg-brand-primary text-brand-primary-text shadow-sm'
                    : 'text-text-secondary hover:text-brand-primary hover:bg-bg-secondary'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="relative w-full sm:w-64">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-text-secondary" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search resources..."
              className="w-full bg-bg-secondary border border-border-subtle rounded-xl pl-9 pr-4 py-2 text-xs text-text-primary placeholder:text-text-secondary focus:outline-none focus:border-brand-primary focus:ring-2 focus:ring-brand-primary/20"
            />
          </div>
        </div>

        {/* Bookshelf Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {filteredResources.map((item) => (
            <motion.div
              key={item.id}
              whileHover={{ y: -6, scale: 1.01 }}
              onMouseEnter={() => {
                setCursorMode('read');
                setCursorText('Preview');
              }}
              onMouseLeave={() => {
                setCursorMode('default');
                setCursorText('');
              }}
              onClick={() => setSelectedResource(item)}
              className="rounded-3xl bg-bg-surface border border-border-subtle p-6 flex flex-col justify-between hover:border-brand-primary hover:shadow-xl transition-all cursor-pointer group shadow-sm"
            >
              <div>
                {/* Book Cover */}
                <div className="relative w-full h-60 rounded-2xl overflow-hidden mb-6 border border-border-subtle bg-bg-secondary">
                  <img src={item.coverImage} alt={item.title} className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700" />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/45 via-transparent to-transparent" />
                  <span className="absolute top-3 left-3 text-[10px] font-extrabold uppercase tracking-widest text-brand-primary bg-bg-surface/95 px-3 py-1 rounded-full border border-border-subtle shadow-xs">
                    {item.readTimeOrPages}
                  </span>
                </div>

                <span className="text-[10px] font-bold text-brand-primary uppercase tracking-widest">{item.category}</span>
                <h3 className="text-lg font-bold text-text-primary mt-1 mb-2 group-hover:text-brand-primary transition-colors">
                  {item.title}
                </h3>
                <p className="text-xs text-text-secondary leading-relaxed mb-6 line-clamp-2 font-medium">
                  {item.summary}
                </p>
              </div>

              <button
                onClick={(e) => {
                  e.stopPropagation();
                  setSelectedResource(item);
                }}
                className="w-full py-3 rounded-xl bg-brand-soft border border-brand-primary/25 group-hover:bg-brand-primary group-hover:text-text-inverse text-xs font-bold text-brand-primary flex items-center justify-center gap-2 transition-all cursor-pointer"
              >
                <Eye size={14} />
                <span>Preview & Download</span>
              </button>
            </motion.div>
          ))}
        </div>
      </div>

      <ResourceModal resource={selectedResource} onClose={() => setSelectedResource(null)} />
    </section>
  );
};
