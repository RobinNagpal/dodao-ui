import type { MDXComponents } from 'mdx/types';
import { ReactNode } from 'react';
import { headingId } from './postOutline';

/** Short summary at the top of a post. */
function KeyPoints({ children }: { children: ReactNode }) {
  return (
    <div className="my-10 border-l-4 border-primary pl-6 [&>ul]:mb-0 [&>ul]:mt-3">
      <p className="text-lg font-semibold text-heading">In short</p>
      {children}
    </div>
  );
}

/** For one area of work: what AI takes over, what people keep, what to learn, and a first project. */
function WhoDoesWhat({ ai, people, tools, start }: { ai: string; people: string; tools: string; start: string }) {
  const rows = [
    { label: 'AI will do more of', text: ai },
    { label: 'People will still', text: people },
    { label: 'Tools to learn', text: tools },
    { label: 'A first project', text: start },
  ];
  return (
    <dl className="my-7 divide-y divide-border border-y border-border">
      {rows.map((row) => (
        <div key={row.label} className="grid gap-1 py-4 sm:grid-cols-[10rem_1fr] sm:gap-6">
          <dt className="text-base font-semibold text-heading">{row.label}</dt>
          <dd className="text-base leading-7 text-body">{row.text}</dd>
        </div>
      ))}
    </dl>
  );
}

/** How MDX is drawn inside a blog post, plus the extra blocks a post can use without importing them. */
export const blogMdxComponents: MDXComponents = {
  h2: ({ children }) => (
    <h2 id={headingId(String(children))} className="font-display mt-16 scroll-mt-24 text-3xl font-semibold leading-tight text-heading">
      {children}
    </h2>
  ),
  h3: ({ children }) => (
    <h3 id={headingId(String(children))} className="mt-12 scroll-mt-24 text-xl font-semibold leading-snug text-heading">
      {children}
    </h3>
  ),
  p: ({ children }) => <p className="my-5 text-lg leading-8 text-body">{children}</p>,
  ul: ({ children }) => <ul className="my-5 list-disc space-y-2.5 pl-6 text-lg leading-8 text-body marker:text-primary">{children}</ul>,
  ol: ({ children }) => <ol className="my-5 list-decimal space-y-2.5 pl-6 text-lg leading-8 text-body marker:font-medium marker:text-primary">{children}</ol>,
  strong: ({ children }) => <strong className="font-semibold text-heading">{children}</strong>,
  a: ({ href = '', children }) => (
    <a
      href={href}
      {...(href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      className="text-link underline decoration-link/40 underline-offset-4 hover:decoration-link"
    >
      {children}
    </a>
  ),
  KeyPoints,
  WhoDoesWhat,
};
