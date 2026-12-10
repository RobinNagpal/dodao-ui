import ProgressBar from '@/components/ui/ProgressBar';
import { cn } from '@/lib/utils';
import { ReportGenerationStep, ReportStepState } from '@/types/credits';
import { CheckCircleIcon, ExclamationCircleIcon } from '@heroicons/react/20/solid';
import { ArrowPathIcon } from '@heroicons/react/24/outline';
import { cva } from 'class-variance-authority';
import React from 'react';

const stepRow = cva('flex items-center gap-2 text-sm', {
  variants: {
    state: {
      done: 'text-body',
      running: 'font-medium text-heading',
      waiting: 'text-muted',
      failed: 'text-muted line-through',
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
      return <CheckCircleIcon className="h-4 w-4 shrink-0 text-primary" aria-hidden="true" />;
    case 'running':
      return <ArrowPathIcon className="h-4 w-4 shrink-0 animate-spin text-primary" aria-hidden="true" />;
    case 'failed':
      return <ExclamationCircleIcon className="h-4 w-4 shrink-0 text-muted" aria-hidden="true" />;
    default:
      return <span className="mx-1 h-2 w-2 shrink-0 rounded-full border border-border" aria-hidden="true" />;
  }
}

export interface ReportProgressCardProps {
  /** What is being generated, e.g. a link to "AAPL (NASDAQ)". */
  title: React.ReactNode;
  /** Small line under the title, e.g. "Started Dec 10 · credit reserved". */
  meta?: React.ReactNode;
  finishedSteps: number;
  totalSteps: number;
  percent: number;
  steps: ReportGenerationStep[];
  className?: string;
}

/**
 * One report that is still being generated: a progress bar, "N of M steps
 * done · P%", and every section of the report with where it stands.
 */
export default function ReportProgressCard({ title, meta, finishedSteps, totalSteps, percent, steps, className }: ReportProgressCardProps): React.JSX.Element {
  return (
    <div className={cn('rounded-lg border border-border bg-surface p-4', className)}>
      <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
        <span className="min-w-0 text-base font-semibold text-heading">{title}</span>
        <span className="shrink-0 text-sm font-semibold text-heading">{percent}%</span>
      </div>
      {meta && <div className="mt-0.5 text-xs text-muted">{meta}</div>}

      <ProgressBar
        className="mt-3"
        processedCount={finishedSteps}
        totalCount={totalSteps}
        label={totalSteps > 0 ? `${finishedSteps} of ${totalSteps} steps done` : 'Starting…'}
      />

      {steps.length > 0 && (
        <ol className="mt-3 grid grid-cols-1 gap-x-6 gap-y-1.5 sm:grid-cols-2 lg:grid-cols-3">
          {steps.map((step) => (
            <li key={step.key} className={stepRow({ state: step.state })}>
              <StepIcon state={step.state} />
              <span>{step.label}</span>
              <span className="sr-only"> — {STEP_STATE_LABEL[step.state]}</span>
            </li>
          ))}
        </ol>
      )}
    </div>
  );
}
