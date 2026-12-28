import fs from 'fs';
import path from 'path';

export function headingId(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
}

const WORDS_PER_MINUTE = 220;

/** Section headings and reading time, read from the post's MDX file at build time. */
export function getPostOutline(slug: string): { headings: { id: string; title: string }[]; readingMinutes: number } {
  const source = fs.readFileSync(path.join(process.cwd(), 'src', 'components', 'blogs', 'posts', slug, 'content.mdx'), 'utf8');
  const headings = Array.from(source.matchAll(/^## (.+)$/gm)).map((match) => ({ id: headingId(match[1]), title: match[1] }));
  const words = source
    .replace(/^import .+$/gm, '')
    .replace(/\]\([^)]+\)/g, ']')
    .split(/\s+/).length;
  return { headings, readingMinutes: Math.max(1, Math.round(words / WORDS_PER_MINUTE)) };
}
