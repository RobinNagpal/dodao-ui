import LoopingVideo from '@/components/home/DoDAOHome/components/LoopingVideo';
import { ArrowRightIcon } from '@heroicons/react/24/outline';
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
function WhoDoesWhat({ ai, people, tools, start }: { ai: string; people: string; tools: string; start?: string }) {
  const rows = [
    { label: 'AI will do more of', text: ai },
    { label: 'People will still', text: people },
    { label: 'Tools to learn', text: tools },
    ...(start ? [{ label: 'A first project', text: start }] : []),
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

type Project = {
  title: string;
  /** What to build, step by step. */
  build: string;
  /** The result that proves it works. */
  result: string;
  /** Published work the project builds on. */
  source?: { text: string; href: string };
};

/** Practice projects for one area: some need only a simulator, some a real low-cost arm. */
function Projects({ simulation, arm }: { simulation: Project[]; arm: Project[] }) {
  const groups = [
    { name: 'In simulation only', projects: simulation },
    { name: 'With an SO-101 arm', projects: arm },
  ];
  return (
    <div className="my-8 space-y-8">
      {groups.map((group) => (
        <div key={group.name}>
          <p className="text-base font-semibold text-primary">{group.name}</p>
          <ul className="mt-3 grid gap-4 sm:grid-cols-2">
            {group.projects.map((project) => (
              <li key={project.title} className="flex flex-col bg-bg p-5">
                <p className="text-lg font-semibold leading-snug text-heading">{project.title}</p>
                <p className="mt-2.5 flex-1 text-base leading-7 text-body">{project.build}</p>
                <p className="mt-4 border-t border-border pt-3 text-base leading-7 text-body">
                  <span className="font-semibold text-heading">What to show: </span>
                  {project.result}
                </p>
                {project.source && (
                  <a
                    href={project.source.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-3 text-sm leading-6 text-link underline decoration-link/40 underline-offset-4 hover:decoration-link"
                  >
                    {project.source.text}
                  </a>
                )}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}

/** Boxes joined by arrows, for how something works from start to end. `highlight` is the step the post is about. */
function StepFlow({ steps, highlight, caption }: { steps: { title: string; text: string }[]; highlight?: string; caption?: string }) {
  return (
    <figure className="my-10">
      <ol className="flex flex-col gap-3 sm:flex-row sm:items-stretch">
        {steps.map((step, index) => {
          const active = step.title === highlight;
          return (
            <li key={step.title} className="flex flex-1 flex-col items-center gap-3 sm:flex-row">
              <div className={`h-full w-full p-4 ${active ? 'bg-primary text-primary-text' : 'bg-bg'}`}>
                <p className={`text-base font-semibold leading-snug ${active ? '' : 'text-heading'}`}>{step.title}</p>
                <p className={`mt-1.5 text-sm leading-5 ${active ? 'text-primary-text/90' : 'text-body'}`}>{step.text}</p>
              </div>
              {index < steps.length - 1 && <ArrowRightIcon className="h-4 w-4 flex-none rotate-90 text-muted sm:rotate-0" aria-hidden="true" />}
            </li>
          );
        })}
      </ol>
      {caption && <figcaption className="mt-3 text-sm leading-6 text-muted">{caption}</figcaption>}
    </figure>
  );
}

function DataTable({ columns, rows }: { columns: string[]; rows: string[][] }) {
  return (
    <div className="my-8 overflow-x-auto">
      <table className="w-full text-left text-base leading-7">
        <thead>
          <tr>
            {columns.map((column) => (
              <th key={column} scope="col" className="border-b-2 border-heading py-3 pr-4 align-bottom font-semibold sm:pr-6 text-heading">
                {column}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row[0]}>
              {row.map((cell, index) => (
                <td key={index} className={`border-b border-border py-3 pr-4 align-top sm:pr-6 ${index === 0 ? 'font-medium text-heading' : 'text-body'}`}>
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/** A looping clip of our own work, with what it shows underneath. */
function Clip({ src, poster, label, children }: { src: string; poster: string; label: string; children: ReactNode }) {
  return (
    <figure className="my-10">
      <LoopingVideo src={src} poster={poster} label={label} controls className="block aspect-video w-full bg-viewport object-contain" />
      <figcaption className="mt-3 text-sm leading-6 text-muted [&>p]:my-0 [&>p]:text-sm [&>p]:leading-6 [&>p]:text-muted">{children}</figcaption>
    </figure>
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
  code: ({ children }) => <code className="rounded bg-bg px-1.5 py-0.5 font-mono text-[0.85em] text-heading">{children}</code>,
  pre: ({ children }) => (
    <pre className="my-8 overflow-x-auto bg-viewport p-5 text-sm leading-6 text-on-viewport sm:p-6 [&>code]:bg-transparent [&>code]:p-0 [&>code]:text-[0.85rem] [&>code]:text-on-viewport">
      {children}
    </pre>
  ),
  KeyPoints,
  WhoDoesWhat,
  Projects,
  StepFlow,
  DataTable,
  Clip,
};
