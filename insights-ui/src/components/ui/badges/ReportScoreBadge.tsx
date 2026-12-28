import { getEtfScoreColorClasses, getScoreColorClasses } from '@/utils/score-utils';
import React from 'react';

export interface ReportScoreBadgeProps {
  /** KoalaGains final score; null renders "No score yet". */
  score: number | null;
  /** 25 for a stock, 20 for an ETF; picks the matching colour bands. */
  maxScore: number;
  className?: string;
}

const BASE_CLASSES = 'inline-flex items-baseline gap-1 rounded-md bg-opacity-15 px-2 py-0.5 font-mono text-sm font-semibold tabular-nums';
const EMPTY_CLASSES = 'inline-flex items-center rounded-md bg-bg px-2 py-1 text-xs font-medium text-muted ring-1 ring-inset ring-border';

/** "18/25 · Good" — a stock or ETF score in the same colours as the rest of the site. */
export default function ReportScoreBadge({ score, maxScore, className }: ReportScoreBadgeProps): React.JSX.Element {
  if (score === null) {
    return <span className={[EMPTY_CLASSES, className].filter(Boolean).join(' ')}>No score yet</span>;
  }
  const { textColorClass, bgColorClass, scoreLabel } = maxScore === 20 ? getEtfScoreColorClasses(score) : getScoreColorClasses(score);
  // Plain concatenation, not `cn`: tailwind-merge would drop `bg-opacity-15`
  // next to the dynamic `bg-{color}` (see EtfScoreBadge).
  const classes = [BASE_CLASSES, textColorClass, bgColorClass, className].filter(Boolean).join(' ');
  return (
    <span className={classes} title={`KoalaGains score: ${score}/${maxScore}`}>
      {score}/{maxScore}
      <span className="font-sans text-xs font-medium">· {scoreLabel}</span>
    </span>
  );
}
