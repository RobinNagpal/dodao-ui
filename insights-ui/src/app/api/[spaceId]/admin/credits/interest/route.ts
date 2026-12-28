import { withLoggedInAdmin } from '@/app/api/helpers/withLoggedInAdmin';
import { prisma } from '@/prisma';
import { AdminCreditInterestPackResponse, AdminCreditInterestResponse, AdminCreditInterestUserResponse, CREDIT_PACKS } from '@/types/credits';
import { KoalaGainsSpaceId } from '@/types/koalaGainsConstants';
import { KoalaGainsJwtTokenPayload } from '@/types/auth';
import { NextRequest } from 'next/server';

// GET /api/[spaceId]/admin/credits/interest — everyone who clicked "Buy" (while
// buying was switched off, or on to Stripe Checkout), per user and per pack,
// with how many of those checkouts were paid. Admin only.
async function getHandler(_req: NextRequest, _userContext: KoalaGainsJwtTokenPayload): Promise<AdminCreditInterestResponse> {
  const clicks = await prisma.creditPurchaseInterest.findMany({
    where: { spaceId: KoalaGainsSpaceId },
    select: { userId: true, packKey: true, credits: true, amountInCents: true, createdAt: true, kind: true, purchasedAt: true },
    orderBy: { createdAt: 'asc' },
  });

  const userIds = Array.from(new Set(clicks.map((click) => click.userId)));
  const users = await prisma.user.findMany({
    where: { id: { in: userIds } },
    select: { id: true, name: true, email: true, username: true, firstPurchaseAt: true },
  });
  const usersById = new Map(users.map((user) => [user.id, user]));

  const byUser = new Map<
    string,
    {
      clicks: number;
      checkoutClicks: number;
      pausedClicks: number;
      paidCheckouts: number;
      lastPackCredits: number;
      maxPackCredits: number;
      maxPackCents: number;
      first: Date;
      last: Date;
    }
  >();
  const byPack = new Map<string, { clicks: number; users: Set<string>; paidCheckouts: number }>();

  // Clicks are oldest-first, so the last one seen per user is their latest.
  for (const click of clicks) {
    const isCheckout = click.kind === 'checkout';
    const isPaid = click.purchasedAt !== null;
    let row = byUser.get(click.userId);
    if (!row) {
      row = {
        clicks: 0,
        checkoutClicks: 0,
        pausedClicks: 0,
        paidCheckouts: 0,
        lastPackCredits: click.credits,
        maxPackCredits: click.credits,
        maxPackCents: click.amountInCents,
        first: click.createdAt,
        last: click.createdAt,
      };
      byUser.set(click.userId, row);
    }
    row.clicks += 1;
    if (isCheckout) row.checkoutClicks += 1;
    else row.pausedClicks += 1;
    if (isPaid) row.paidCheckouts += 1;
    row.lastPackCredits = click.credits;
    row.last = click.createdAt;
    if (click.credits > row.maxPackCredits) {
      row.maxPackCredits = click.credits;
      row.maxPackCents = click.amountInCents;
    }

    const pack = byPack.get(click.packKey) ?? { clicks: 0, users: new Set<string>(), paidCheckouts: 0 };
    pack.clicks += 1;
    pack.users.add(click.userId);
    if (isPaid) pack.paidCheckouts += 1;
    byPack.set(click.packKey, pack);
  }

  const userRows: AdminCreditInterestUserResponse[] = Array.from(byUser.entries())
    .filter(([userId]) => usersById.has(userId))
    .map(([userId, row]) => {
      const user = usersById.get(userId)!;
      return {
        userId,
        name: user.name,
        email: user.email,
        username: user.username,
        clicks: row.clicks,
        checkoutClicks: row.checkoutClicks,
        pausedClicks: row.pausedClicks,
        paidCheckouts: row.paidCheckouts,
        lastPackCredits: row.lastPackCredits,
        maxPackCredits: row.maxPackCredits,
        firstClickAt: row.first.toISOString(),
        lastClickAt: row.last.toISOString(),
        hasPurchased: user.firstPurchaseAt !== null,
      };
    })
    .sort((a, b) => b.lastClickAt.localeCompare(a.lastClickAt));

  const packRows: AdminCreditInterestPackResponse[] = CREDIT_PACKS.map((pack) => ({
    packKey: pack.key,
    credits: pack.credits,
    clicks: byPack.get(pack.key)?.clicks ?? 0,
    users: byPack.get(pack.key)?.users.size ?? 0,
    paidCheckouts: byPack.get(pack.key)?.paidCheckouts ?? 0,
  }));

  const checkoutClicks = clicks.filter((click) => click.kind === 'checkout').length;

  return {
    totalClicks: clicks.length,
    checkoutClicks,
    pausedClicks: clicks.length - checkoutClicks,
    paidCheckouts: clicks.filter((click) => click.purchasedAt !== null).length,
    uniqueUsers: byUser.size,
    potentialRevenueInCents: Array.from(byUser.values()).reduce((sum, row) => sum + row.maxPackCents, 0),
    packs: packRows,
    users: userRows,
  };
}

export const GET = withLoggedInAdmin<AdminCreditInterestResponse>(getHandler);
