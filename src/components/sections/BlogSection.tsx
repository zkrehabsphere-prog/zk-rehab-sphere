import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Clock, ArrowRight, User, Bookmark, Share2, BookOpen } from 'lucide-react';
import { useSiteData } from '../../context/SiteDataContext';
import { BlogPost } from '../../types';
import { BlogPostModal } from '../modals/BlogPostModal';
import { useCursor } from '../../context/CursorContext';

export const BlogSection: React.FC = () => {
  const { blogs, getManagedImage, getAltText } = useSiteData();
  const { setCursorMode, setCursorText } = useCursor();
  const [selectedPost, setSelectedPost] = useState<BlogPost | null>(null);
  const [bookmarkedIds, setBookmarkedIds] = useState<string[]>([]);
  const [shareSuccessId, setShareSuccessId] = useState<string | null>(null);

  const toggleBookmark = (e: React.MouseEvent, id: string) => {
    e.stopPropagation();
    setBookmarkedIds((prev) =>
      prev.includes(id) ? prev.filter((bId) => bId !== id) : [...prev, id]
    );
  };

  const handleShare = (e: React.MouseEvent, post: BlogPost) => {
    e.stopPropagation();
    if (navigator.share) {
      navigator.share({
        title: post.title,
        text: post.summary,
        url: window.location.href,
      }).catch(() => {});
    } else {
      navigator.clipboard.writeText(window.location.href);
      setShareSuccessId(post.id);
      setTimeout(() => setShareSuccessId(null), 2000);
    }
  };

  return (
    <section id="blog" className="py-24 relative z-10 overflow-hidden bg-bg-primary">
      <div className="container mx-auto px-4 relative z-10">

        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-brand-soft border border-brand-primary/20 text-brand-primary text-xs font-extrabold uppercase tracking-widest"
          >
            <BookOpen size={16} className="text-brand-primary" />
            <span>Clinical Knowledge & Patient Handbooks</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl sm:text-4xl lg:text-5xl font-black text-text-primary tracking-tight"
          >
            Evidence-Based Rehabilitation <span className="text-brand-primary">Articles</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-text-secondary text-base sm:text-lg font-medium"
          >
            Read clinical insights, post-operative milestone blueprints, and exercise handbooks authored by Sajid Khan and expert specialists.
          </motion.p>
        </div>

        {/* Magazine Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {blogs.map((post) => {
            const isBookmarked = bookmarkedIds.includes(post.id);

            return (
              <motion.article
                key={post.id}
                whileHover={{ y: -6, scale: 1.01 }}
                onMouseEnter={() => {
                  setCursorMode('read');
                  setCursorText('Read Article');
                }}
                onMouseLeave={() => {
                  setCursorMode('default');
                  setCursorText('');
                }}
                onClick={() => setSelectedPost(post)}
                className="rounded-3xl bg-bg-surface border border-border-subtle p-6 flex flex-col justify-between hover:border-brand-primary hover:shadow-xl transition-all cursor-pointer group shadow-sm"
              >
                <div>
                  {/* Feature Cover Image */}
                  <div className="relative w-full h-56 rounded-2xl overflow-hidden mb-6 border border-border-subtle bg-bg-secondary">
                    <img
                      src={getManagedImage(`blog.${post.id}`, post.coverImage)}
                      alt={getAltText(`blog.${post.id}`, post.title)}
                      className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-900/45 via-transparent to-transparent" />

                    {/* Category Badge */}
                    <span className="absolute top-3 left-3 text-[10px] font-extrabold uppercase tracking-widest text-brand-primary bg-bg-surface/95 px-3 py-1 rounded-full border border-border-subtle shadow-xs">
                      {post.category}
                    </span>

                    {/* Bookmark Button */}
                    <button
                      onClick={(e) => toggleBookmark(e, post.id)}
                      aria-label="Bookmark article"
                      className={`absolute top-3 right-3 p-2 rounded-full border transition-all cursor-pointer ${
                        isBookmarked
                          ? 'bg-brand-primary text-text-inverse border-brand-primary'
                          : 'bg-bg-surface/95 text-text-secondary border-border-subtle hover:text-brand-primary'
                      }`}
                    >
                      <Bookmark size={14} className={isBookmarked ? 'fill-current' : ''} />
                    </button>
                  </div>

                  {/* Author & Read Time */}
                  <div className="flex items-center justify-between text-xs text-text-secondary mb-3 font-medium">
                    <span className="flex items-center gap-1 font-bold text-brand-primary">
                      <User size={12} /> {post.author}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock size={12} /> {post.readTime}
                    </span>
                  </div>

                  <h3 className="text-xl font-extrabold text-text-primary mb-3 group-hover:text-brand-primary transition-colors line-clamp-2">
                    {post.title}
                  </h3>
                  <p className="text-xs text-text-secondary leading-relaxed mb-6 line-clamp-3 font-medium">
                    {post.summary}
                  </p>
                </div>

                {/* Footer Controls: Read & Share */}
                <div className="pt-4 border-t border-border-subtle flex items-center justify-between">
                  <div className="flex items-center gap-1 text-xs font-black text-brand-primary">
                    <span>Read Guide</span>
                    <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                  </div>

                  <button
                    onClick={(e) => handleShare(e, post)}
                    className="p-2 px-3 rounded-xl bg-bg-secondary hover:bg-brand-soft text-text-secondary hover:text-brand-primary border border-border-subtle text-xs font-semibold flex items-center gap-1 transition-colors cursor-pointer"
                  >
                    <Share2 size={12} />
                    <span>{shareSuccessId === post.id ? 'Link Copied!' : 'Share'}</span>
                  </button>
                </div>

              </motion.article>
            );
          })}
        </div>

        {/* View All Articles CTA */}
        <div className="mt-16 text-center">
          <a
            href="#blog"
            onClick={(e) => {
              e.preventDefault();
              window.location.hash = '#blog';
            }}
            className="inline-flex items-center gap-2.5 px-8 py-4 rounded-2xl font-black text-accent-cta-text bg-accent-cta hover:bg-accent-cta-hover hover:scale-[1.03] transition-all shadow-lg text-sm tracking-wider uppercase"
          >
            <BookOpen size={18} />
            <span>Explore All Clinical Articles & Guides</span>
            <ArrowRight size={18} />
          </a>
        </div>

      </div>

      <BlogPostModal post={selectedPost} onClose={() => setSelectedPost(null)} />
    </section>
  );
};
