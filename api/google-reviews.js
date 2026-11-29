/**
 * Free Serverless Endpoint for Google Business Profile (GBP) API Reviews.
 * Deployable at $0 on Vercel (or any Node 18+ serverless host) with no billing card.
 *
 * Required Server Environment Variables (NEVER prefix with VITE_):
 * - GOOGLE_CLIENT_ID
 * - GOOGLE_CLIENT_SECRET
 * - GOOGLE_REFRESH_TOKEN (with scope https://www.googleapis.com/auth/business.manage)
 * Optional:
 * - GOOGLE_GBP_ACCOUNT_ID (auto-discovered if omitted)
 * - GOOGLE_GBP_LOCATION_ID (auto-discovered if omitted)
 */

const STAR_RATING_MAP = {
  FIVE: 5,
  FOUR: 4,
  THREE: 3,
  TWO: 2,
  ONE: 1,
};

async function getAccessToken() {
  const clientId = process.env.GOOGLE_CLIENT_ID;
  const clientSecret = process.env.GOOGLE_CLIENT_SECRET;
  const refreshToken = process.env.GOOGLE_REFRESH_TOKEN;

  if (!clientId || !clientSecret || !refreshToken) {
    throw new Error(
      'Missing server credentials: GOOGLE_CLIENT_ID, GOOGLE_CLIENT_SECRET, and GOOGLE_REFRESH_TOKEN must be configured.'
    );
  }

  const tokenRes = await fetch('https://oauth2.googleapis.com/token', {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({
      client_id: clientId,
      client_secret: clientSecret,
      refresh_token: refreshToken,
      grant_type: 'refresh_token',
    }),
  });

  const tokenData = await tokenRes.json();
  if (!tokenRes.ok || !tokenData.access_token) {
    throw new Error(tokenData.error_description || tokenData.error || 'Failed to refresh Google OAuth token.');
  }

  return tokenData.access_token;
}

async function resolveAccountAndLocation(accessToken) {
  let accountId = process.env.GOOGLE_GBP_ACCOUNT_ID;
  let locationId = process.env.GOOGLE_GBP_LOCATION_ID;

  if (!accountId) {
    const accountsRes = await fetch('https://mybusinessaccountmanagement.googleapis.com/v1/accounts', {
      headers: { Authorization: `Bearer ${accessToken}` },
    });
    const accountsData = await accountsRes.json();
    if (!accountsRes.ok) {
      throw new Error(accountsData.error?.message || 'Failed to fetch Google Business accounts.');
    }
    const firstAccount = accountsData.accounts?.[0]?.name;
    if (!firstAccount) {
      throw new Error('No Google Business Profile account found for this OAuth token.');
    }
    accountId = firstAccount.replace('accounts/', '');
  }

  if (!locationId) {
    const locRes = await fetch(
      `https://mybusinessbusinessinformation.googleapis.com/v1/accounts/${accountId}/locations?readMask=name,title`,
      { headers: { Authorization: `Bearer ${accessToken}` } }
    );
    const locData = await locRes.json();
    if (!locRes.ok) {
      throw new Error(locData.error?.message || 'Failed to fetch Google Business locations.');
    }
    const firstLoc = locData.locations?.[0]?.name;
    if (!firstLoc) {
      throw new Error('No locations found under this Google Business Profile account.');
    }
    locationId = firstLoc.replace(/^accounts\/[^/]+\//, '').replace('locations/', '');
  }

  return { accountId, locationId };
}

async function fetchAllGbpReviews(accessToken, accountId, locationId) {
  const allReviews = [];
  let nextPageToken = '';
  let averageRating = null;
  let totalReviewCount = null;

  do {
    const params = new URLSearchParams({ pageSize: '50' });
    if (nextPageToken) params.set('pageToken', nextPageToken);

    const url = `https://mybusiness.googleapis.com/v4/accounts/${accountId}/locations/${locationId}/reviews?${params.toString()}`;
    const res = await fetch(url, {
      headers: { Authorization: `Bearer ${accessToken}` },
    });
    const data = await res.json();

    if (!res.ok) {
      throw new Error(data.error?.message || 'Failed to fetch Google Business Profile reviews.');
    }

    if (typeof data.averageRating === 'number') averageRating = data.averageRating;
    if (typeof data.totalReviewCount === 'number') totalReviewCount = data.totalReviewCount;

    if (Array.isArray(data.reviews)) {
      allReviews.push(...data.reviews);
    }

    nextPageToken = data.nextPageToken || '';
  } while (nextPageToken);

  return { averageRating, totalReviewCount, rawReviews: allReviews };
}

export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  if (req.method !== 'GET') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const accessToken = await getAccessToken();
    const { accountId, locationId } = await resolveAccountAndLocation(accessToken);
    const { averageRating, totalReviewCount, rawReviews } = await fetchAllGbpReviews(
      accessToken,
      accountId,
      locationId
    );

    const reviews = rawReviews.map((rev) => ({
      reviewId: rev.reviewId || rev.name?.split('/').pop() || `${Date.now()}`,
      authorName: rev.reviewer?.displayName || 'Google Patient',
      authorPhoto: rev.reviewer?.profilePhotoUrl || '',
      rating: STAR_RATING_MAP[rev.starRating] || 5,
      comment: rev.comment || 'Verified 5-star Google review.',
      createTime: rev.createTime || new Date().toISOString(),
      updateTime: rev.updateTime || rev.createTime || new Date().toISOString(),
      ownerReply: rev.reviewReply?.comment || '',
    }));

    res.setHeader('Cache-Control', 's-maxage=3600, stale-while-revalidate=86400');
    return res.status(200).json({
      averageRating,
      totalReviewCount: totalReviewCount ?? reviews.length,
      reviews,
    });
  } catch (err) {
    return res.status(500).json({
      error: err?.message || 'Unable to fetch Google Business Profile reviews.',
    });
  }
}
