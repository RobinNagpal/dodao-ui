import { Footer } from '@/components/home/DoDAOHome/components/Footer';
import BlogCard from './BlogCard';
import { blogPosts } from './blogPosts';

export const BLOG_LEAD = 'What we are learning about robots, the software that runs them and the people who build them, with the data behind it.';

export default function BlogsIndexPage() {
  return (
    <div>
      <section className="dodao-glow bg-bg">
        <div className="mx-auto max-w-7xl px-4 pb-16 pt-16 sm:px-6 lg:px-8 lg:pt-24">
          <h1 className="font-display text-4xl font-semibold leading-[1.04] text-heading sm:text-5xl lg:text-6xl">Blog</h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-body">{BLOG_LEAD}</p>
        </div>
      </section>
      <section className="dodao-light bg-bg py-16 sm:py-20">
        <ul className="mx-auto max-w-7xl space-y-6 px-4 sm:px-6 lg:px-8">
          {blogPosts.map((post) => (
            <li key={post.slug}>
              <BlogCard post={post} />
            </li>
          ))}
        </ul>
      </section>
      <Footer showSiteLinks />
    </div>
  );
}
