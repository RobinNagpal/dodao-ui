import { ArrowRightIcon } from '@heroicons/react/24/outline';
import { BlogPost, formatPostDate } from './blogPosts';

/** Wide card linking to a post: its main number on the left, what it is about on the right. */
export default function BlogCard({ post }: { post: BlogPost }) {
  return (
    <a
      href={`/blogs/${post.slug}`}
      className="group grid overflow-hidden rounded-3xl bg-surface ring-1 ring-border transition hover:shadow-lg hover:shadow-primary/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary md:grid-cols-[2fr_3fr]"
    >
      <div className="flex flex-col justify-center bg-primary p-7 text-primary-text sm:p-10">
        <p className="font-display text-5xl font-semibold leading-none lg:text-6xl">{post.keyFigure.value}</p>
        <p className="mt-4 max-w-xs text-base leading-6 text-primary-text/90">{post.keyFigure.label}</p>
      </div>
      <div className="flex flex-col p-7 sm:p-10">
        <p className="text-sm text-muted">
          {post.topic}, <time dateTime={post.date}>{formatPostDate(post.date)}</time>
        </p>
        <h3 className="font-display mt-3 text-2xl font-semibold leading-tight text-heading sm:text-3xl">{post.title}</h3>
        <p className="mt-4 flex-1 text-base leading-7 text-body">{post.summary}</p>
        <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-link">
          Read the post
          <ArrowRightIcon className="h-4 w-4 transition group-hover:translate-x-0.5" aria-hidden="true" />
        </span>
      </div>
    </a>
  );
}
