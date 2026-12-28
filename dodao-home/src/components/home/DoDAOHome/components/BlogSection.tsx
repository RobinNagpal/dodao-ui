import BlogCard from '@/components/blogs/BlogCard';
import { blogPosts } from '@/components/blogs/blogPosts';
import { ActionLink, SectionIntro } from './SiteUi';

/** The latest post, with a link to the rest. */
export default function BlogSection() {
  return (
    <section id="blog" className="scroll-mt-20 bg-bg py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <SectionIntro title="From our blog" />
          <ActionLink href="/blogs" variant="secondary" className="flex-none self-start sm:self-auto">
            All posts
          </ActionLink>
        </div>
        <div className="mt-12">
          <BlogCard post={blogPosts[0]} />
        </div>
      </div>
    </section>
  );
}
