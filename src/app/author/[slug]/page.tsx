import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, User, BadgeCheck } from 'lucide-react';
import PremiumFooter from '@/components/Footer';
import { getAllPosts } from '@/lib/posts';
import { getAuthorBySlug } from '@/lib/authors';
import { formatThaiDate } from '@/lib/seo-text';

const siteUrl = 'https://sites.salesdesk-ai.com';

interface Props {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return [{ slug: 'salesdesk-ai-team' }];
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const author = getAuthorBySlug(slug);
  if (!author) return { title: 'ไม่พบผู้เขียน | SalesDesk Sites' };

  const canonical = `${siteUrl}/author/${author.slug}`;
  return {
    title: `${author.name} — ${author.role}`,
    description: author.bio.slice(0, 155),
    alternates: { canonical },
    openGraph: {
      title: `${author.name} — ${author.role}`,
      description: author.bio.slice(0, 155),
      url: canonical,
      type: 'profile',
      siteName: 'SalesDesk Sites',
      locale: 'th_TH',
      images: [
        {
          url: '/images/salesdesk-logo-square.png',
          width: 512,
          height: 512,
          alt: author.name,
        },
      ],
    },
  };
}

export default async function AuthorPage({ params }: Props) {
  const { slug } = await params;
  const author = getAuthorBySlug(slug);
  if (!author) notFound();

  const posts = getAllPosts().filter((post) => post.author === author.name);
  const canonical = `${siteUrl}/author/${author.slug}`;

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'ProfilePage',
        '@id': canonical,
        url: canonical,
        name: `${author.name} — ${author.role}`,
      },
      {
        '@type': 'Person',
        '@id': `${canonical}#person`,
        name: author.name,
        jobTitle: author.role,
        description: author.bio,
        url: canonical,
        knowsAbout: author.expertise,
        worksFor: {
          '@type': 'Organization',
          name: 'SalesDesk Sites',
          url: siteUrl,
        },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'หน้าแรก', item: siteUrl },
          { '@type': 'ListItem', position: 2, name: 'คลังความรู้', item: `${siteUrl}/blog` },
          { '@type': 'ListItem', position: 3, name: author.name, item: canonical },
        ],
      },
    ],
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <header className="sticky top-0 z-40 border-b border-slate-800/80 bg-slate-950/90 backdrop-blur-md">
        <div className="max-w-4xl mx-auto px-4 py-4 flex items-center justify-between gap-3">
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 text-sm font-semibold text-slate-400 hover:text-teal-400 transition min-h-11"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>กลับสู่คลังบทความ</span>
          </Link>
          <Link href="/#pricing" className="text-sm font-bold text-teal-400 hover:text-teal-300 transition">
            บริการรับทำเซลเพจ เริ่มต้น ฿2,990 →
          </Link>
        </div>
      </header>

      <main className="max-w-3xl mx-auto px-4 py-12 space-y-10">
        <section className="space-y-4">
          <div className="flex items-center gap-4">
            <Image
              src="/images/salesdesk-logo-square.png"
              alt={`โลโก้ ${author.name}`}
              width={64}
              height={64}
              className="w-16 h-16 rounded-2xl object-contain bg-slate-900 border border-slate-700/60 p-1.5"
            />
            <div>
              <h1 className="text-2xl sm:text-3xl font-black text-white">{author.name}</h1>
              <p className="text-sm font-semibold text-teal-400 flex items-center gap-1.5 mt-1">
                <BadgeCheck className="w-4 h-4" aria-hidden="true" />
                {author.role}
              </p>
            </div>
          </div>

          <p className="text-sm sm:text-base text-slate-300 leading-relaxed">{author.bio}</p>

          <ul className="flex flex-wrap gap-2 pt-1">
            {author.expertise.map((item) => (
              <li
                key={item}
                className="text-xs font-semibold text-slate-300 bg-slate-900 border border-slate-700 rounded-full px-3 py-1"
              >
                {item}
              </li>
            ))}
          </ul>
        </section>

        <section className="space-y-4">
          <h2 className="text-lg font-bold text-white flex items-center gap-2">
            <User className="w-4 h-4 text-teal-400" aria-hidden="true" />
            บทความโดย {author.name} ({posts.length})
          </h2>

          <ul className="space-y-2">
            {posts.map((post) => (
              <li key={post.slug}>
                <Link
                  href={`/blog/${post.slug}`}
                  className="block rounded-2xl border border-slate-800 bg-slate-900/60 p-4 hover:border-teal-500/40 transition"
                >
                  <span className="block text-sm font-bold text-white leading-snug">{post.title}</span>
                  <span className="mt-1 block text-xs text-slate-400">
                    {formatThaiDate(post.publishedAt)} · อ่าน {post.readTime}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      </main>

      <PremiumFooter />
    </div>
  );
}
