import { prisma } from '@/prisma';
import { formatUsd } from '@/utils/credits/credit-format';
import { escapeHtml, KOALAGAINS_FROM_ADDRESS } from '@/utils/email/koalagains-email';
import { getCanonicalUrl } from '@/utils/getBaseUrlForServerSidePages';
import { sendEmail } from '@dodao/web-core/api/email/sendEmail';

/** The admin inbox: the same contact@koalagains.com shown on the homepage's "Get in Touch" section. */
const ADMIN_ALERT_ADDRESS = KOALAGAINS_FROM_ADDRESS;

/**
 * What the user did:
 * - `checkout-started`: clicked Buy while buying works and was sent to Stripe Checkout (interest; may not pay).
 * - `interest-while-paused`: clicked Buy while buying is switched off, so it was recorded as purchase interest.
 * - `purchased`: paid; the credits were granted (sent exactly once per checkout session).
 */
export type AdminCreditAlertKind = 'checkout-started' | 'interest-while-paused' | 'purchased';

export interface AdminCreditAlert {
  kind: AdminCreditAlertKind;
  userId: string;
  credits: number;
  amountInCents: number;
  /** Where it happened, e.g. "credits-page" or the page path, when known. */
  context?: string | null;
  /** Stripe Checkout Session id, when there is one. */
  checkoutSessionId?: string | null;
}

/** The admin page that lists each kind of activity. */
const ADMIN_PAGE: Record<AdminCreditAlertKind, { label: string; path: string }> = {
  'checkout-started': { label: 'Open user credits', path: '/admin-v1/user-credits' },
  'interest-while-paused': { label: 'Open purchase interest', path: '/admin-v1/credit-interest' },
  purchased: { label: 'Open user credits', path: '/admin-v1/user-credits' },
};

const COPY: Record<AdminCreditAlertKind, { subject: string; heading: string }> = {
  'checkout-started': { subject: 'Credit checkout started', heading: 'A user started checkout to buy credits' },
  'interest-while-paused': { subject: 'Credit purchase interest (buying paused)', heading: 'A user tried to buy credits while buying is paused' },
  purchased: { subject: 'Credits purchased', heading: 'A user bought credits' },
};

/** One alert per user + kind + pack within this window, so double clicks and retries don't flood the inbox. Purchases are never deduped. */
const DEDUPE_WINDOW_MS = 10 * 60 * 1000;
/** key -> time (ms) the alert was last sent. Per-process, pruned on every call. */
const recentlySent = new Map<string, number>();

function isDuplicate(alert: AdminCreditAlert): boolean {
  if (alert.kind === 'purchased') return false;
  const now = Date.now();
  for (const [key, sentAt] of recentlySent) {
    if (now - sentAt >= DEDUPE_WINDOW_MS) recentlySent.delete(key);
  }
  const key = `${alert.kind}:${alert.userId}:${alert.credits}`;
  if (recentlySent.has(key)) return true;
  recentlySent.set(key, now);
  return false;
}

function row(label: string, value: string): string {
  return `<tr><td style="padding:6px 12px 6px 0;font-size:14px;color:#71717a;white-space:nowrap;vertical-align:top;">${label}</td><td style="padding:6px 0;font-size:14px;">${value}</td></tr>`;
}

/**
 * Emails the admin inbox about credit-buying activity. Best effort: never throws, so a mail
 * problem can't break checkout, purchase recording or crediting.
 */
export async function notifyAdminOfCreditActivity(alert: AdminCreditAlert): Promise<void> {
  try {
    if (isDuplicate(alert)) return;

    const user = await prisma.user.findUnique({ where: { id: alert.userId }, select: { email: true, name: true } });
    const who = user?.email || user?.name || alert.userId;
    const { subject, heading } = COPY[alert.kind];
    const pack = `${alert.credits} ${alert.credits === 1 ? 'credit' : 'credits'} (${formatUsd(alert.amountInCents)})`;

    const adminPage = ADMIN_PAGE[alert.kind];
    const adminUrl = `${getCanonicalUrl()}${adminPage.path}`;

    const rows = [
      row('User', escapeHtml(user?.name && user.email ? `${user.name} <${user.email}>` : who)),
      row('User id', escapeHtml(alert.userId)),
      row('Pack', escapeHtml(pack)),
      alert.context ? row('Where', escapeHtml(alert.context)) : '',
      alert.checkoutSessionId ? row('Checkout session', escapeHtml(alert.checkoutSessionId)) : '',
      row('When', escapeHtml(new Date().toUTCString())),
    ].join('');

    const html = `
<!DOCTYPE html>
<html lang="en">
  <body style="margin:0;padding:24px;background:#f4f4f5;font-family:Arial,Helvetica,sans-serif;color:#18181b;">
    <div style="max-width:560px;margin:0 auto;background:#ffffff;border-radius:8px;padding:32px;">
      <p style="margin:0 0 8px;font-size:12px;font-weight:bold;letter-spacing:0.05em;text-transform:uppercase;color:#71717a;">KoalaGains admin alert</p>
      <h1 style="margin:0 0 20px;font-size:20px;">${escapeHtml(heading)}</h1>
      <table style="border-collapse:collapse;">${rows}</table>
      <a href="${adminUrl}" style="display:inline-block;margin-top:24px;background:#4f46e5;color:#ffffff;text-decoration:none;font-weight:bold;padding:10px 18px;border-radius:6px;">${
      adminPage.label
    }</a>
    </div>
  </body>
</html>`;

    // eslint-disable-next-line no-control-regex -- stripping CR/LF/control chars before use in a mail header
    const headerSafeWho = who.replace(/[\x00-\x1f\x7f]+/g, ' ');
    await sendEmail({
      to: ADMIN_ALERT_ADDRESS,
      from: KOALAGAINS_FROM_ADDRESS,
      subject: `[KoalaGains] ${subject}: ${headerSafeWho} · ${pack}`,
      html,
      // Carries the user's email and name: keeps the body out of the production server log.
      containsUserSuppliedContent: true,
    });
  } catch (error) {
    // Message only: locally SES isn't set up, and a full AWS stack trace per email is just noise.
    console.error('[admin-credit-alerts] Failed to send', alert.kind, alert.userId, error instanceof Error ? error.message : error);
  }
}
