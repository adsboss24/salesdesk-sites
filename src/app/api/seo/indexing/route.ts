import { NextRequest, NextResponse } from 'next/server';
import { getAllPosts } from '@/lib/posts';
import { requestGoogleIndexing } from '@/lib/google-indexing';

export const dynamic = 'force-dynamic';

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://sites.salesdesk-ai.com';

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

/**
 * Submit article URLs to the Google Indexing API.
 *
 * Wired up so the helper in lib/google-indexing.ts is actually reachable:
 * a cron job or the SEO dashboard posts the URLs it just published.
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

  const results = [];
  for (const url of urls.slice(0, 20)) {
    const result = await requestGoogleIndexing(url, 'URL_UPDATED');
    results.push({ url, success: result.success, error: result.error });
  }

  return NextResponse.json({
    success: results.some((item) => item.success),
    submitted: results.length,
    results,
  });
}

export async function GET(request: NextRequest) {
  return POST(request);
}
