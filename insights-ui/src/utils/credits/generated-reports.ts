import { prisma } from '@/prisma';
import { GeneratedReport } from '@/types/credits';
import { CreditReportKind, ReportSpendStatus } from '@prisma/client';

/** Most stocks / ETFs shown in "Your reports". */
const MAX_GENERATED_REPORTS = 100;

const STOCK_MAX_SCORE = 25;
const ETF_MAX_SCORE = 20;

/**
 * The stocks and ETFs a user has paid to regenerate, newest first, one row per
 * report, with the report's current date and score. Database only (no Stripe).
 * Reports whose stock / ETF has since been deleted keep their row but lose the link.
 */
export async function loadGeneratedReports(userId: string): Promise<GeneratedReport[]> {
  const spends = await prisma.reportSpend.findMany({
    where: { userId, status: ReportSpendStatus.Completed },
    orderBy: { settledAt: 'desc' },
    select: { reportKind: true, reportTargetId: true, reportLabel: true, settledAt: true, createdAt: true },
  });

  // Newest paid run per stock / ETF.
  const latestByTarget = new Map<string, (typeof spends)[number]>();
  for (const spend of spends) {
    if (!latestByTarget.has(spend.reportTargetId)) latestByTarget.set(spend.reportTargetId, spend);
    if (latestByTarget.size >= MAX_GENERATED_REPORTS) break;
  }
  const latest = [...latestByTarget.values()];
  if (latest.length === 0) return [];

  const idsOf = (kind: CreditReportKind): string[] => latest.filter((spend) => spend.reportKind === kind).map((spend) => spend.reportTargetId);
  const [tickers, etfs] = await Promise.all([
    prisma.tickerV1.findMany({
      where: { id: { in: idsOf(CreditReportKind.Stock) }, isDeleted: false },
      select: { id: true, symbol: true, exchange: true, lastReportGeneratedAt: true, cachedScoreEntry: { select: { finalScore: true } } },
    }),
    prisma.etf.findMany({
      where: { id: { in: idsOf(CreditReportKind.Etf) } },
      select: { id: true, symbol: true, exchange: true, lastReportGeneratedAt: true, cachedScore: { select: { finalScore: true } } },
    }),
  ]);
  const tickersById = new Map(tickers.map((ticker) => [ticker.id, ticker]));
  const etfsById = new Map(etfs.map((etf) => [etf.id, etf]));

  return latest.map((spend): GeneratedReport => {
    const generatedByYouAt = (spend.settledAt ?? spend.createdAt).toISOString();
    if (spend.reportKind === CreditReportKind.Stock) {
      const ticker = tickersById.get(spend.reportTargetId);
      return {
        id: spend.reportTargetId,
        kind: spend.reportKind,
        label: spend.reportLabel,
        href: ticker ? `/stocks/${ticker.exchange}/${ticker.symbol}` : null,
        lastGeneratedAt: ticker?.lastReportGeneratedAt?.toISOString() ?? null,
        generatedByYouAt,
        score: ticker?.cachedScoreEntry?.finalScore ?? null,
        maxScore: STOCK_MAX_SCORE,
      };
    }
    const etf = etfsById.get(spend.reportTargetId);
    return {
      id: spend.reportTargetId,
      kind: spend.reportKind,
      label: spend.reportLabel,
      href: etf ? `/etfs/${etf.exchange}/${etf.symbol}` : null,
      lastGeneratedAt: etf?.lastReportGeneratedAt?.toISOString() ?? null,
      generatedByYouAt,
      score: etf?.cachedScore?.finalScore ?? null,
      maxScore: ETF_MAX_SCORE,
    };
  });
}
