'use client';

import Stack from '@/components/ui/containers/Stack';
import ReportProgressCard from '@/components/ui/credits/ReportProgressCard';
import { CreditTransactionResponse } from '@/types/credits';
import { formatLocalDateTime } from '@/utils/credits/credit-format';
import React from 'react';

export interface ReportsInProgressProps {
  /** The user's runs still being generated, newest first. */
  runs: CreditTransactionResponse[];
}

/** The reports a user paid for that are still being generated, newest first, each with a progress bar and its step list. */
export default function ReportsInProgress({ runs }: ReportsInProgressProps): React.JSX.Element {
  return (
    <Stack gap="lg">
      {runs.map((run) => {
        const meta = `Started ${formatLocalDateTime(run.createdAt)} · 1 credit held, charged only when the full report is ready`;
        // A run whose request can't be read yet still shows, as "Starting…".
        const progress = run.progress ?? { finishedSteps: 0, totalSteps: 0, percent: 0, steps: [] };
        return (
          <ReportProgressCard
            key={run.id}
            label={run.reportLabel ?? run.description}
            href={run.reportHref}
            meta={meta}
            finishedSteps={progress.finishedSteps}
            totalSteps={progress.totalSteps}
            percent={progress.percent}
            steps={progress.steps}
            failureNote="A failed step is retried once. If the report still can't be completed, your credit is returned and you aren't charged."
          />
        );
      })}
    </Stack>
  );
}
