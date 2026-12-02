import { MetadataRoute } from 'next';
import { fetchAllLivePosts } from '@/lib/posts';
import { getAllBenzPosts } from '@/lib/benz-posts';
import { getAllMinMaxPosts } from '@/lib/minmax-posts';
import { getAllSupperSurfacePosts } from '@/lib/supper-surface-posts';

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
  ];

  // 2. High-Converting Industry Showcase Salepages
  const showcaseRoutes: MetadataRoute.Sitemap = [
    {
      url: `${baseUrl}/minmax-media`,
      changeFrequency: 'weekly',
      priority: 0.85,
    },
    {
      url: `${baseUrl}/ice-benz-ttc-ubon`,
      changeFrequency: 'weekly',
      priority: 0.85,
    },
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

  // 4. Client Blog Articles (ICE LUXURY AUTO & MinMax Media Knowledge Hubs)
  const benzPosts = getAllBenzPosts();
  const benzBlogRoutes: MetadataRoute.Sitemap = benzPosts.map((post) => ({
    url: `${baseUrl}/ice-benz-ttc-ubon/blog/${post.slug}`,
    lastModified: new Date(post.updatedAt || post.publishedAt),
    changeFrequency: 'weekly',
    priority: 0.85,
  }));

  const minmaxPosts = getAllMinMaxPosts();
  const minmaxBlogRoutes: MetadataRoute.Sitemap = minmaxPosts.map((post) => ({
    url: `${baseUrl}/minmax-media/blog/${post.slug}`,
    lastModified: new Date(post.updatedAt || post.publishedAt),
    changeFrequency: 'weekly',
    priority: 0.85,
  }));

  const supperSurfacePosts = getAllSupperSurfacePosts();
  const supperSurfaceBlogRoutes: MetadataRoute.Sitemap = supperSurfacePosts.map((post) => ({
    url: `${baseUrl}/supper-surface/blog/${post.slug}`,
    lastModified: new Date(post.updatedAt || post.publishedAt),
    changeFrequency: 'weekly',
    priority: 0.85,
  }));

  return [...staticRoutes, ...showcaseRoutes, ...authorRoutes, ...blogRoutes, ...benzBlogRoutes, ...minmaxBlogRoutes, ...supperSurfaceBlogRoutes];
}
