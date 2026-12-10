import { cn } from '@/lib/utils';
import { cva } from 'class-variance-authority';
import React from 'react';
import './ProgressBar.scss';

const progressTrack = cva('relative w-full overflow-hidden rounded-full bg-surface-2', {
  variants: {
    size: {
      sm: 'h-2',
      md: 'h-3',
    },
  },
  defaultVariants: { size: 'md' },
});

export interface ProgressBarProps {
  processedCount: number;
  totalCount: number;
  /** Optional line above the bar, e.g. "3 of 9 steps done". */
  label?: React.ReactNode;
  size?: 'sm' | 'md';
  /** Moves a light sweep across the filled part, for work still going. */
  animated?: boolean;
  className?: string;
}

/** A horizontal bar filled to `processedCount / totalCount`. */
export default function ProgressBar({ processedCount, totalCount, label, size = 'md', animated = true, className }: ProgressBarProps): React.JSX.Element {
  const percentage = totalCount > 0 ? Math.min(100, Math.max(0, (processedCount / totalCount) * 100)) : 0;

  return (
    <div className={cn('w-full', className)}>
      {label && <div className="mb-1 text-sm font-medium text-body">{label}</div>}
      <div
        className={progressTrack({ size })}
        role="progressbar"
        aria-valuemin={0}
        aria-valuemax={totalCount}
        aria-valuenow={processedCount}
        aria-label={typeof label === 'string' ? label : undefined}
      >
        <div className="relative h-full overflow-hidden rounded-full bg-primary transition-[width] duration-500" style={{ width: `${percentage}%` }}>
          {animated && <div className="shimmer absolute inset-0" />}
        </div>
      </div>
    </div>
  );
}
