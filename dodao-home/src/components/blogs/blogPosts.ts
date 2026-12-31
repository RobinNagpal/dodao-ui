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
    slug: 'test-robot-ai',
    title: 'How to test robot AI and find out why it failed',
    summary:
      'A team has trained a new version of the AI that controls its robot. Should it replace the old one? Six problems that lead to the wrong answer, how to fix and check each one, a service you could sell, and two complete projects with an arm that pulls a broken drive out of a rack.',
    topic: 'Testing robot AI',
    date: '2026-12-29',
    keyFigure: {
      value: '2 cm',
      label: 'is how far a camera moved in one test on a real arm. The AI was the same, but its success at folding a towel fell from 100% to 40%.',
    },
  },
  {
    slug: 'robot-training-data',
    title: 'How to clean training data for robots',
    summary:
      'Robots learn by copying recorded examples, including the bad ones. Should you delete those, repair them, or record more? Eight problems with training data, each with a real case and a way to fix it, a service you could sell, and two complete projects with an arm that lays a cable into clips.',
    topic: 'Robot training data',
    date: '2026-12-29',
    keyFigure: {
      value: '60%',
      label: 'of the examples were enough. Robots trained on the best ones did better than robots trained on all of them, in a study published in 2026.',
    },
  },
  {
    slug: 'one-robot-job',
    title: 'How to make a robot do one real job',
    summary:
      'A free AI model and an arm you can buy are not enough for a real customer. A short guide in simple English: how to choose the job, how good it has to be, what you could sell, and two projects to build.',
    topic: 'Robots at work',
    date: '2026-12-29',
    keyFigure: {
      value: '2,535',
      label: 'examples from its own factory were not enough for Siemens. Its robot still did not meet expectations at one packing job.',
    },
  },
  {
    slug: 'robot-force-control',
    title: 'How to teach a robot how hard to press',
    summary:
      'Most robot AI knows where to move, but not how hard to press. A short guide in simple English: how a robot can feel, how it should react, what you could sell, and two projects to build.',
    topic: 'Force control',
    date: '2026-12-29',
    keyFigure: {
      value: '66%',
      label: 'of tries worked for a robot AI that can feel, against 31% for a well-known one that cannot, in five jobs that need touch.',
    },
  },
  {
    slug: 'robot-safety-guard',
    title: 'How to build a safety guard around an AI robot model',
    summary:
      "A guard is the code that checks every movement a robot's AI asks for before the motors get it. Can you leave it switched on? Six problems with guards, how to fix and check each one, a service you could sell, and two complete projects with an arm that empties a 3D printer.",
    topic: 'Robot safety',
    date: '2026-12-28',
    keyFigure: { value: '91%', label: 'of attempts without a collision once a guard was added, up from 23%, in a study published in 2026' },
  },
  {
    slug: 'robotics-software-focus-2027',
    title: 'What to focus on in robotics software in 2027',
    summary:
      "We compared ten areas of robotics software for a new startup or a new engineer, and picked five. Here is how we scored them, what you could sell in each one, why AI won't take it over soon, and real robot projects that need it.",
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
