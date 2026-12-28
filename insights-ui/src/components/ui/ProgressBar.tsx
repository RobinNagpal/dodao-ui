import { cn } from '@/lib/utils';
import { cva } from 'class-variance-authority';
import React from 'react';
import './ProgressBar.scss';

// The track is the page background, so it stays visible on cards in both themes
// (in dark, `border` and `surface-2` are the same colour).
const progressTrack = cva('relative w-full overflow-hidden rounded-full bg-bg ring-1 ring-inset ring-border', {
  variants: {
    size: {
      sm: 'h-2',
      md: 'h-2.5',
    },
  },
  defaultVariants: { size: 'md' },
});

export interface ProgressBarProps {
  processedCount: number;
  totalCount: number;
  /** Optional line above the bar, e.g. "3 of 9 steps done". */
  label?: React.ReactNode;
  /** Shown at the right end of the label row, e.g. "33%". */
  valueLabel?: React.ReactNode;
  /** Names the bar for screen readers, e.g. "AAPL (NASDAQ) report progress". */
  ariaLabel?: string;
  /** Read out instead of the raw numbers, e.g. "3 of 9 steps, 33%". */
  ariaValueText?: string;
  size?: 'sm' | 'md';
  /** Moves a light sweep across the filled part, for work still going. */
  animated?: boolean;
  className?: string;
}

/** A horizontal bar filled to `processedCount / totalCount`. */
export default function ProgressBar({
  processedCount,
  totalCount,
  label,
  valueLabel,
  ariaLabel,
  ariaValueText,
  size = 'md',
  animated = true,
  className,
}: ProgressBarProps): React.JSX.Element {
  const percentage = totalCount > 0 ? Math.min(100, Math.max(0, (processedCount / totalCount) * 100)) : 0;

  return (
    <div className={cn('w-full', className)}>
      {(label || valueLabel) && (
        <div className="mb-1.5 flex items-baseline justify-between gap-3 text-sm">
          <span className="font-medium text-body">{label}</span>
          {valueLabel && <span className="shrink-0 font-semibold tabular-nums text-heading">{valueLabel}</span>}
        </div>
      )}
      <div
        className={progressTrack({ size })}
        role="progressbar"
        aria-valuemin={0}
        aria-valuemax={totalCount}
        aria-valuenow={processedCount}
        aria-valuetext={ariaValueText}
        aria-label={ariaLabel ?? (typeof label === 'string' ? label : undefined)}
      >
        <div className="relative h-full overflow-hidden rounded-full bg-primary transition-[width] duration-500" style={{ width: `${percentage}%` }}>
          {animated && <div className="shimmer absolute inset-0 motion-reduce:hidden" />}
        </div>
      </div>
    </div>
  );
}
