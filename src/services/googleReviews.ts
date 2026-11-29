import { ReviewItem } from '../types';

export interface GoogleReviewPayload {
  reviewId: string;
  authorName: string;
  authorPhoto?: string;
  rating: number;
  comment: string;
  createTime: string;
  updateTime?: string;
  ownerReply?: string;
}

export interface GoogleReviewsResponse {
  averageRating: number | null;
  totalReviewCount: number;
  reviews: GoogleReviewPayload[];
}

export const GOOGLE_MAPS_LISTING_URL = 'https://maps.app.goo.gl/R4fEks83wwfEZKQ59?g_st=aw';

export const getGoogleReviewsEndpoint = (): string => {
  return import.meta.env.VITE_GOOGLE_REVIEWS_ENDPOINT || '/api/google-reviews';
};

export async function fetchGoogleBusinessReviews(): Promise<GoogleReviewsResponse> {
  const endpoint = getGoogleReviewsEndpoint();
  const response = await fetch(endpoint, {
    method: 'GET',
    headers: { Accept: 'application/json' },
  });

  const contentType = response.headers.get('content-type') || '';
  if (!contentType.includes('application/json')) {
    throw new Error(
      `Google Reviews API endpoint (${endpoint}) is not active on this dev server. Deploy api/google-reviews.js to Vercel (or set VITE_GOOGLE_REVIEWS_ENDPOINT in .env).`
    );
  }

  const data = await response.json();
  if (!response.ok) {
    throw new Error(data.error || `Failed to fetch Google reviews (${response.status}).`);
  }

  return data as GoogleReviewsResponse;
}

export function mapGoogleReviewToReviewItem(rev: GoogleReviewPayload): ReviewItem {
  return {
    id: `gbp-${rev.reviewId}`,
    patientName: rev.authorName || 'Verified Patient',
    patientPhone: 'Google Maps',
    patientEmail: '',
    city: 'Chandigarh Tricity',
    treatment: 'Google Review',
    condition: 'Verified Google Business Review',
    rating: rev.rating || 5,
    message: rev.comment || '5-star review on Google Maps.',
    patientPhoto: rev.authorPhoto || undefined,
    status: 'approved',
    isVerified: true,
    isFeatured: true,
    createdAt: rev.createTime || new Date().toISOString(),
    doctorName: 'ZK Rehab Sphere Team',
  };
}
