import BlogsIndexPage, { BLOG_LEAD } from '@/components/blogs/BlogsIndexPage';
import { SITE_SOCIAL_IMAGE, SITE_URL } from '@/utils/siteConfig';
import { Metadata } from 'next';

const title = 'Blog | DoDAO';
const url = `${SITE_URL}/blogs`;

export const metadata: Metadata = {
  title,
  description: BLOG_LEAD,
  alternates: { canonical: url },
  openGraph: { title, description: BLOG_LEAD, url, type: 'website', siteName: 'DoDAO', images: [SITE_SOCIAL_IMAGE] },
};

export default function BlogsRoute() {
  return <BlogsIndexPage />;
}
