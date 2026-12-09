import { MetadataRoute } from 'next';
import { fetchAllLivePosts } from '@/lib/posts';
import { getAllSupperSurfacePosts } from '@/lib/supper-surface-posts';

export const dynamic = 'force-dynamic';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = 'https://sites.salesdesk-ai.com';
  // 1. Static Core Landing & Hub Routes
  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: `${baseUrl}`,
      changeFrequency: 'daily',
      priority: 1.0,
    },
    {
      url: `${baseUrl}/blog`,
      changeFrequency: 'daily',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/privacy`,
      changeFrequency: 'monthly',
      priority: 0.3,
    },
    {
      url: `${baseUrl}/terms`,
      changeFrequency: 'monthly',
      priority: 0.3,
    },
  ];

  // 2. High-Converting Industry Showcase Salepages
  const showcaseRoutes: MetadataRoute.Sitemap = [
    {
      url: `${baseUrl}/ambulance-24hr`,
      changeFrequency: 'weekly',
      priority: 0.8,
    },
    {
      url: `${baseUrl}/tandj-bedding`,
      changeFrequency: 'weekly',
      priority: 0.8,
    },
    {
      url: `${baseUrl}/sandeco-wine-barrel`,
      changeFrequency: 'weekly',
      priority: 0.85,
    },
    {
      url: `${baseUrl}/supper-surface`,
      changeFrequency: 'weekly',
      priority: 0.85,
    },
    {
      url: `${baseUrl}/supper-surface/blog`,
      changeFrequency: 'weekly',
      priority: 0.85,
    },
    {
      url: `${baseUrl}/nattanan-nursingcare`,
      changeFrequency: 'weekly',
      priority: 0.8,
    },
    {
      url: `${baseUrl}/property-luxury`,
      changeFrequency: 'weekly',
      priority: 0.8,
    },
    {
      url: `${baseUrl}/insurance-advisor`,
      changeFrequency: 'weekly',
      priority: 0.8,
    },
    {
      url: `${baseUrl}/flower`,
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    {
      url: `${baseUrl}/fashion-jeans`,
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    {
      url: `${baseUrl}/online-course`,
      changeFrequency: 'monthly',
      priority: 0.7,
    },
  ];

  // 3. Dynamic Knowledge Hub Articles (fetching live from DB + Post Repository)
  const authorRoutes: MetadataRoute.Sitemap = [
    {
      url: `${baseUrl}/author/salesdesk-ai-team`,
      changeFrequency: 'monthly',
      priority: 0.5,
    },
  ];

  const posts = await fetchAllLivePosts();
  const blogRoutes: MetadataRoute.Sitemap = posts.map((post) => ({
    url: `${baseUrl}/blog/${post.slug}`,
    lastModified: new Date(post.updatedAt || post.publishedAt),
    changeFrequency: 'weekly',
    priority: 0.8,
  }));

  const supperSurfacePosts = getAllSupperSurfacePosts();
  const supperSurfaceBlogRoutes: MetadataRoute.Sitemap = supperSurfacePosts.map((post) => ({
    url: `${baseUrl}/supper-surface/blog/${post.slug}`,
    lastModified: new Date(post.updatedAt || post.publishedAt),
    changeFrequency: 'weekly',
    priority: 0.85,
  }));

  return [
    ...staticRoutes,
    ...showcaseRoutes,
    ...authorRoutes,
    ...blogRoutes,
    ...supperSurfaceBlogRoutes,
  ];
}
