import ProgressBar from '@/components/ui/ProgressBar';
import { cn } from '@/lib/utils';
import { ReportGenerationStep, ReportStepState } from '@/types/credits';
import { CheckCircleIcon, ExclamationCircleIcon } from '@heroicons/react/20/solid';
import { ArrowPathIcon } from '@heroicons/react/24/outline';
import { cva } from 'class-variance-authority';
import React from 'react';
import ReportTitleLink from '@/components/ui/credits/ReportTitleLink';

const stepRow = cva('flex min-w-0 items-start gap-2 text-sm', {
  variants: {
    state: {
      done: 'text-body',
      running: 'font-medium text-heading',
      waiting: 'text-muted',
      failed: 'text-body',
    },
  },
});

const STEP_STATE_LABEL: Record<ReportStepState, string> = {
  done: 'done',
  running: 'in progress',
  waiting: 'waiting',
  failed: 'failed',
};

function StepIcon({ state }: { state: ReportStepState }): React.JSX.Element {
  switch (state) {
    case 'done':
      return <CheckCircleIcon className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />;
    case 'running':
      return <ArrowPathIcon className="mt-0.5 h-4 w-4 shrink-0 text-primary motion-safe:animate-spin" aria-hidden="true" />;
    case 'failed':
      return <ExclamationCircleIcon className="mt-0.5 h-4 w-4 shrink-0 text-red-500" aria-hidden="true" />;
    default:
      return <span className="mx-[3px] mt-[5px] h-2.5 w-2.5 shrink-0 rounded-full border-2 border-muted opacity-60" aria-hidden="true" />;
  }
}

export interface ReportProgressCardProps {
  /** "AAPL (NASDAQ)". */
  label: string;
  /** Report page, opened in a new tab; null when it no longer exists. */
  href: string | null;
  /** Small line under the title, e.g. "Started Dec 10, 9:05 AM · 1 credit held". */
  meta?: React.ReactNode;
  finishedSteps: number;
  totalSteps: number;
  percent: number;
  steps: ReportGenerationStep[];
  /** Shown under the bar when some steps failed, e.g. what that means for the charge. */
  failureNote?: React.ReactNode;
  className?: string;
}

/**
 * One report that is still being generated: a progress bar, "N of M steps
 * done" with the percentage, and every section of the report with where it stands.
 */
export default function ReportProgressCard({
  label,
  href,
  meta,
  finishedSteps,
  totalSteps,
  percent,
  steps,
  failureNote,
  className,
}: ReportProgressCardProps): React.JSX.Element {
  const failedSteps = steps.filter((step) => step.state === 'failed').length;
  const doneSteps = finishedSteps - failedSteps;
  const stepsLabel = totalSteps > 0 ? `${doneSteps} of ${totalSteps} steps done${failedSteps > 0 ? ` · ${failedSteps} failed` : ''}` : 'Starting…';

  return (
    <article className={cn('rounded-lg border border-border bg-surface-2 p-4 sm:p-5', className)}>
      <ReportTitleLink label={label} href={href} />
      {meta && <p className="mt-1 text-xs text-muted">{meta}</p>}

      <ProgressBar
        className="mt-4"
        processedCount={finishedSteps}
        totalCount={totalSteps}
        label={stepsLabel}
        valueLabel={totalSteps > 0 ? `${percent}%` : undefined}
        ariaLabel={`${label} report progress`}
        ariaValueText={totalSteps > 0 ? `${stepsLabel}, ${percent}%` : 'Starting'}
      />
      {failedSteps > 0 && failureNote && <p className="mt-2 text-xs text-muted">{failureNote}</p>}

      {steps.length > 0 && (
        <ol className="mt-4 grid grid-cols-1 gap-x-4 gap-y-2 min-[440px]:grid-cols-2 lg:grid-cols-3">
          {steps.map((step) => (
            <li key={step.key} className={stepRow({ state: step.state })}>
              <StepIcon state={step.state} />
              <span className="min-w-0 leading-snug">{step.label}</span>
              {step.state === 'failed' ? (
                <span className="shrink-0 pt-px text-xs text-red-500">(failed)</span>
              ) : (
                <span className="sr-only"> — {STEP_STATE_LABEL[step.state]}</span>
              )}
            </li>
          ))}
        </ol>
      )}
    </article>
  );
}
