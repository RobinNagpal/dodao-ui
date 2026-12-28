import { ArrowTopRightOnSquareIcon } from '@heroicons/react/20/solid';
import React from 'react';

export interface ReportTitleLinkProps {
  /** "AAPL (NASDAQ)". */
  label: string;
  /** Report page, opened in a new tab; null when the report no longer exists. */
  href: string | null;
}

/**
 * A report's name as the h3 of its card, linking to the report in a new tab.
 * Shared by the "being generated" and "your reports" cards so both look and
 * behave the same.
 */
export default function ReportTitleLink({ label, href }: ReportTitleLinkProps): React.JSX.Element {
  if (!href) {
    return (
      <h3 className="min-w-0 text-base font-semibold text-heading">
        <span className="block break-words">{label}</span>
        <span className="mt-0.5 block text-xs font-normal text-muted">Report no longer available</span>
      </h3>
    );
  }
  const splitAt = label.lastIndexOf(' ') + 1;
  const head = label.slice(0, splitAt);
  const lastWord = label.slice(splitAt);
  return (
    <h3 className="min-w-0 text-base font-semibold">
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className="group break-words rounded text-heading hover:text-link focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
      >
        {head}
        {/* The last word and the icon never break apart, so the icon can't end up alone on a line. */}
        <span className="whitespace-nowrap">
          {lastWord}
          <ArrowTopRightOnSquareIcon
            className="ml-1.5 inline-block h-4 w-4 align-[-2px] text-muted transition-colors group-hover:text-link"
            aria-hidden="true"
          />
        </span>
        <span className="sr-only"> (opens in a new tab)</span>
      </a>
    </h3>
  );
}
