import { CreditReportKind, ReportSpendStatus } from '@prisma/client';

/** Credits burned by one report generation. */
export const CREDITS_PER_REPORT = 1;

/** Everything is priced and charged in US dollars. */
export const CREDIT_CURRENCY = 'usd';

/** One credit costs exactly $1.00, so "1 report = $1" holds for every pack. */
export const CENTS_PER_CREDIT = 100;

export interface CreditPack {
  key: string;
  credits: number;
  amountInCents: number;
  /** Highlighted as the default choice in the buy-credits UI. */
  recommended?: boolean;
}

/**
 * The packs offered at checkout. Deliberately no bonus credits: a credit is
 * always worth exactly one report and exactly $1, which keeps the pricing
 * explainable in a single sentence. Larger packs exist only to amortize the
 * fixed card-processing fee (~$0.30 per charge) over more reports.
 */
export const CREDIT_PACKS: CreditPack[] = [
  { key: 'credits-5', credits: 5, amountInCents: 5 * CENTS_PER_CREDIT },
  { key: 'credits-10', credits: 10, amountInCents: 10 * CENTS_PER_CREDIT, recommended: true },
  { key: 'credits-25', credits: 25, amountInCents: 25 * CENTS_PER_CREDIT },
  { key: 'credits-50', credits: 50, amountInCents: 50 * CENTS_PER_CREDIT },
];

export function getCreditPack(packKey: string): CreditPack | undefined {
  return CREDIT_PACKS.find((pack) => pack.key === packKey);
}

/** Query param appended to the return URL after a successful Stripe Checkout. */
export const CREDITS_PURCHASED_QUERY_PARAM = 'creditsPurchased';

/**
 * Kind of a credit history row. Purchases and charged reports come from the
 * Stripe ledger; `Adjustment` is anything else on it (e.g. a manual credit added
 * in the Stripe dashboard).
 */
export type CreditHistoryEntryType = 'Purchase' | 'ReportSpend' | 'Adjustment';

export interface CreditTransactionResponse {
  /** Stripe balance transaction id, or the ReportSpend id for a run still in progress. */
  id: string;
  type: CreditHistoryEntryType;
  credits: number;
  /**
   * The Stripe ledger balance after this entry, in whole credits. Reservations
   * (runs still in progress) are not on the ledger, so this can be higher than
   * what was spendable at the time. Null for a run still in progress, which
   * Stripe hasn't charged yet.
   */
  balanceAfter: number | null;
  description: string;
  amountInCents: number | null;
  reportLabel: string | null;
  /** Link to the stock / ETF page the row is about, when it still exists. */
  reportHref: string | null;
  /**
   * Only set on report spends. The Prisma enum: a credit is reserved when the
   * report is queued and only taken once the report exists; a failed report is
   * never charged.
   */
  reportStatus: ReportSpendStatus | null;
  /** True for purchases, whose Stripe receipt can be opened. */
  hasReceipt: boolean;
  /** Step-by-step progress, only for a run still being generated. */
  progress: ReportGenerationProgress | null;
  createdAt: string;
}

/** Where one section of a report being generated stands. */
export type ReportStepState = 'done' | 'running' | 'waiting' | 'failed';

export interface ReportGenerationStep {
  key: string;
  /** "Business & Moat", "Fair Value", … */
  label: string;
  state: ReportStepState;
}

/**
 * Progress of one paid run, read from its generation request. A stock report
 * has 9 sections and an ETF report 7; each section is one step.
 */
export interface ReportGenerationProgress {
  /** Steps that have finished, successfully or not. */
  finishedSteps: number;
  totalSteps: number;
  /** 0–100, whole number. */
  percent: number;
  /** In the order the pipeline runs them. */
  steps: ReportGenerationStep[];
}

/** The user's paid reports still being generated, newest first. */
export interface ReportsInProgressResponse {
  runs: CreditTransactionResponse[];
}

/** History rows per "Load more" click on the credits page. */
export const CREDIT_HISTORY_PAGE_SIZE = 50;

export interface CreditBalanceResponse {
  credits: number;
  /** Credits held by reports that are still being generated. */
  reservedCredits: number;
  transactions: CreditTransactionResponse[];
  /** True when older history rows exist beyond `transactions`. */
  hasMore: boolean;
  /** Stripe (which holds the balance and ledger) could not be reached; the numbers shown are incomplete. */
  stripeUnavailable?: boolean;
}

/** A paid regeneration that finished since the user last looked. */
export interface ReportResult {
  id: string;
  reportLabel: string;
  reportHref: string | null;
  /** False when it failed (and nothing was charged). */
  succeeded: boolean;
}

export interface ReportResultsResponse {
  results: ReportResult[];
}

export interface CreditReceiptResponse {
  receiptUrl: string;
}

/** One row of the admin "user credits" list: a user who has bought credits. */
export interface AdminCreditUserResponse {
  userId: string;
  name: string | null;
  email: string | null;
  username: string;
  /** Spendable balance right now. Null when it couldn't be read (e.g. Stripe failed for this user). */
  credits: number | null;
  /** Credits bought, summed over every purchase. */
  purchasedCredits: number;
  /** Total charged across those purchases, in USD cents. */
  amountSpentInCents: number;
  purchaseCount: number;
  lastPurchaseAt: string;
  /** Report generations a credit was actually charged for (Completed + charged in Stripe), stocks and ETFs together. */
  reportsGenerated: number;
}

export interface AdminCreditUsersResponse {
  users: AdminCreditUserResponse[];
}

/** One user's full credit history, as the admin sees it. */
export interface AdminUserCreditHistoryResponse {
  userId: string;
  name: string | null;
  email: string | null;
  username: string;
  credits: number;
  reservedCredits: number;
  transactions: CreditTransactionResponse[];
  hasMore: boolean;
  /** Stripe could not be reached; the balance and ledger shown are incomplete. */
  stripeUnavailable?: boolean;
}

/** Balance only, for the navbar pill. */
export interface CreditBalanceSummaryResponse {
  credits: number;
  /** Stripe could not be reached; `credits` is a 0 placeholder, not the real balance. */
  stripeUnavailable?: boolean;
}

/** Whether credits can be bought right now (App Settings → Payments kill switch). */
export interface PurchasesEnabledResponse {
  /** The admin switch: whether buy entry points (navbar pill, sticky freshness bar) are shown. */
  enabled: boolean;
  /** Switch on and Stripe configured: a Buy click opens checkout instead of the "paused" modal. */
  checkoutReady: boolean;
}

export type CreditPurchaseInterestSource = 'credits-page' | 'regenerate-modal';

export interface RecordCreditPurchaseInterestRequest {
  packKey: string;
  source: CreditPurchaseInterestSource;
  pagePath?: string;
}

export interface RecordCreditPurchaseInterestResponse {
  recorded: boolean;
}

/** One user who clicked "Buy" while buying was switched off. */
export interface AdminCreditInterestUserResponse {
  userId: string;
  name: string | null;
  email: string | null;
  username: string;
  clicks: number;
  /** Pack of the most recent click. */
  lastPackCredits: number;
  /** Largest pack this user clicked to buy. */
  maxPackCredits: number;
  firstClickAt: string;
  lastClickAt: string;
  /** True when the user has bought credits at some point. */
  hasPurchased: boolean;
}

export interface AdminCreditInterestPackResponse {
  packKey: string;
  credits: number;
  clicks: number;
  users: number;
}

export interface AdminCreditInterestResponse {
  totalClicks: number;
  uniqueUsers: number;
  /** Sum over users of the largest pack each one clicked: the revenue we couldn't take. */
  potentialRevenueInCents: number;
  packs: AdminCreditInterestPackResponse[];
  users: AdminCreditInterestUserResponse[];
}

export interface CreateCheckoutSessionRequest {
  packKey: string;
  /**
   * Same-origin path to come back to once payment succeeds — the report page
   * the user started from, so buying credits never loses their place. Absolute
   * URLs are rejected server-side to keep this from becoming an open redirect.
   */
  returnPath: string;
}

export interface CreateCheckoutSessionResponse {
  checkoutUrl: string;
}

export interface ReportTargetRequest {
  kind: CreditReportKind;
  symbol: string;
  exchange: string;
}

export interface ReportGenerationStatusResponse {
  credits: number;
  creditsPerReport: number;
  lastReportGeneratedAt: string | null;
  /**
   * True while a regeneration this user paid for is queued or running. Admin and
   * nightly runs are deliberately not reported: users never see them.
   */
  generationInProgress: boolean;
  /** This user's most recent finished paid regeneration of the report, if any. */
  lastRegeneration: LastRegeneration | null;
  /** Stripe could not be reached; `credits` is a 0 placeholder, not the real balance. */
  stripeUnavailable?: boolean;
}

export interface LastRegeneration {
  /** When it finished (or failed). */
  finishedAt: string;
  /** False when it failed (and nothing was charged). */
  succeeded: boolean;
}

/**
 * Why a regeneration request did or did not start. Expected outcomes are
 * reported as data rather than thrown, so the UI can explain them calmly
 * instead of surfacing a generic error toast.
 */
export type ReportGenerationOutcome = 'Started' | 'AlreadyInProgress' | 'InsufficientCredits' | 'TooManyInProgress' | 'TemporarilyUnavailable';

export interface TriggerReportGenerationResponse extends ReportGenerationStatusResponse {
  outcome: ReportGenerationOutcome;
  /** Human-readable reason, set when a paid run was refused (TooManyInProgress / TemporarilyUnavailable). */
  message?: string;
}

/**
 * Query param Stripe fills with the Checkout Session id on the success URL. The success URL
 * carries the literal `{CHECKOUT_SESSION_ID}` placeholder, which Stripe substitutes — it must NOT
 * be URL-encoded when the URL is built. The page sends it to `confirm-checkout` on return.
 */
export const CHECKOUT_SESSION_QUERY_PARAM = 'checkout_session';

/** POST /api/[spaceId]/users/credits/confirm-checkout */
export interface ConfirmCheckoutRequest {
  sessionId: string;
}

/**
 * - `credited`: this call granted the purchase (the webhook hadn't yet).
 * - `already_credited`: the webhook (or an earlier call) already granted it.
 * - `pending`: paid by a delayed method that hasn't succeeded yet; the webhook grants it later.
 * - `not_paid`: the session isn't paid (e.g. abandoned) — nothing granted.
 */
export interface ConfirmCheckoutResponse {
  status: 'credited' | 'already_credited' | 'pending' | 'not_paid';
  /** Spendable credits after the confirmation (same number the navbar shows). */
  credits: number;
}
