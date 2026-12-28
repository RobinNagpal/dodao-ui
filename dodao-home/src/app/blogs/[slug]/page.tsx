import BlogPostPage from '@/components/blogs/BlogPostPage';
import { blogPosts, getBlogPost } from '@/components/blogs/blogPosts';
import { SITE_SOCIAL_IMAGE, SITE_URL } from '@/utils/siteConfig';
import { Metadata } from 'next';
import { notFound } from 'next/navigation';

// Static export: only the listed posts are generated; any other slug 404s.
export const dynamicParams = false;

type BlogPostArgs = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata(args: BlogPostArgs): Promise<Metadata> {
  const post = getBlogPost((await args.params).slug);
  if (!post) return {};
  const title = `${post.title} | DoDAO`;
  const url = `${SITE_URL}/blogs/${post.slug}`;
  const images = [SITE_SOCIAL_IMAGE];
  return {
    title,
    description: post.summary,
    alternates: { canonical: url },
    openGraph: { title: post.title, description: post.summary, url, type: 'article', publishedTime: post.date, siteName: 'DoDAO', images },
    twitter: { card: 'summary_large_image', title: post.title, description: post.summary, images, site: '@dodao_io' },
  };
}

export default async function BlogPostRoute(args: BlogPostArgs) {
  const post = getBlogPost((await args.params).slug);
  if (!post) notFound();
  return <BlogPostPage post={post} />;
}
