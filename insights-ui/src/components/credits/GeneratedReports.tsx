'use client';

import ReportScoreBadge from '@/components/ui/badges/ReportScoreBadge';
import MetricGrid, { cardGridColumns } from '@/components/ui/containers/MetricGrid';
import GeneratedReportCard from '@/components/ui/credits/GeneratedReportCard';
import { GeneratedReport } from '@/types/credits';
import { formatShortDate } from '@/utils/credits/credit-format';
import { CreditReportKind } from '@prisma/client';
import React from 'react';

export interface GeneratedReportsProps {
  /** One row per stock / ETF, newest paid run first. */
  reports: GeneratedReport[];
}

/** The reports a user paid to regenerate, each with its score and dates; names open the report in a new tab. */
export default function GeneratedReports({ reports }: GeneratedReportsProps): React.JSX.Element {
  return (
    <MetricGrid columns={cardGridColumns(reports.length)} gap="lg">
      {reports.map((report) => (
        <GeneratedReportCard
          key={report.id}
          label={report.label}
          kindLabel={report.kind === CreditReportKind.Etf ? 'ETF' : 'Stock'}
          href={report.href}
          score={<ReportScoreBadge score={report.score} maxScore={report.maxScore} />}
          lastGenerated={report.lastGeneratedAt ? formatShortDate(report.lastGeneratedAt) : null}
          generatedByYou={formatShortDate(report.generatedByYouAt)}
        />
      ))}
    </MetricGrid>
  );
}
