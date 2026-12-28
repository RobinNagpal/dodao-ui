'use client';

import CreditsDashboard from '@/components/credits/CreditsDashboard';
import Stack from '@/components/ui/containers/Stack';
import Heading from '@/components/ui/Heading';
import Text from '@/components/ui/Text';
import { useCheckoutReturn } from '@/hooks/useCheckoutReturn';
import { KoalaGainsSession } from '@/types/auth';
import { CREDIT_HISTORY_PAGE_SIZE, CreditBalanceResponse, UserReportsResponse } from '@/types/credits';
import { KoalaGainsSpaceId } from '@/types/koalaGainsConstants';
import { CREDITS_CHANGED_EVENT } from '@/utils/credits/credit-return-path';
import PageWrapper from '@dodao/web-core/components/core/page/PageWrapper';
import { useFetchData } from '@dodao/web-core/ui/hooks/fetch/useFetchData';
import getBaseUrl from '@dodao/web-core/utils/api/getBaseURL';
import { useSession } from 'next-auth/react';
import dynamic from 'next/dynamic';
import { useRouter } from 'next/navigation';
import React, { useEffect, useRef, useState } from 'react';

/** How often the page re-reads progress while a report is being generated. */
const PROGRESS_POLL_MS = 15_000;

const LoginPopup = dynamic(() => import('@/components/login/login-popup').then((m) => ({ default: m.LoginPopup })), { ssr: false });

export default function CreditsPage(): JSX.Element {
  const { data: koalaSession, status: sessionStatus } = useSession();
  const session: KoalaGainsSession | null = koalaSession as KoalaGainsSession | null;

  const router = useRouter();

  // Balance + history (reads Stripe). "Load more" raises the limit; the hook
  // refetches when the URL changes and keeps showing the current rows until the
  // longer list arrives.
  const [historyLimit, setHistoryLimit] = useState(CREDIT_HISTORY_PAGE_SIZE);
  const { data, error, loading, reFetchData } = useFetchData<CreditBalanceResponse>(
    `${getBaseUrl()}/api/${KoalaGainsSpaceId}/users/credits?limit=${historyLimit}`,
    { skipInitialFetch: !session },
    'Failed to load your credits'
  );

  // The user's reports, being generated and done, from a database-only endpoint
  // the page can poll without touching Stripe. The last good answer stays on
  // screen if a poll fails, so nothing flickers away.
  const { data: reportsData, reFetchData: reFetchReports } = useFetchData<UserReportsResponse>(
    `${getBaseUrl()}/api/${KoalaGainsSpaceId}/users/credits/reports`,
    { skipInitialFetch: !session },
    'Failed to load your reports'
  );
  const [reports, setReports] = useState<UserReportsResponse | null>(null);
  useEffect(() => {
    if (reportsData) setReports(reportsData);
  }, [reportsData]);

  // Coming back to this tab: a report may have been started (or finished) in
  // another tab meanwhile, which this tab's events never hear about.
  useEffect(() => {
    if (!session) return;
    const onVisible = () => {
      if (document.visibilityState === 'visible') void reFetchReports();
    };
    document.addEventListener('visibilitychange', onVisible);
    return () => document.removeEventListener('visibilitychange', onVisible);
  }, [session, reFetchReports]);

  // Re-read both whenever this tab changes the balance — a report started from
  // a report page, or a returning checkout that has just been confirmed (below).
  useEffect(() => {
    if (!session) return;
    const refresh = () => {
      void reFetchData();
      void reFetchReports();
    };
    window.addEventListener(CREDITS_CHANGED_EVENT, refresh);
    return () => window.removeEventListener(CREDITS_CHANGED_EVENT, refresh);
  }, [session, reFetchData, reFetchReports]);

  // Poll while anything is generating; stops on its own once nothing is.
  const hasRunsInProgress = (reports?.inProgress.length ?? 0) > 0;
  useEffect(() => {
    if (!session || !hasRunsInProgress) return;
    const timer = window.setInterval(() => {
      // A background tab doesn't need live progress; it catches up when shown.
      if (document.visibilityState === 'visible') void reFetchReports();
    }, PROGRESS_POLL_MS);
    return () => window.clearInterval(timer);
  }, [session, hasRunsInProgress, reFetchReports]);

  // A run that just left the list has finished: re-read the balance and history
  // once, so it shows up there as generated (or released, if it failed).
  const previousRunIds = useRef<string[] | null>(null);
  useEffect(() => {
    if (!reportsData) return;
    const currentIds = reportsData.inProgress.map((run) => run.id);
    const someFinished = previousRunIds.current?.some((id) => !currentIds.includes(id)) ?? false;
    previousRunIds.current = currentIds;
    if (someFinished) void reFetchData();
  }, [reportsData, reFetchData]);

  // Returning from Stripe: confirm the purchase (the webhook can land after the
  // redirect), then the event above re-reads the balance and history.
  const checkoutReturn = useCheckoutReturn(Boolean(session));

  if (sessionStatus !== 'loading' && !session) {
    return (
      <PageWrapper>
        <Stack gap="md">
          <Heading as="h1" size="2xl">
            My Credits
          </Heading>
          <Text>Sign in to see your credit balance and buy more.</Text>
          <LoginPopup open={true} onClose={() => router.push('/')} />
        </Stack>
      </PageWrapper>
    );
  }

  // A failed "Load more" keeps the rows already shown, so it is only visible as
  // a page that is still shorter than what was asked for.
  const loadMoreFailed = !loading && Boolean(error) && Boolean(data?.hasMore) && (data?.transactions.length ?? 0) < historyLimit;

  return (
    <PageWrapper>
      <CreditsDashboard
        // Hidden when Stripe is unreachable: its 0 is a placeholder, not the balance.
        balance={data && !data.stripeUnavailable ? { credits: data.credits, reserved: data.reservedCredits } : null}
        stripeUnavailable={Boolean(data?.stripeUnavailable)}
        addingCredits={checkoutReturn === 'confirming'}
        inProgress={reports?.inProgress ?? []}
        generated={reports?.generated ?? null}
        history={data ? { transactions: data.transactions, hasMore: data.hasMore } : null}
        historyFailed={!data && Boolean(error)}
        loadMoreFailed={loadMoreFailed}
        loadingMore={loading}
        onLoadMore={() => setHistoryLimit((limit) => limit + CREDIT_HISTORY_PAGE_SIZE)}
      />
    </PageWrapper>
  );
}
