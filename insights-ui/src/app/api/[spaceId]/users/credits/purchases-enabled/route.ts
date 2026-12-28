import { PurchasesEnabledResponse } from '@/types/credits';
import { getCreditPurchaseState } from '@/utils/credits/stripe-client';
import { withErrorHandlingV2 } from '@dodao/web-core/api/helpers/middlewares/withErrorHandling';
import { NextRequest } from 'next/server';

// GET /api/[spaceId]/users/credits/purchases-enabled — public: the admin kill switch
// (App Settings → Payments) and whether checkout is actually ready (switch on and the
// Stripe keys set — see getCreditPurchaseState). A plain route
// rather than a Server Action: action ids change on every build, so pages CloudFront
// cached before a deploy would call an id the new build no longer has, and an action
// fired on mount also holds up the router's action queue while it is in flight.
async function getHandler(_req: NextRequest): Promise<PurchasesEnabledResponse> {
  return getCreditPurchaseState();
}

export const GET = withErrorHandlingV2<PurchasesEnabledResponse>(getHandler);
