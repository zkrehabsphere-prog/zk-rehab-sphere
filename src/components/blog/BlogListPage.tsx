import React, { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { Search, BookOpen, Clock, Calendar, User, ArrowRight } from 'lucide-react';
import { useSiteData } from '../../context/SiteDataContext';

interface BlogListPageProps {
  onSelectBlog: (slug: string) => void;
}

export const BlogListPage: React.FC<BlogListPageProps> = ({ onSelectBlog }) => {
  const { blogs } = useSiteData();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  const publishedBlogs = useMemo(() => {
    return blogs.filter((b) => b.status === 'published');
  }, [blogs]);

  const categories = useMemo(() => {
    const set = new Set<string>();
    publishedBlogs.forEach((b) => {
      if (b.category) set.add(b.category);
    });
    return ['All', ...Array.from(set)];
  }, [publishedBlogs]);

  const filteredBlogs = useMemo(() => {
    return publishedBlogs.filter((b) => {
      const matchesSearch =
        b.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        b.summary.toLowerCase().includes(searchQuery.toLowerCase()) ||
        b.tags?.some((t) => t.toLowerCase().includes(searchQuery.toLowerCase()));
      const matchesCategory = selectedCategory === 'All' || b.category === selectedCategory;
      return matchesSearch && matchesCategory;
    });
  }, [publishedBlogs, searchQuery, selectedCategory]);

  const featuredBlog = useMemo(() => {
    return publishedBlogs.find((b) => b.featured) || publishedBlogs[0];
  }, [publishedBlogs]);

  return (
    <div className="pt-28 pb-24 relative min-h-screen bg-bg-primary text-text-primary">
      <div className="container mx-auto px-4 relative z-10">
        {/* Hero Banner */}
        <div className="text-center max-w-4xl mx-auto mb-16 space-y-6">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-brand-soft border border-brand-primary/20 text-brand-primary text-xs font-black uppercase tracking-widest"
          >
            <BookOpen size={16} className="text-brand-primary" />
            <span>Clinical Rehabilitation & Health Insights</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-4xl sm:text-5xl lg:text-6xl font-black text-text-primary tracking-tight leading-tight"
          >
            Knowledge Hub for <span className="text-brand-primary">Home Care Recovery</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-text-secondary text-base sm:text-xl max-w-2xl mx-auto leading-relaxed font-medium"
          >
            Peer-reviewed guides, neurological recovery protocols, and post-operative home exercise handbooks authored by Founder Sajid Khan & team.
          </motion.p>

          {/* Search Bar */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="relative max-w-xl mx-auto pt-2"
          >
            <Search size={20} className="absolute left-4 top-1/2 -translate-y-1/2 text-brand-primary" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search articles by condition, stroke, knee, exercise..."
              className="w-full bg-bg-surface border border-border-subtle rounded-2xl pl-12 pr-4 py-4 text-sm text-text-primary placeholder:text-text-secondary/70 focus:outline-none focus:border-brand-primary focus:ring-2 focus:ring-brand-primary/20 shadow-sm"
            />
          </motion.div>
        </div>

        {/* Featured Article Card */}
        {featuredBlog && !searchQuery && selectedCategory === 'All' && (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            onClick={() => onSelectBlog(featuredBlog.slug)}
            className="relative rounded-3xl bg-bg-surface border border-border-subtle overflow-hidden mb-16 shadow-lg cursor-pointer group hover:border-brand-primary transition-all duration-300"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 items-center">
              <div className="lg:col-span-7 relative aspect-[16/10] overflow-hidden bg-bg-secondary">
                <img
                  src={featuredBlog.coverImage}
                  alt={featuredBlog.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute top-4 left-4 flex items-center gap-2">
                  <span className="px-3.5 py-1.5 rounded-full bg-brand-primary text-brand-primary-text font-black text-xs uppercase tracking-wider shadow-md">
                    ★ Featured Article
                  </span>
                  <span className="px-3 py-1 rounded-full bg-bg-surface/95 border border-border-subtle text-xs font-extrabold text-brand-primary">
                    {featuredBlog.category}
                  </span>
                </div>
              </div>

              <div className="lg:col-span-5 p-8 sm:p-10 space-y-4">
                <div className="flex items-center gap-4 text-xs font-semibold text-text-secondary">
                  <span className="flex items-center gap-1.5">
                    <Calendar size={14} className="text-brand-primary" />
                    {featuredBlog.publishDate}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <Clock size={14} className="text-brand-primary" />
                    {featuredBlog.readTime}
                  </span>
                </div>

                <h2 className="text-2xl sm:text-3xl font-black text-text-primary group-hover:text-brand-primary transition-colors leading-tight">
                  {featuredBlog.title}
                </h2>

                <p className="text-sm text-text-secondary leading-relaxed line-clamp-3">
                  {featuredBlog.summary}
                </p>

                <div className="pt-2 flex items-center justify-between">
                  <span className="text-xs font-bold text-text-primary flex items-center gap-1.5">
                    <User size={14} className="text-brand-primary" />
                    {featuredBlog.author} ({featuredBlog.authorRole})
                  </span>

                  <span className="inline-flex items-center gap-2 text-xs font-black text-brand-primary group-hover:translate-x-2 transition-transform">
                    <span>Read Article</span>
                    <ArrowRight size={16} />
                  </span>
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {/* Category Filters */}
        <div className="flex flex-wrap items-center justify-center gap-3 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-5 py-2.5 rounded-xl text-xs font-bold transition-all duration-300 cursor-pointer ${
                selectedCategory === cat
                  ? 'bg-brand-primary text-brand-primary-text shadow-md scale-105'
                  : 'bg-bg-secondary border border-border-subtle text-text-secondary hover:border-brand-primary hover:text-brand-primary'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Articles Grid */}
        {filteredBlogs.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredBlogs.map((blog) => (
              <motion.div
                key={blog.id}
                whileHover={{ y: -6 }}
                onClick={() => onSelectBlog(blog.slug)}
                className="group rounded-3xl bg-bg-surface border border-border-subtle overflow-hidden flex flex-col justify-between hover:border-brand-primary shadow-sm hover:shadow-xl cursor-pointer transition-all duration-300"
              >
                <div>
                  <div className="relative aspect-[16/10] overflow-hidden bg-bg-secondary">
                    <img
                      src={blog.coverImage}
                      alt={blog.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                    <div className="absolute top-4 left-4">
                      <span className="px-3 py-1 rounded-full bg-bg-surface/95 border border-border-subtle text-[10px] font-extrabold uppercase tracking-wider text-brand-primary shadow-xs">
                        {blog.category}
                      </span>
                    </div>
                  </div>

                  <div className="p-6 space-y-3">
                    <div className="flex items-center justify-between text-xs text-text-secondary font-semibold">
                      <span className="flex items-center gap-1">
                        <Calendar size={12} className="text-brand-primary" />
                        {blog.publishDate}
                      </span>
                      <span className="flex items-center gap-1">
                        <Clock size={12} className="text-brand-primary" />
                        {blog.readTime}
                      </span>
                    </div>

                    <h3 className="text-lg font-extrabold text-text-primary group-hover:text-brand-primary transition-colors line-clamp-2 leading-snug">
                      {blog.title}
                    </h3>

                    <p className="text-xs text-text-secondary line-clamp-3 leading-relaxed">
                      {blog.summary}
                    </p>
                  </div>
                </div>

                <div className="p-6 pt-4 border-t border-border-subtle flex items-center justify-between mt-2">
                  <span className="text-xs font-bold text-text-primary flex items-center gap-1.5">
                    <User size={14} className="text-brand-primary" />
                    {blog.author}
                  </span>

                  <span className="inline-flex items-center gap-1.5 text-xs font-bold text-brand-primary group-hover:translate-x-1 transition-transform">
                    <span>Read Article</span>
                    <ArrowRight size={14} />
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        ) : (
          <div className="text-center py-16 text-text-secondary space-y-4">
            <BookOpen size={48} className="mx-auto text-brand-primary/50" />
            <h3 className="text-xl font-bold text-text-primary">No Articles Found</h3>
            <p className="text-sm">Try adjusting your search query or category filter.</p>
          </div>
        )}
      </div>
    </div>
  );
};
