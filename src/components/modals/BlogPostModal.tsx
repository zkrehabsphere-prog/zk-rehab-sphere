import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Calendar, Clock, User, Tag } from 'lucide-react';
import { BlogPost } from '../../types';

interface BlogPostModalProps {
  post: BlogPost | null;
  onClose: () => void;
}

export const BlogPostModal: React.FC<BlogPostModalProps> = ({ post, onClose }) => {
  if (!post) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[10000] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-md">
        <motion.div
          initial={{ scale: 0.94, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.94, opacity: 0 }}
          className="relative w-full max-w-3xl rounded-3xl bg-bg-surface border border-border-subtle p-8 text-text-primary shadow-2xl overflow-y-auto max-h-[90vh]"
        >
          <button
            onClick={onClose}
            aria-label="Close article modal"
            className="absolute top-6 right-6 p-2 rounded-full bg-bg-secondary border border-border-subtle text-text-secondary hover:text-brand-primary hover:border-brand-primary transition-all z-20 cursor-pointer"
          >
            <X size={20} />
          </button>

          {/* Cover Header */}
          <div className="relative w-full h-64 rounded-2xl overflow-hidden mb-6 border border-border-subtle bg-bg-secondary">
            <img src={post.coverImage} alt={post.title} className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-900/45 via-transparent to-transparent" />
            <span className="absolute top-4 left-4 text-xs font-bold uppercase tracking-wider text-brand-primary bg-bg-surface/95 px-3 py-1 rounded-full border border-border-subtle shadow-xs">
              {post.category}
            </span>
          </div>

          {/* Meta bar */}
          <div className="flex flex-wrap items-center gap-4 text-xs text-text-secondary mb-4 pb-4 border-b border-border-subtle">
            <span className="flex items-center gap-1 text-brand-primary font-bold">
              <User size={14} /> {post.author} ({post.authorRole})
            </span>
            <span className="flex items-center gap-1">
              <Calendar size={14} /> {post.publishDate}
            </span>
            <span className="flex items-center gap-1">
              <Clock size={14} /> {post.readTime}
            </span>
          </div>

          <h2 className="text-3xl font-black text-text-primary mb-6">{post.title}</h2>

          {/* Render Formatted Content */}
          <div className="max-w-none text-sm text-text-secondary leading-relaxed space-y-4 mb-8 font-medium">
            {post.content.split('\n\n').map((para, idx) => (
              <p key={idx}>{para.replace(/#/g, '')}</p>
            ))}
          </div>

          {/* Tags */}
          <div className="flex flex-wrap items-center gap-2 pt-4 border-t border-border-subtle">
            <Tag size={14} className="text-brand-primary" />
            {post.tags.map((t) => (
              <span key={t} className="px-3 py-1 rounded-full bg-bg-secondary border border-border-subtle text-xs text-text-secondary font-semibold">
                #{t}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
