import { Footer } from '@/components/home/DoDAOHome/components/Footer';
import StartProject from '@/components/home/DoDAOHome/components/StartProject';
import { SITE_URL } from '@/utils/siteConfig';
import { blogMdxComponents } from './blogMdxComponents';
import BlogCard from './BlogCard';
import { BlogPost, blogPosts, formatPostDate } from './blogPosts';
import { postContent } from './postContent';
import { getPostOutline } from './postOutline';

/** One centered reading column, shared by the header and the body so their edges line up. */
const COLUMN = 'mx-auto max-w-[50rem] px-4 sm:px-8';

export default function BlogPostPage({ post }: { post: BlogPost }) {
  const Content = postContent[post.slug];
  const otherPosts = blogPosts.filter((other) => other.slug !== post.slug).slice(0, 2);
  const { headings, readingMinutes } = getPostOutline(post.slug);
  const publisher = { '@type': 'Organization', name: 'DoDAO', url: SITE_URL };
  const structuredData = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.title,
    description: post.summary,
    datePublished: post.date,
    mainEntityOfPage: `${SITE_URL}/blogs/${post.slug}`,
    author: publisher,
    publisher,
  };

  return (
    <div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
      <article>
        <header className="dodao-glow bg-bg">
          <div className={`${COLUMN} pb-14 pt-14 lg:pb-20 lg:pt-20`}>
            <nav aria-label="Breadcrumb" className="text-sm text-muted">
              <a href="/blogs" className="hover:text-heading">
                Blog
              </a>
              <span className="mx-2" aria-hidden="true">
                /
              </span>
              <span className="text-accent">{post.topic}</span>
            </nav>
            <h1 className="font-display mt-5 text-balance text-4xl font-semibold leading-[1.06] text-heading sm:text-5xl">{post.title}</h1>
            <p className="mt-6 text-lg leading-8 text-body sm:text-xl sm:leading-9">{post.summary}</p>
            <p className="mt-8 text-sm text-muted">
              By DoDAO, <time dateTime={post.date}>{formatPostDate(post.date)}</time>. {readingMinutes} minute read.
            </p>
          </div>
        </header>

        <div className="dodao-light bg-surface">
          <div className={`${COLUMN} py-12 lg:py-16`}>
            <nav aria-label="In this post" className="mb-12 border-b border-border pb-10">
              <p className="text-lg font-semibold text-heading">In this post</p>
              <ol className="mt-4 list-decimal gap-x-10 pl-6 marker:text-muted sm:columns-2">
                {headings.map((heading) => (
                  <li key={heading.id} className="break-inside-avoid py-1 pl-1 text-base leading-6">
                    <a href={`#${heading.id}`} className="text-link underline-offset-4 hover:underline">
                      {heading.title}
                    </a>
                  </li>
                ))}
              </ol>
            </nav>
            <div className="[&>*:first-child]:mt-0">
              <Content components={blogMdxComponents} />
            </div>
          </div>
        </div>
      </article>
      {otherPosts.length > 0 && (
        <section className="dodao-light bg-bg py-16 sm:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <h2 className="font-display text-3xl font-semibold text-heading">More from the blog</h2>
            <ul className="mt-8 space-y-6">
              {otherPosts.map((other) => (
                <li key={other.slug}>
                  <BlogCard post={other} />
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}
      <StartProject />
      <Footer showSiteLinks />
    </div>
  );
}
