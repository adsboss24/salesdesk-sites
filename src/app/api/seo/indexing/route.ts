import { NextRequest, NextResponse } from 'next/server';
import { getAllPosts } from '@/lib/posts';
import { requestGoogleIndexing } from '@/lib/google-indexing';

export const dynamic = 'force-dynamic';

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://sites.salesdesk-ai.com';
const SITE_HOST = new URL(SITE_URL).host;

/**
 * IndexNow key. The matching key file lives in public/ so the endpoint can prove
 * ownership. Google does not read IndexNow; Bing, Yandex, Seznam and Naver do.
 */
const INDEXNOW_KEY = process.env.INDEXNOW_KEY || '6bcaf897a28ebbf255b1131f92153d25';

function isAuthorized(request: NextRequest): boolean {
  const secret =
    process.env.INDEXING_SECRET_KEY ||
    process.env.CRON_SECRET ||
    process.env.LEAD_WEBHOOK_SECRET;

  if (!secret) return false;

  const header = request.headers.get('x-indexing-secret');
  const query = request.nextUrl.searchParams.get('secret');
  return header === secret || query === secret;
}

function defaultUrls(): string[] {
  return getAllPosts().map((post) => `${SITE_URL}/blog/${post.slug}`);
}

async function pingIndexNow(urls: string[]) {
  try {
    const response = await fetch('https://api.indexnow.org/indexnow', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json; charset=utf-8' },
      body: JSON.stringify({
        host: SITE_HOST,
        key: INDEXNOW_KEY,
        keyLocation: `${SITE_URL}/${INDEXNOW_KEY}.txt`,
        urlList: urls.slice(0, 10000),
      }),
    });
    return { ok: response.ok, status: response.status };
  } catch (error) {
    return { ok: false, error: error instanceof Error ? error.message : 'ping failed' };
  }
}

/**
 * Notify search engines about article URLs.
 *
 * Google's Indexing API only accepts JobPosting and BroadcastEvent pages
 * (developers.google.com/search/apis/indexing-api/v3/quickstart), so it cannot
 * index these articles. IndexNow is the channel that actually works for them;
 * the Google call is kept so the helper stays reachable if that ever changes.
 */
export async function POST(request: NextRequest) {
  if (!isAuthorized(request)) {
    return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 });
  }

  let urls: string[] = [];
  try {
    const body = await request.json();
    if (Array.isArray(body?.urls)) {
      urls = body.urls.filter((url: unknown): url is string => typeof url === 'string' && url.startsWith('http'));
    }
  } catch {
    // no body: fall back to every published article
  }

  if (urls.length === 0) urls = defaultUrls();

  const indexNow = await pingIndexNow(urls);

  const results = [];
  for (const url of urls.slice(0, 20)) {
    const result = await requestGoogleIndexing(url, 'URL_UPDATED');
    results.push({ url, success: result.success, error: result.error });
  }

  return NextResponse.json({
    success: indexNow.ok || results.some((item) => item.success),
    submitted: urls.length,
    indexNow,
    google: {
      attempted: results.length,
      succeeded: results.filter((item) => item.success).length,
      results,
    },
  });
}

export async function GET(request: NextRequest) {
  return POST(request);
}
