import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Calendar, Clock, ArrowRight, Sparkles, BookOpen, ChevronLeft, ChevronRight } from 'lucide-react';
import PremiumFooter from '@/components/Footer';
import { fetchAllLivePosts } from '@/lib/posts';
import { formatThaiDate } from '@/lib/seo-text';

export const revalidate = 60;

const siteUrl = 'https://sites.salesdesk-ai.com';
const PAGE_SIZE = 6;

interface Props {
  searchParams: Promise<{ page?: string; category?: string }>;
}

function buildHref(page: number, category?: string): string {
  const params = new URLSearchParams();
  if (page > 1) params.set('page', String(page));
  if (category) params.set('category', category);
  const query = params.toString();
  return query ? `/blog?${query}` : '/blog';
}

export async function generateMetadata({ searchParams }: Props): Promise<Metadata> {
  const { page: pageParam, category } = await searchParams;
  const page = Number(pageParam) || 1;

  const baseTitle = 'คลังความรู้ & กลยุทธ์เซลเพจปิดการขาย | SalesDesk Sites Knowledge Hub';
  const baseDescription =
    'รวมบทความและกลยุทธ์การทำเซลเพจปิดการขาย จิตวิทยา 16:9 สถาปัตยกรรม Technical SEO ดันติดหน้า 1 Google และคู่มือติดตั้ง Meta CAPI & Tracking ครบวงจร';

  const title = category
    ? `${category} — คลังความรู้ SalesDesk Sites`
    : page > 1
      ? `${baseTitle} (หน้า ${page})`
      : baseTitle;

  // Filtered and paginated views share the same content for crawlers, so only the
  // unfiltered first page and the numbered pages are canonical to themselves.
  const canonical = !category && page > 1 ? `${siteUrl}/blog?page=${page}` : `${siteUrl}/blog`;

  return {
    title,
    description: baseDescription,
    alternates: { canonical },
    robots: category ? { index: false, follow: true } : { index: true, follow: true },
    openGraph: {
      title,
      description: baseDescription,
      url: canonical,
      siteName: 'SalesDesk Sites',
      locale: 'th_TH',
      type: 'website',
      images: [{ url: `${siteUrl}/images/hero-desktop.png`, width: 1200, height: 630, alt: 'SalesDesk Sites Knowledge Hub' }],
    },
  };
}

export default async function BlogListingPage({ searchParams }: Props) {
  const { page: pageParam, category } = await searchParams;
  const allPosts = await fetchAllLivePosts();

  const categories = Array.from(new Set(allPosts.map((post) => post.category)));
  const activeCategory = category && categories.includes(category) ? category : undefined;

  const filtered = activeCategory
    ? allPosts.filter((post) => post.category === activeCategory)
    : allPosts;

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const page = Number(pageParam) || 1;

  if (!Number.isInteger(page) || page < 1 || page > totalPages) {
    notFound();
  }

  const posts = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'CollectionPage',
        '@id': `${siteUrl}/blog#collection`,
        name: 'คลังความรู้ & กลยุทธ์เซลเพจปิดการขาย | SalesDesk Sites',
        description: 'รวมบทความและกลยุทธ์การทำเซลเพจปิดการขาย จิตวิทยา 16:9 สถาปัตยกรรม Technical SEO ดันติดหน้า 1 Google',
        url: `${siteUrl}/blog`,
      },
      {
        '@type': 'BreadcrumbList',
        '@id': `${siteUrl}/blog#breadcrumb`,
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'หน้าแรก', item: siteUrl },
          { '@type': 'ListItem', position: 2, name: 'คลังความรู้ & กลยุทธ์เซลเพจ', item: `${siteUrl}/blog` },
        ],
      },
      {
        '@type': 'ItemList',
        name: 'รายการบทความ',
        itemListElement: posts.map((post, index) => ({
          '@type': 'ListItem',
          position: (page - 1) * PAGE_SIZE + index + 1,
          url: `${siteUrl}/blog/${post.slug}`,
          name: post.title,
        })),
      },
    ],
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans selection:bg-teal-500 selection:text-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <header className="sticky top-0 z-50 bg-slate-950/90 backdrop-blur-md border-b border-slate-800 shadow-lg shadow-black/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3.5 flex items-center justify-between gap-3">
          <Link href="/" className="flex items-center gap-3 min-h-11">
            <Image
              src="/images/salesdesk-logo-square.png"
              alt="SalesDesk AI Logo"
              width={40}
              height={40}
              className="w-10 h-10 rounded-xl object-contain shadow-lg shadow-teal-500/20 bg-slate-900 border border-slate-700/60 p-1 shrink-0"
            />
            <span className="block leading-tight">
              <span className="text-base font-black tracking-tight text-white block whitespace-nowrap">
                SalesDesk <span className="text-teal-400">Sites</span>
              </span>
              <span className="hidden sm:block text-[10px] text-slate-400 uppercase tracking-widest font-medium whitespace-nowrap">
                Knowledge Hub & Articles
              </span>
            </span>
          </Link>

          <div className="flex items-center gap-2">
            <Link
              href="/"
              className="text-sm font-semibold text-slate-300 hover:text-white transition px-3 py-2 rounded-lg min-h-11 inline-flex items-center"
            >
              หน้าแรก
            </Link>
            <Link
              href="/#pricing"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-teal-500 to-emerald-500 hover:from-teal-600 hover:to-emerald-600 text-slate-950 font-bold text-sm shadow-md transition min-h-11"
            >
              <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
              <span>แพ็กเกจราคา</span>
            </Link>
          </div>
        </div>
      </header>

      <section className="py-16 md:py-24 bg-gradient-to-b from-slate-900 via-slate-950 to-slate-950 border-b border-slate-800 text-center relative overflow-hidden">
        <div className="absolute top-0 left-1/3 w-96 h-96 bg-teal-500/10 rounded-full blur-[140px] pointer-events-none" />

        <div className="max-w-4xl mx-auto px-4 space-y-4 relative z-10">
          <span className="inline-flex items-center gap-2 text-xs font-bold text-teal-400 uppercase tracking-widest bg-teal-950/80 px-3.5 py-1.5 rounded-full border border-teal-500/30">
            <BookOpen className="w-4 h-4" aria-hidden="true" />
            <span>SalesDesk Knowledge Hub</span>
          </span>
          <h1 className="text-3xl sm:text-5xl font-black text-white tracking-tight">
            คลังความรู้ & กลยุทธ์เซลเพจปิดการขาย
          </h1>
          <p className="text-sm sm:text-base text-slate-300 max-w-2xl mx-auto leading-relaxed">
            เจาะลึกจิตวิทยาการปิดการขาย สถาปัตยกรรม Technical SEO ดันติดหน้า 1 Google และสูตรลัดลดค่าแอดด้วย Conversion Tracking ครบวงจร
          </p>
        </div>
      </section>

      <main className="max-w-6xl mx-auto px-4 py-12">
        <nav aria-label="หมวดบทความ" className="mb-10">
          <ul className="flex flex-wrap items-center justify-center gap-2">
            <li>
              <Link
                href="/blog"
                aria-current={!activeCategory ? 'page' : undefined}
                className={`inline-flex items-center min-h-11 px-4 rounded-xl text-sm font-bold transition ${
                  !activeCategory
                    ? 'bg-gradient-to-r from-teal-500 to-emerald-500 text-slate-950'
                    : 'bg-slate-900 text-slate-300 border border-slate-800 hover:text-white'
                }`}
              >
                ทั้งหมด ({allPosts.length})
              </Link>
            </li>
            {categories.map((item) => {
              const count = allPosts.filter((post) => post.category === item).length;
              const isActive = activeCategory === item;
              return (
                <li key={item}>
                  <Link
                    href={buildHref(1, item)}
                    aria-current={isActive ? 'page' : undefined}
                    className={`inline-flex items-center min-h-11 px-4 rounded-xl text-sm font-bold transition ${
                      isActive
                        ? 'bg-gradient-to-r from-teal-500 to-emerald-500 text-slate-950'
                        : 'bg-slate-900 text-slate-300 border border-slate-800 hover:text-white'
                    }`}
                  >
                    {item} ({count})
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {posts.map((post, idx) => (
            <article
              key={post.id}
              className="group relative bg-slate-900/60 border border-slate-800 hover:border-teal-500/40 rounded-3xl overflow-hidden transition-all duration-300 flex flex-col justify-between shadow-xl"
            >
              <div className="block relative aspect-[16/9] w-full overflow-hidden bg-slate-800">
                <Image
                  src={post.featuredImage}
                  alt={post.imageAlt || post.title}
                  fill
                  priority={idx === 0}
                  unoptimized={post.featuredImage.includes('/api/seo/cover')}
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  className="object-cover group-hover:scale-105 transition duration-500"
                />
                <div className="absolute top-3 left-3 bg-slate-950/85 backdrop-blur-md border border-teal-500/30 text-teal-300 text-[11px] font-bold px-3 py-1 rounded-full">
                  {post.category}
                </div>
              </div>

              <div className="p-6 space-y-3 flex-1 flex flex-col justify-between">
                <div className="space-y-2">
                  <h2 className="text-lg font-bold text-white group-hover:text-teal-300 transition line-clamp-2 leading-snug">
                    <Link href={`/blog/${post.slug}`} className="focus:outline-none after:absolute after:inset-0 after:z-20">
                      {post.title}
                    </Link>
                  </h2>
                  <p className="text-sm text-slate-400 line-clamp-3 leading-relaxed">
                    {post.metaDescription}
                  </p>
                </div>

                <div className="pt-4 border-t border-slate-800/80 flex items-center justify-between text-xs text-slate-400">
                  <span className="flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5 text-slate-500" aria-hidden="true" />
                    <time dateTime={post.publishedAt}>{formatThaiDate(post.publishedAt)}</time>
                  </span>
                  <span className="flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5 text-slate-500" aria-hidden="true" />
                    <span>{post.readTime}</span>
                  </span>
                </div>

                <span className="inline-flex items-center gap-1 text-sm text-teal-400 group-hover:text-teal-300 font-bold transition">
                  <span>อ่านบทความ</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" aria-hidden="true" />
                </span>
              </div>
            </article>
          ))}
        </div>

        {filtered.length === 0 && (
          <p className="text-center text-sm text-slate-400 py-16">ยังไม่มีบทความในหมวดนี้</p>
        )}

        {totalPages > 1 && (
          <nav aria-label="แบ่งหน้า" className="mt-12 flex items-center justify-center gap-2">
            {page > 1 && (
              <Link
                href={buildHref(page - 1, activeCategory)}
                rel="prev"
                className="inline-flex items-center gap-1 min-h-11 px-4 rounded-xl bg-slate-900 border border-slate-800 text-sm font-bold text-slate-200 hover:text-white transition"
              >
                <ChevronLeft className="w-4 h-4" aria-hidden="true" />
                ก่อนหน้า
              </Link>
            )}

            {Array.from({ length: totalPages }, (_, index) => index + 1).map((item) => (
              <Link
                key={item}
                href={buildHref(item, activeCategory)}
                aria-current={item === page ? 'page' : undefined}
                aria-label={`หน้า ${item}`}
                className={`inline-flex items-center justify-center min-h-11 min-w-11 px-3 rounded-xl text-sm font-bold transition ${
                  item === page
                    ? 'bg-gradient-to-r from-teal-500 to-emerald-500 text-slate-950'
                    : 'bg-slate-900 border border-slate-800 text-slate-300 hover:text-white'
                }`}
              >
                {item}
              </Link>
            ))}

            {page < totalPages && (
              <Link
                href={buildHref(page + 1, activeCategory)}
                rel="next"
                className="inline-flex items-center gap-1 min-h-11 px-4 rounded-xl bg-slate-900 border border-slate-800 text-sm font-bold text-slate-200 hover:text-white transition"
              >
                ถัดไป
                <ChevronRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            )}
          </nav>
        )}
      </main>

      <PremiumFooter />
    </div>
  );
}
