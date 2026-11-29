import React, { useState } from 'react';
import { Star, CheckCircle2, XCircle, Trash2, ShieldCheck, MapPin, RefreshCw, ExternalLink } from 'lucide-react';
import { useSiteData } from '../../context/SiteDataContext';
import { ReviewItem } from '../../types';
import {
  fetchGoogleBusinessReviews,
  GOOGLE_MAPS_LISTING_URL,
  mapGoogleReviewToReviewItem,
} from '../../services/googleReviews';

export const ReviewManager: React.FC = () => {
  const { reviews, settings, updateSettings, updateReviewStatus, deleteReview, saveReview } = useSiteData();
  const [filterTab, setFilterTab] = useState<'all' | 'pending' | 'approved' | 'rejected'>('all');
  const [syncingGoogle, setSyncingGoogle] = useState(false);
  const [syncStatus, setSyncStatus] = useState<{ type: 'success' | 'error'; message: string } | null>(null);

  const filteredReviews = reviews.filter((r) => {
    if (filterTab === 'all') return true;
    return r.status === filterTab;
  });

  const pendingCount = reviews.filter((r) => r.status === 'pending').length;

  const handleToggleFeature = async (review: ReviewItem) => {
    await saveReview({
      ...review,
      isFeatured: !review.isFeatured,
    });
  };

  const handleSyncGoogleReviews = async () => {
    setSyncingGoogle(true);
    setSyncStatus(null);
    try {
      const data = await fetchGoogleBusinessReviews();
      if (!data.reviews || data.reviews.length === 0) {
        setSyncStatus({
          type: 'error',
          message: 'Connected to Google Business Profile API, but 0 reviews were returned.',
        });
        return;
      }

      for (const rev of data.reviews) {
        await saveReview(mapGoogleReviewToReviewItem(rev));
      }

      if (data.averageRating && data.totalReviewCount) {
        await updateSettings({
          ...settings,
          googleRatingText: `${data.averageRating.toFixed(1)} ★ (${data.totalReviewCount} Google Reviews)`,
        });
      }

      setSyncStatus({
        type: 'success',
        message: `Synced ${data.reviews.length} real Google Business Profile reviews into Firestore!`,
      });
    } catch (err: any) {
      setSyncStatus({
        type: 'error',
        message: err?.message || 'Failed to sync Google reviews.',
      });
    } finally {
      setSyncingGoogle(false);
    }
  };

  return (
    <div className="space-y-8 text-text-primary">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <h3 className="text-xl font-bold text-text-primary">Verified Patient Reviews Moderation</h3>
            {pendingCount > 0 && (
              <span className="px-2.5 py-0.5 rounded-full bg-amber-100 dark:bg-amber-500/20 border border-amber-300 dark:border-amber-400/40 text-amber-800 dark:text-amber-300 text-xs font-black">
                {pendingCount} Pending
              </span>
            )}
          </div>
          <p className="text-xs text-text-secondary">
            Sync real Google Business Profile reviews, or approve, feature, and moderate patient reviews.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={handleSyncGoogleReviews}
            disabled={syncingGoogle}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-brand-primary hover:bg-brand-primary-hover text-text-inverse text-xs font-extrabold transition-all shadow-sm disabled:opacity-60 cursor-pointer"
          >
            <RefreshCw size={14} className={syncingGoogle ? 'animate-spin' : ''} />
            <span>{syncingGoogle ? 'Syncing Google Reviews...' : 'Sync Google Reviews'}</span>
          </button>
          <a
            href={GOOGLE_MAPS_LISTING_URL}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-bg-surface border border-border-subtle hover:border-brand-primary text-text-primary hover:text-brand-primary text-xs font-bold transition-all"
          >
            <span>Google Maps</span>
            <ExternalLink size={13} />
          </a>
        </div>
      </div>

      {syncStatus && (
        <div
          className={`p-4 rounded-2xl border text-xs font-semibold ${
            syncStatus.type === 'success'
              ? 'bg-brand-soft border-brand-primary/30 text-brand-primary'
              : 'bg-amber-50 dark:bg-amber-500/10 border-amber-200 dark:border-amber-500/30 text-amber-800 dark:text-amber-300'
          }`}
        >
          {syncStatus.message}
        </div>
      )}

      <div className="flex items-center justify-end">
        <div className="flex items-center gap-2 p-1.5 rounded-2xl bg-bg-surface border border-border-subtle shadow-xs">
          {(['all', 'pending', 'approved', 'rejected'] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setFilterTab(tab)}
              className={`px-3 py-1.5 rounded-xl text-xs font-extrabold capitalize transition-all cursor-pointer ${
                filterTab === tab
                  ? 'bg-brand-primary text-text-inverse shadow-sm'
                  : 'text-text-secondary hover:text-brand-primary'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      {filteredReviews.length > 0 ? (
        <div className="space-y-4">
          {filteredReviews.map((review) => (
            <div
              key={review.id}
              className={`p-6 rounded-3xl bg-bg-surface border transition-all shadow-sm ${
                review.status === 'pending'
                  ? 'border-amber-400/60'
                  : review.status === 'approved'
                  ? 'border-border-subtle'
                  : 'border-red-300 dark:border-red-500/30 opacity-70'
              }`}
            >
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                <div className="space-y-2 flex-1">
                  <div className="flex flex-wrap items-center gap-3">
                    <h4 className="text-base font-extrabold text-text-primary">{review.patientName}</h4>
                    <span className="flex items-center gap-1 text-xs text-brand-primary font-semibold">
                      <MapPin size={12} /> {review.city}
                    </span>
                    <span className="text-xs text-text-secondary">({review.patientPhone})</span>

                    <span
                      className={`px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider ${
                        review.status === 'approved'
                          ? 'bg-brand-soft text-brand-primary border border-brand-primary/30'
                          : review.status === 'pending'
                          ? 'bg-amber-100 dark:bg-amber-500/20 text-amber-800 dark:text-amber-300 border border-amber-300'
                          : 'bg-red-50 dark:bg-red-500/20 text-red-700 dark:text-red-300 border border-red-200'
                      }`}
                    >
                      {review.status}
                    </span>

                    {review.isFeatured && (
                      <span className="px-2.5 py-0.5 rounded-full bg-brand-primary text-text-inverse text-[10px] font-black uppercase">
                        ★ Featured
                      </span>
                    )}
                  </div>

                  <div className="flex items-center gap-3">
                    <div className="flex text-[#F59E0B] gap-0.5">
                      {[...Array(review.rating)].map((_, i) => (
                        <Star key={i} size={14} className="fill-[#F59E0B]" />
                      ))}
                    </div>
                    <span className="text-xs font-extrabold text-brand-primary">
                      {review.treatment} • {review.condition}
                    </span>
                  </div>

                  <p className="text-xs sm:text-sm text-text-secondary leading-relaxed italic font-medium pt-1">
                    "{review.message}"
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2 shrink-0">
                  {review.status !== 'approved' && (
                    <button
                      onClick={() => updateReviewStatus(review.id, 'approved')}
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-brand-soft border border-brand-primary/30 text-brand-primary hover:bg-brand-primary hover:text-text-inverse text-xs font-extrabold transition-all cursor-pointer"
                    >
                      <CheckCircle2 size={16} />
                      <span>Approve</span>
                    </button>
                  )}

                  {review.status !== 'rejected' && (
                    <button
                      onClick={() => updateReviewStatus(review.id, 'rejected')}
                      className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-red-50 dark:bg-red-500/10 border border-red-200 dark:border-red-500/30 text-red-700 dark:text-red-300 hover:bg-red-600 hover:text-white text-xs font-bold transition-all cursor-pointer"
                    >
                      <XCircle size={16} />
                      <span>Reject</span>
                    </button>
                  )}

                  <button
                    onClick={() => handleToggleFeature(review)}
                    className={`px-3 py-2 rounded-xl border text-xs font-bold transition-all cursor-pointer ${
                      review.isFeatured
                        ? 'bg-brand-soft border-brand-primary text-brand-primary'
                        : 'bg-bg-secondary border-border-subtle text-text-secondary hover:text-text-primary'
                    }`}
                  >
                    {review.isFeatured ? 'Unfeature' : 'Feature'}
                  </button>

                  <button
                    onClick={() => deleteReview(review.id)}
                    className="p-2 rounded-xl bg-bg-secondary border border-border-subtle text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-500/10 transition-all cursor-pointer"
                    title="Delete Review"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>

              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="text-center py-16 text-text-secondary space-y-2">
          <ShieldCheck size={40} className="mx-auto text-brand-primary/50" />
          <h4 className="text-base font-bold text-text-primary">No Reviews in "{filterTab}" Tab</h4>
        </div>
      )}
    </div>
  );
};
