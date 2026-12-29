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
    slug: 'replay-robot-failures',
    title: 'How to replay a robot failure from its logs',
    summary:
      'When a robot fails far away, its log is often all you have. We tried to repeat 200 simulated crashes from their logs, to show what to record, how to find the cause, and why a quick fix can hide the real problem.',
    topic: 'Fleet operations',
    date: '2026-12-28',
    keyFigure: { value: '177 of 200', label: 'crashes repeated from their logs in our simulation, up from 4 with the recorded commands alone' },
  },
  {
    slug: 'robot-safety-guard',
    title: 'How to build a safety guard around an AI robot model',
    summary:
      'A guard is the code that checks every movement an AI model asks for before the motors get it. Here is how it works, what happened when we built a small one, where guards fail, and a four-week plan to build your own.',
    topic: 'Robot safety',
    date: '2026-12-28',
    keyFigure: { value: '91%', label: 'of attempts without a collision once a guard was added, up from 23%, in a 2026 simulated test' },
  },
  {
    slug: 'robotics-software-focus-2027',
    title: 'What to focus on in robotics software in 2027',
    summary:
      'We compared ten areas of robotics software for a new startup or a new engineer, and picked five. Here is how we scored them, what you could sell in each one, and ten projects to build in a free simulator and then on a low-cost robot arm.',
    topic: 'Robotics careers',
    date: '2026-12-28',
    keyFigure: {
      value: '37%',
      label: 'is the most any AI finished of tasks with two or three steps, in a December 2026 test on real robots. A person driving the arm finished 77%.',
    },
  },
];

export function getBlogPost(slug: string): BlogPost | undefined {
  return blogPosts.find((post) => post.slug === slug);
}

export function formatPostDate(date: string): string {
  return new Date(`${date}T00:00:00Z`).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' });
}
