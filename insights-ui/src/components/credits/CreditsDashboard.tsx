'use client';

import BuyCreditsPanel from '@/components/credits/BuyCreditsPanel';
import CreditHistoryTabs from '@/components/credits/CreditHistoryTabs';
import GeneratedReports from '@/components/credits/GeneratedReports';
import ReportsInProgress from '@/components/credits/ReportsInProgress';
import HeaderWithAside from '@/components/ui/containers/HeaderWithAside';
import Stack from '@/components/ui/containers/Stack';
import CreditBalanceCard from '@/components/ui/credits/CreditBalanceCard';
import CreditsSectionCard from '@/components/ui/credits/CreditsSectionCard';
import Heading from '@/components/ui/Heading';
import EmptyStateCard from '@/components/ui/EmptyStateCard';
import NoticeCallout from '@/components/ui/NoticeCallout';
import SectionLoading from '@/components/ui/SectionLoading';
import Text from '@/components/ui/Text';
import { CENTS_PER_CREDIT, CreditTransactionResponse, GeneratedReport, LOW_CREDITS_THRESHOLD } from '@/types/credits';
import { formatUsd } from '@/utils/credits/credit-format';
import Button from '@dodao/web-core/components/core/buttons/Button';
import React from 'react';

export interface CreditsDashboardProps {
  /** Spendable balance and credits held by running reports; null until known (or while Stripe is unreachable). */
  balance: { credits: number; reserved: number } | null;
  /** Stripe could not be reached, so the balance and history are incomplete. */
  stripeUnavailable: boolean;
  /** A just-finished checkout is still being confirmed. */
  addingCredits: boolean;
  /** Paid runs still being generated, newest first. */
  inProgress: CreditTransactionResponse[];
  /** Reports the user paid for, newest first; null while loading. */
  generated: GeneratedReport[] | null;
  /** Credit history; null while loading. */
  history: { transactions: CreditTransactionResponse[]; hasMore: boolean } | null;
  historyFailed: boolean;
  loadMoreFailed: boolean;
  loadingMore: boolean;
  onLoadMore: () => void;
}

function creditsWord(count: number): string {
  return count === 1 ? 'credit' : 'credits';
}

/**
 * The signed-in user's credits page: balance, reports being generated, the
 * reports they've generated, buying credits and the full credit history. Pure
 * layout: the page fetches the data and passes it in.
 *
 * With fewer than `LOW_CREDITS_THRESHOLD` credits, a warning and the pack
 * picker move up to right under the balance (after any reports still being
 * generated, which the user was sent here to watch).
 */
export default function CreditsDashboard({
  balance,
  stripeUnavailable,
  addingCredits,
  inProgress,
  generated,
  history,
  historyFailed,
  loadMoreFailed,
  loadingMore,
  onLoadMore,
}: CreditsDashboardProps): React.JSX.Element {
  const lowOnCredits = balance !== null && balance.credits < LOW_CREDITS_THRESHOLD;

  const lowCreditsNotice = balance && (
    <NoticeCallout tone="warning" announce={false}>
      <Stack gap="xxs">
        <Text tone="inherit" weight="semibold">
          {balance.credits === 0 ? 'You are out of credits.' : 'Your credits are running low.'}
        </Text>
        <Text tone="inherit">
          {balance.credits === 0
            ? 'Please purchase more credits to keep generating the latest reports.'
            : `You have ${balance.credits} ${creditsWord(balance.credits)} left. Please purchase more credits so you can keep generating the latest reports.`}
        </Text>
      </Stack>
    </NoticeCallout>
  );

  const buyCredits = (
    <CreditsSectionCard
      id="buy-credits"
      title="Buy credits"
      description={`Each credit costs ${formatUsd(CENTS_PER_CREDIT)} and gets you one full report. Credits never expire.`}
      notice={lowOnCredits ? lowCreditsNotice : undefined}
    >
      <BuyCreditsPanel />
    </CreditsSectionCard>
  );

  const generatedCount = generated?.length ?? 0;

  return (
    <Stack gap="xl" gutter="phone">
      {addingCredits && <NoticeCallout tone="info">Adding your credits…</NoticeCallout>}
      {stripeUnavailable && <NoticeCallout tone="warning">We couldn&apos;t load your balance right now. Please try again in a few minutes.</NoticeCallout>}

      {/* No balance until it has loaded, so a user with credits never sees a 0 flash. */}
      <HeaderWithAside aside={balance && <CreditBalanceCard credits={balance.credits} reserved={balance.reserved} />}>
        <Stack gap="sm">
          <Heading as="h1" size="2xl">
            My Credits
          </Heading>
          <Text tone="muted">Your balance, the reports you&apos;ve generated, and every credit you&apos;ve bought or spent.</Text>
        </Stack>
      </HeaderWithAside>

      {/* First, because a user who just started a report is sent here to watch it. */}
      {inProgress.length > 0 && (
        <CreditsSectionCard
          title="Reports being generated"
          description="A full report can take up to an hour. This page updates on its own, and we'll email you when each report is ready."
          aside={`${inProgress.length} in progress`}
        >
          <ReportsInProgress runs={inProgress} />
        </CreditsSectionCard>
      )}

      {lowOnCredits && buyCredits}

      <CreditsSectionCard
        title="Your reports"
        description="Reports you've generated with credits, newest first, with their latest score. Click a name to open the report in a new tab."
        aside={generatedCount > 0 ? `${generatedCount} ${generatedCount === 1 ? 'report' : 'reports'}` : undefined}
      >
        {generated === null ? (
          <SectionLoading />
        ) : generated.length === 0 ? (
          <EmptyStateCard
            variant="inline"
            title="No reports yet"
            description='Open any stock or ETF report and click "Regenerate" to get the latest analysis. It will show up here with its score.'
          />
        ) : (
          <GeneratedReports reports={generated} />
        )}
      </CreditsSectionCard>

      {!lowOnCredits && buyCredits}

      <CreditsSectionCard title="History" description="Every credit you've bought or spent.">
        {/* Spinner until the first load finishes, so an empty state never flashes before real rows. */}
        {history ? (
          <Stack gap="lg">
            <CreditHistoryTabs transactions={history.transactions} hasMore={history.hasMore} />
            {/* "Load more" pages the whole history, so it keeps filling both tabs. */}
            {loadMoreFailed && <Text tone="muted">We could not load older history. Please try again.</Text>}
            {history.hasMore && (
              <Button variant="outlined" loading={loadingMore} disabled={loadingMore} onClick={onLoadMore}>
                Load more
              </Button>
            )}
          </Stack>
        ) : historyFailed ? (
          <Text tone="muted">We could not load your history. Please refresh the page.</Text>
        ) : (
          <SectionLoading />
        )}
      </CreditsSectionCard>
    </Stack>
  );
}
