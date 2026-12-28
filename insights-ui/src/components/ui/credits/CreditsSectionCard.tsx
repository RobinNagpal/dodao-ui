import { cn } from '@/lib/utils';
import React from 'react';

export interface CreditsSectionCardProps {
  /** Section title, rendered as an h2. */
  title: React.ReactNode;
  /** One muted line under the title. */
  description?: React.ReactNode;
  /** Pinned to the right of the title on wide screens, e.g. a count. */
  aside?: React.ReactNode;
  /** Shown between the header and the body, e.g. a low-balance warning. */
  notice?: React.ReactNode;
  /** Anchor id, so other parts of the page can link to this section. */
  id?: string;
  children: React.ReactNode;
  className?: string;
}

/**
 * One section of the credits page: a bordered, padded card with a title, an
 * optional description and the section's content. Keeps every section on the
 * page the same shape and spacing.
 */
export default function CreditsSectionCard({ title, description, aside, notice, id, children, className }: CreditsSectionCardProps): React.JSX.Element {
  return (
    <section id={id} className={cn('scroll-mt-24 rounded-xl border border-border bg-surface p-4 shadow-sm sm:p-6', className)}>
      <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
        <div className="min-w-0 flex-1">
          <h2 className="text-lg font-semibold text-heading">{title}</h2>
          {description && <p className="mt-1 text-sm text-muted">{description}</p>}
        </div>
        {aside && <div className="shrink-0 text-sm text-muted">{aside}</div>}
      </div>
      {notice && <div className="mt-4">{notice}</div>}
      <div className="mt-5">{children}</div>
    </section>
  );
}
