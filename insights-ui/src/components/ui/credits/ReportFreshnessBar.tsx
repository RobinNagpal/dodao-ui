import { cn } from '@/lib/utils';
import { ClockIcon } from '@heroicons/react/24/outline';
import React from 'react';

export interface ReportFreshnessBarProps {
  /** Formatted date the report was last generated, or null when never generated. */
  generatedAt: string | null;
  /** The regenerate button, placed right after the date. */
  action?: React.ReactNode;
  /** Optional status after the date, e.g. the viewer's own regeneration badge. */
  note?: React.ReactNode;
  /**
   * Optional line under the date, e.g. an invitation to regenerate an older
   * report. Marked `data-nosnippet` so search engines never quote it as the
   * page's description: it is a call to action, not part of the analysis.
   */
  hint?: React.ReactNode;
  className?: string;
}

/**
 * The single "Report generated on …" line shown above a report: the date, the
 * regenerate button right beside it, and the viewer's own regeneration status.
 * An optional hint line sits underneath.
 */
export default function ReportFreshnessBar({ generatedAt, action, note, hint, className }: ReportFreshnessBarProps): React.JSX.Element {
  return (
    <div className={cn('mb-4 text-sm text-muted', className)}>
      <div className="flex flex-wrap items-center gap-x-2 gap-y-1.5">
        {/* Icon and date as one unit, so a wrapping date never leaves the icon on a line of its own. */}
        <span className="flex min-w-0 items-start gap-2">
          <ClockIcon className="mt-0.5 h-4 w-4 flex-shrink-0" aria-hidden="true" />
          <span>{generatedAt ? `Report generated on ${generatedAt}` : 'This report has not been generated yet'}</span>
        </span>
        {action && <span className="ml-1 inline-flex">{action}</span>}
        {note && (
          <>
            <span aria-hidden="true">·</span>
            <span className="inline-flex flex-wrap items-center gap-x-2">{note}</span>
          </>
        )}
      </div>
      {hint && (
        <p className="mt-1.5 pl-6 text-xs text-muted" data-nosnippet="">
          {hint}
        </p>
      )}
    </div>
  );
}
