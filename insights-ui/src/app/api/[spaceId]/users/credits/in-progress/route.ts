import { ReportsInProgressResponse } from '@/types/credits';
import { loadReportsInProgress } from '@/utils/credits/credit-history';
import { withLoggedInUser } from '@dodao/web-core/api/helpers/middlewares/withErrorHandling';
import { DoDaoJwtTokenPayload } from '@dodao/web-core/types/auth/Session';
import { NextRequest } from 'next/server';

// GET /api/[spaceId]/users/credits/in-progress — the logged-in user's paid
// reports still being generated, with step progress. Reads only the database,
// so the credits page can poll it while a report is generating.
async function getHandler(_req: NextRequest, userContext: DoDaoJwtTokenPayload): Promise<ReportsInProgressResponse> {
  return { runs: await loadReportsInProgress(userContext.userId) };
}

export const GET = withLoggedInUser<ReportsInProgressResponse>(getHandler);
