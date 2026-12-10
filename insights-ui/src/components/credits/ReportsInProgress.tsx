'use client';

import Stack from '@/components/ui/containers/Stack';
import ReportProgressCard from '@/components/ui/credits/ReportProgressCard';
import Heading from '@/components/ui/Heading';
import Text from '@/components/ui/Text';
import TextLink from '@/components/ui/TextLink';
import { CreditTransactionResponse } from '@/types/credits';
import { formatShortDate } from '@/utils/credits/credit-format';
import React from 'react';

export interface ReportsInProgressProps {
  /** The user's runs still being generated, newest first. */
  runs: CreditTransactionResponse[];
}

/**
 * The reports a user paid for that are still being generated, newest first,
 * each with a progress bar and its step list. Rendered at the top of the
 * credits page, where the user lands right after starting a report.
 */
export default function ReportsInProgress({ runs }: ReportsInProgressProps): React.JSX.Element | null {
  if (runs.length === 0) return null;

  return (
    <Stack gap="md">
      <Stack gap="xs">
        <Heading as="h2" size="lg">
          Reports being generated
        </Heading>
        <Text tone="muted" size="sm">
          A full report can take up to an hour. This page updates on its own, and we&apos;ll email you when each report is ready.
        </Text>
      </Stack>
      {runs.map((run) => {
        const label = run.reportLabel ?? run.description;
        const title = run.reportHref ? <TextLink href={run.reportHref}>{label}</TextLink> : label;
        const meta = `Started ${formatShortDate(run.createdAt)} · 1 credit reserved, charged only when the report is ready`;
        // A run whose request can't be read yet still shows, with an empty bar.
        const progress = run.progress ?? { finishedSteps: 0, totalSteps: 0, percent: 0, steps: [] };
        return (
          <ReportProgressCard
            key={run.id}
            title={title}
            meta={meta}
            finishedSteps={progress.finishedSteps}
            totalSteps={progress.totalSteps}
            percent={progress.percent}
            steps={progress.steps}
          />
        );
      })}
    </Stack>
  );
}
