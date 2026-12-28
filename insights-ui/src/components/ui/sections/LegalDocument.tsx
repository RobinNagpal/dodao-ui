import { cn } from '@/lib/utils';
import React from 'react';

export interface LegalDocumentSectionLink {
  id: string;
  title: string;
}

export interface LegalDocumentProps {
  title: string;
  /** Shown under the title as "Last updated: …". */
  lastUpdated: string;
  /** Short lead paragraph(s) above the contents list. */
  intro: React.ReactNode;
  /** When given, renders an "On this page" list of anchor links to each section. */
  sections?: LegalDocumentSectionLink[];
  children: React.ReactNode;
  className?: string;
}

/**
 * Long-form legal page chrome (Privacy Policy, Terms of Service): a surface card with the
 * page title, last-updated date, a lead paragraph, an optional "On this page" index, then the
 * numbered `LegalSection`s. All colors are theme tokens, so it follows the light/dark switch.
 */
export default function LegalDocument({ title, lastUpdated, intro, sections, children, className }: LegalDocumentProps): React.JSX.Element {
  return (
    <div className="py-6">
      <article className={cn('mx-auto max-w-4xl rounded-lg border border-border bg-surface p-5 shadow-sm sm:p-8 md:p-10', className)}>
        <header className="border-b border-border pb-6">
          <h1 className="text-3xl font-semibold tracking-tight text-heading sm:text-4xl">{title}</h1>
          <p className="mt-2 text-sm text-muted">Last updated: {lastUpdated}</p>
          <div className="mt-5 space-y-4 text-base leading-relaxed text-body">{intro}</div>
        </header>

        {sections && sections.length > 0 && (
          <nav aria-label="On this page" className="mt-6 rounded-md bg-surface-2 p-5">
            <p className="text-sm font-semibold text-heading">On this page</p>
            <ol className="mt-3 grid list-decimal gap-x-8 gap-y-1.5 pl-5 text-sm text-muted sm:grid-cols-2">
              {sections.map((s) => (
                <li key={s.id}>
                  <a href={`#${s.id}`} className="link-color hover:underline">
                    {s.title}
                  </a>
                </li>
              ))}
            </ol>
          </nav>
        )}

        <div className="mt-8 space-y-10">{children}</div>
      </article>
    </div>
  );
}

export interface LegalSectionProps {
  id: string;
  number: number;
  title: string;
  children: React.ReactNode;
  className?: string;
}

/** One numbered section of a `LegalDocument`; `id` is the anchor the contents list links to. */
export function LegalSection({ id, number, title, children, className }: LegalSectionProps): React.JSX.Element {
  return (
    <section id={id} aria-labelledby={`${id}-heading`} className={cn('scroll-mt-24', className)}>
      <h2 id={`${id}-heading`} className="text-xl font-semibold text-heading sm:text-2xl">
        <span className="mr-2 text-muted">{number}.</span>
        {title}
      </h2>
      <div className="mt-4 space-y-4 text-base leading-relaxed text-body">{children}</div>
    </section>
  );
}

/** Sub-heading inside a `LegalSection` (e.g. "Information you give us"). */
export function LegalSubheading({ children, className }: { children: React.ReactNode; className?: string }): React.JSX.Element {
  return <h3 className={cn('pt-2 text-lg font-semibold text-heading', className)}>{children}</h3>;
}
