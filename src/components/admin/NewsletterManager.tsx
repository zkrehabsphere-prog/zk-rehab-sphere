import React, { useMemo, useState } from 'react';
import { Mail, Search, Download, Copy, Check, Trash2, Users, Sparkles } from 'lucide-react';
import { useSiteData } from '../../context/SiteDataContext';
import { NewsletterSubscriber } from '../../types';

interface GroupedSubscriber {
  email: string;
  latestCreatedAt: string;
  ids: string[];
  submissionsCount: number;
}

export const NewsletterManager: React.FC = () => {
  const { subscribers, deleteSubscriber, refreshData } = useSiteData();
  const [searchQuery, setSearchQuery] = useState('');
  const [copied, setCopied] = useState(false);
  const [deletingEmail, setDeletingEmail] = useState<string | null>(null);

  const uniqueSubscribers = useMemo<GroupedSubscriber[]>(() => {
    const map = new Map<string, GroupedSubscriber>();
    subscribers.forEach((sub: NewsletterSubscriber) => {
      const normalized = sub.email.trim().toLowerCase();
      if (!normalized) return;
      const existing = map.get(normalized);
      if (!existing) {
        map.set(normalized, {
          email: normalized,
          latestCreatedAt: sub.createdAt,
          ids: [sub.id],
          submissionsCount: 1,
        });
      } else {
        existing.ids.push(sub.id);
        existing.submissionsCount += 1;
        if (new Date(sub.createdAt).getTime() > new Date(existing.latestCreatedAt).getTime()) {
          existing.latestCreatedAt = sub.createdAt;
        }
      }
    });

    return Array.from(map.values()).sort(
      (a, b) => new Date(b.latestCreatedAt).getTime() - new Date(a.latestCreatedAt).getTime()
    );
  }, [subscribers]);

  const filteredSubscribers = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return uniqueSubscribers;
    return uniqueSubscribers.filter((item) => item.email.includes(q));
  }, [uniqueSubscribers, searchQuery]);

  const handleCopyAll = async () => {
    if (filteredSubscribers.length === 0) return;
    const text = filteredSubscribers.map((s) => s.email).join(', ');
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Copy failed:', err);
    }
  };

  const handleExportCSV = () => {
    if (filteredSubscribers.length === 0) return;
    const header = 'Email,Subscribed Date,Submissions\n';
    const rows = filteredSubscribers
      .map((s) => {
        const safeEmail = `"${s.email.replace(/"/g, '""')}"`;
        const dateStr = `"${new Date(s.latestCreatedAt).toLocaleString()}"`;
        return `${safeEmail},${dateStr},${s.submissionsCount}`;
      })
      .join('\n');

    const blob = new Blob([header + rows], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `zk-rehab-subscribers-${new Date().toISOString().slice(0, 10)}.csv`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const handleDeleteGroup = async (group: GroupedSubscriber) => {
    setDeletingEmail(group.email);
    try {
      await Promise.all(group.ids.map((id) => deleteSubscriber(id)));
      await refreshData();
    } catch (err) {
      console.error('Failed to remove subscriber:', err);
    } finally {
      setDeletingEmail(null);
    }
  };

  return (
    <div className="space-y-6">
      <div className="bg-bg-surface border border-border-subtle rounded-3xl p-6 md:p-8 shadow-sm">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-2xl bg-brand-soft text-brand-primary flex items-center justify-center shrink-0">
              <Mail size={22} />
            </div>
            <div>
              <h2 className="text-xl font-extrabold text-text-primary">Newsletter Subscribers</h2>
              <p className="text-xs text-text-secondary mt-1">
                Patient emails captured from your footer signup box, stored free on Firebase Firestore.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              onClick={handleCopyAll}
              disabled={filteredSubscribers.length === 0}
              className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-bg-secondary hover:bg-brand-soft disabled:opacity-50 text-text-primary border border-border-subtle text-xs font-bold transition-colors cursor-pointer"
            >
              {copied ? <Check size={15} className="text-brand-primary" /> : <Copy size={15} />}
              {copied ? 'Copied Emails' : 'Copy All Emails'}
            </button>
            <button
              onClick={handleExportCSV}
              disabled={filteredSubscribers.length === 0}
              className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-accent-cta hover:bg-accent-cta-hover disabled:opacity-50 text-accent-cta-text text-xs font-extrabold uppercase tracking-wider transition-colors cursor-pointer shadow-sm"
            >
              <Download size={15} />
              Export CSV ({filteredSubscribers.length})
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-6 pt-6 border-t border-border-subtle">
          <div className="p-4 rounded-2xl bg-bg-secondary border border-border-subtle flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-brand-soft text-brand-primary flex items-center justify-center">
              <Users size={18} />
            </div>
            <div>
              <p className="text-[11px] font-bold uppercase tracking-wider text-text-secondary">Unique Subscribers</p>
              <p className="text-xl font-black text-text-primary">{uniqueSubscribers.length}</p>
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-bg-secondary border border-border-subtle flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-brand-soft text-brand-primary flex items-center justify-center">
              <Mail size={18} />
            </div>
            <div>
              <p className="text-[11px] font-bold uppercase tracking-wider text-text-secondary">Total Submissions</p>
              <p className="text-xl font-black text-text-primary">{subscribers.length}</p>
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-bg-secondary border border-border-subtle flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-brand-soft text-brand-primary flex items-center justify-center">
              <Sparkles size={18} />
            </div>
            <div>
              <p className="text-[11px] font-bold uppercase tracking-wider text-text-secondary">Campaign Ready</p>
              <p className="text-xs font-semibold text-text-primary mt-0.5">
                Import CSV into Brevo, MailerLite, or Gmail BCC anytime.
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-bg-surface border border-border-subtle rounded-3xl p-6 shadow-sm space-y-4">
        <div className="relative">
          <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-text-secondary" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search subscribers by email..."
            className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-bg-primary border border-border-subtle text-sm text-text-primary placeholder:text-text-secondary focus:outline-none focus:border-brand-primary focus:ring-2 focus:ring-brand-primary/20"
          />
        </div>

        {filteredSubscribers.length === 0 ? (
          <div className="py-12 text-center border border-dashed border-border-subtle rounded-2xl bg-bg-secondary/50">
            <Mail size={28} className="mx-auto text-text-secondary mb-3 opacity-60" />
            <p className="text-sm font-bold text-text-primary">
              {searchQuery ? 'No matching subscribers found' : 'No newsletter subscribers yet'}
            </p>
            <p className="text-xs text-text-secondary mt-1">
              {searchQuery
                ? 'Try a different email keyword.'
                : 'Visitors who subscribe in the website footer will appear here automatically.'}
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-border-subtle text-[11px] font-bold uppercase tracking-wider text-text-secondary">
                  <th className="py-3 px-4">Email Address</th>
                  <th className="py-3 px-4">Latest Signup</th>
                  <th className="py-3 px-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border-subtle text-sm">
                {filteredSubscribers.map((sub) => (
                  <tr key={sub.email} className="hover:bg-bg-secondary/60 transition-colors">
                    <td className="py-3.5 px-4 font-semibold text-text-primary">
                      <div className="flex items-center gap-2.5">
                        <span>{sub.email}</span>
                        {sub.submissionsCount > 1 && (
                          <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-brand-soft text-brand-primary">
                            {sub.submissionsCount}x
                          </span>
                        )}
                      </div>
                    </td>
                    <td className="py-3.5 px-4 text-xs text-text-secondary">
                      {new Date(sub.latestCreatedAt).toLocaleString()}
                    </td>
                    <td className="py-3.5 px-4 text-right">
                      <button
                        onClick={() => handleDeleteGroup(sub)}
                        disabled={deletingEmail === sub.email}
                        title="Remove subscriber"
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold text-text-secondary hover:text-red-600 hover:bg-red-500/10 disabled:opacity-50 transition-colors cursor-pointer"
                      >
                        <Trash2 size={14} />
                        <span>{deletingEmail === sub.email ? 'Removing...' : 'Remove'}</span>
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};
