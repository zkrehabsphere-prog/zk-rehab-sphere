import React, { useState } from 'react';
import { Plus, Edit, Trash2, X } from 'lucide-react';
import { useSiteData } from '../../context/SiteDataContext';
import { BlogPost } from '../../types';
import { CloudinaryUploader } from '../ui/CloudinaryUploader';

export const BlogManager: React.FC = () => {
  const { blogs, saveBlog, deleteBlog } = useSiteData();
  const [editingBlog, setEditingBlog] = useState<Partial<BlogPost> | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleCreateClick = () => {
    setSuccessMsg(null);
    setErrorMsg(null);
    setEditingBlog({
      id: `post-${Date.now()}`,
      title: '',
      slug: `article-${Date.now()}`,
      summary: '',
      content: '',
      category: 'Neurology',
      author: 'Sajid Khan',
      authorRole: 'Founder & Lead Specialist',
      readTime: '5 min read',
      publishDate: new Date().toISOString().split('T')[0],
      coverImage: '',
      tags: ['Rehabilitation', 'Home Care'],
      status: 'published',
    });
  };

  const handleEditClick = (blog: BlogPost) => {
    setSuccessMsg(null);
    setErrorMsg(null);
    setEditingBlog({ ...blog });
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingBlog || !editingBlog.title) return;
    setSuccessMsg(null);
    setErrorMsg(null);
    try {
      await saveBlog(editingBlog as BlogPost);
      setSuccessMsg('Updated successfully!');
      setTimeout(() => {
        setSuccessMsg(null);
        setEditingBlog(null);
      }, 1500);
    } catch (err) {
      console.error('Failed to save article:', err);
      setErrorMsg('Unable to save changes. Please try again.');
    }
  };

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-xl font-bold text-text-primary">Articles & Blog Posts Management</h3>
          <p className="text-xs text-text-secondary">Publish, edit, or remove clinical education articles.</p>
        </div>

        <button
          onClick={handleCreateClick}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl font-extrabold text-accent-cta-text bg-accent-cta hover:bg-accent-cta-hover transition-all text-xs cursor-pointer"
        >
          <Plus size={16} /> Create Article
        </button>
      </div>

      {editingBlog && (
        <div className="p-8 rounded-3xl bg-bg-surface border border-border-subtle text-text-primary space-y-6 shadow-md">
          <div className="flex items-center justify-between border-b border-border-subtle pb-4">
            <h4 className="text-lg font-bold">{editingBlog.id ? 'Edit Article' : 'New Article'}</h4>
            <button onClick={() => setEditingBlog(null)} className="p-1 rounded-lg text-text-secondary hover:text-text-primary cursor-pointer">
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
            <div>
              <label className="block text-xs font-bold uppercase text-text-secondary mb-1">Article Title</label>
              <input
                type="text"
                required
                value={editingBlog.title || ''}
                onChange={(e) => {
                  const title = e.target.value;
                  const slug = title
                    .toLowerCase()
                    .replace(/[^a-z0-9]+/g, '-')
                    .replace(/(^-|-$)+/g, '');
                  setEditingBlog({ ...editingBlog, title, slug: slug || `article-${Date.now()}` });
                }}
                placeholder="e.g. Post-Stroke Home Physical Therapy Protocols"
                className="w-full bg-bg-primary border border-border-subtle rounded-xl px-4 py-2.5 text-xs text-text-primary focus:outline-none focus:border-brand-primary"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs font-bold uppercase text-text-secondary mb-1">Category</label>
                <input
                  type="text"
                  value={editingBlog.category || 'General'}
                  onChange={(e) => setEditingBlog({ ...editingBlog, category: e.target.value })}
                  className="w-full bg-bg-primary border border-border-subtle rounded-xl px-4 py-2.5 text-xs text-text-primary focus:outline-none focus:border-brand-primary"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase text-text-secondary mb-1">Author Name</label>
                <input
                  type="text"
                  value={editingBlog.author || 'Sajid Khan'}
                  onChange={(e) => setEditingBlog({ ...editingBlog, author: e.target.value })}
                  className="w-full bg-bg-primary border border-border-subtle rounded-xl px-4 py-2.5 text-xs text-text-primary focus:outline-none focus:border-brand-primary"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase text-text-secondary mb-1">Read Time</label>
                <input
                  type="text"
                  value={editingBlog.readTime || '5 min read'}
                  onChange={(e) => setEditingBlog({ ...editingBlog, readTime: e.target.value })}
                  className="w-full bg-bg-primary border border-border-subtle rounded-xl px-4 py-2.5 text-xs text-text-primary focus:outline-none focus:border-brand-primary"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase text-text-secondary mb-1">Summary</label>
              <textarea
                rows={2}
                value={editingBlog.summary || ''}
                onChange={(e) => setEditingBlog({ ...editingBlog, summary: e.target.value })}
                className="w-full bg-bg-primary border border-border-subtle rounded-xl px-4 py-2.5 text-xs text-text-primary focus:outline-none focus:border-brand-primary resize-none"
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase text-text-secondary mb-1">Article Content (Markdown Supported)</label>
              <textarea
                rows={6}
                value={editingBlog.content || ''}
                onChange={(e) => setEditingBlog({ ...editingBlog, content: e.target.value })}
                className="w-full bg-bg-primary border border-border-subtle rounded-xl px-4 py-2.5 text-xs text-text-primary focus:outline-none focus:border-brand-primary font-mono"
              />
            </div>

            <CloudinaryUploader
              label="Article Cover Image (Cloudinary Hosted)"
              currentImageUrl={editingBlog.coverImage}
              folder="zk_rehab_blogs"
              aspectRatio="aspect-[16/9]"
              onUploadSuccess={(res) => {
                setEditingBlog({ ...editingBlog, coverImage: res.imageUrl });
              }}
              onRemove={() => {
                setEditingBlog({ ...editingBlog, coverImage: '' });
              }}
            />

            <div className="flex justify-end gap-3 pt-4 border-t border-border-subtle">
              <button
                type="button"
                onClick={() => setEditingBlog(null)}
                className="px-5 py-2 rounded-xl text-xs font-bold text-text-secondary bg-bg-secondary hover:bg-border-subtle/50 cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-6 py-2 rounded-xl text-xs font-extrabold text-text-inverse bg-brand-primary hover:bg-brand-primary-hover cursor-pointer"
              >
                Save Article
              </button>
            </div>
          </form>
        </div>
      )}

      <div className="space-y-4">
        {blogs.map((post) => (
          <div key={post.id} className="p-6 rounded-3xl bg-bg-surface border border-border-subtle flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shadow-sm">
            <div className="space-y-1">
              <span className="text-[10px] font-bold uppercase text-brand-primary px-2.5 py-0.5 rounded-full bg-brand-soft border border-brand-primary/20">
                {post.category}
              </span>
              <h4 className="font-bold text-text-primary text-base">{post.title}</h4>
              <p className="text-xs text-text-secondary">By {post.author} • {post.publishDate} • {post.readTime}</p>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={() => handleEditClick(post)}
                className="p-2 rounded-xl bg-bg-secondary border border-border-subtle text-brand-primary hover:bg-brand-soft cursor-pointer"
              >
                <Edit size={16} />
              </button>
              <button
                onClick={() => deleteBlog(post.id)}
                className="p-2 rounded-xl bg-bg-secondary border border-border-subtle text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-500/10 cursor-pointer"
              >
                <Trash2 size={16} />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
