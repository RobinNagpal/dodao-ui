/**
 * Every blog post on dodao.io, newest first. Used by the /blogs index, the post pages, the
 * homepage section and the sitemap.
 *
 * To add a post: write `posts/<slug>/content.mdx`, add its details here, and register the
 * content in `postContent.ts`.
 */
export type BlogPost = {
  /** URL slug, and the name of the post's folder under `posts/`. */
  slug: string;
  title: string;
  /** Shown under the title, on cards, and as the search description. */
  summary: string;
  topic: string;
  /** Publish date, YYYY-MM-DD. */
  date: string;
  /** The post's main number, drawn on its card. */
  keyFigure: { value: string; label: string };
};

export const blogPosts: BlogPost[] = [
  {
    slug: 'robotics-software-focus-2027',
    title: 'What to focus on in robotics software in 2027',
    summary:
      'AI can now write much of the code a robot needs. It still struggles to show that the robot works. Here are five specific software jobs where we expect people to be needed for the next three to five years, and how to start in each one.',
    topic: 'Robotics careers',
    date: '2026-12-28',
    keyFigure: { value: '1 in 8', label: 'attempts finished by the best general robot model in a 2026 test on real robots' },
  },
];

export function getBlogPost(slug: string): BlogPost | undefined {
  return blogPosts.find((post) => post.slug === slug);
}

export function formatPostDate(date: string): string {
  return new Date(`${date}T00:00:00Z`).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' });
}
