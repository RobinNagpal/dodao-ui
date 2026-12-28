import { prisma } from '@/prisma';
import { ReportGenerationProgress, ReportGenerationStep, ReportStepState } from '@/types/credits';
import { EtfReportType } from '@/types/etf/etf-analysis-types';
import { analysisTypes } from '@/types/ticker-typesv1';
import { dependencyBasedReportOrder } from '@/utils/analysis-reports/generation-report-utils';
import { calculatePendingSteps } from '@/utils/analysis-reports/report-steps-statuses';
import { etfDependencyBasedReportOrder } from '@/utils/etf-analysis-reports/etf-generation-report-utils';
import { calculateEtfPendingSteps } from '@/utils/etf-analysis-reports/etf-report-steps-statuses';
import { CreditReportKind, ReportSpend } from '@prisma/client';

const STOCK_STEP_LABELS: Record<string, string> = Object.fromEntries(analysisTypes.map((type) => [type.key, type.label]));

const ETF_STEP_LABELS: Record<EtfReportType, string> = {
  [EtfReportType.PERFORMANCE_AND_RETURNS]: 'Performance & Returns',
  [EtfReportType.COST_EFFICIENCY_AND_TEAM]: 'Cost Efficiency & Team',
  [EtfReportType.RISK_ANALYSIS]: 'Risk Analysis',
  [EtfReportType.FUTURE_PERFORMANCE_OUTLOOK]: 'Future Performance Outlook',
  [EtfReportType.KEY_FACTS]: 'Key Facts',
  [EtfReportType.COMPETITION]: 'Competition',
  [EtfReportType.FINAL_SUMMARY]: 'Final Summary',
};

interface StepSource {
  completedSteps: string[];
  failedSteps: string[];
  inProgressStep: string | null;
  pendingSteps: string[];
}

/**
 * Builds the progress of one run. The requested steps are the ones done,
 * failed or still pending, listed in the order the pipeline runs them
 * (independent sections first, the final summary last).
 */
export function buildReportProgress(source: StepSource, order: readonly string[], labels: Record<string, string>): ReportGenerationProgress {
  const requested = new Set([...source.completedSteps, ...source.failedSteps, ...source.pendingSteps]);
  const orderIndex = (key: string): number => {
    const index = order.indexOf(key);
    return index === -1 ? order.length : index;
  };
  const keys = [...requested].sort((a, b) => orderIndex(a) - orderIndex(b));

  const stateOf = (key: string): ReportStepState => {
    if (source.completedSteps.includes(key)) return 'done';
    if (source.failedSteps.includes(key)) return 'failed';
    if (source.inProgressStep === key) return 'running';
    return 'waiting';
  };
  const steps: ReportGenerationStep[] = keys.map((key) => ({ key, label: labels[key] ?? key, state: stateOf(key) }));

  const finishedSteps = steps.filter((step) => step.state === 'done' || step.state === 'failed').length;
  const totalSteps = steps.length;
  return { finishedSteps, totalSteps, percent: totalSteps ? Math.round((finishedSteps / totalSteps) * 100) : 0, steps };
}

/**
 * Progress for each paid run still being generated, keyed by generation request
 * id. Two queries at most (stock and ETF requests live in different tables). A
 * run whose request no longer exists is simply left out.
 */
export async function loadReportProgress(spends: Pick<ReportSpend, 'generationRequestId' | 'reportKind'>[]): Promise<Map<string, ReportGenerationProgress>> {
  const idsOf = (kind: CreditReportKind): string[] => spends.filter((spend) => spend.reportKind === kind).map((spend) => spend.generationRequestId);
  const stockIds = idsOf(CreditReportKind.Stock);
  const etfIds = idsOf(CreditReportKind.Etf);

  const [stockRequests, etfRequests] = await Promise.all([
    stockIds.length ? prisma.tickerV1GenerationRequest.findMany({ where: { id: { in: stockIds } } }) : Promise.resolve([]),
    etfIds.length ? prisma.etfGenerationRequest.findMany({ where: { id: { in: etfIds } } }) : Promise.resolve([]),
  ]);

  const progress = new Map<string, ReportGenerationProgress>();
  for (const request of stockRequests) {
    progress.set(request.id, buildReportProgress({ ...request, pendingSteps: calculatePendingSteps(request) }, dependencyBasedReportOrder, STOCK_STEP_LABELS));
  }
  for (const request of etfRequests) {
    progress.set(
      request.id,
      buildReportProgress({ ...request, pendingSteps: calculateEtfPendingSteps(request) }, etfDependencyBasedReportOrder, ETF_STEP_LABELS)
    );
  }
  return progress;
}
