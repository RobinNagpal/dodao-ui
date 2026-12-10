import { UserReportsResponse } from '@/types/credits';
import { loadReportsInProgress } from '@/utils/credits/credit-history';
import { loadGeneratedReports } from '@/utils/credits/generated-reports';
import { withLoggedInUser } from '@dodao/web-core/api/helpers/middlewares/withErrorHandling';
import { DoDaoJwtTokenPayload } from '@dodao/web-core/types/auth/Session';
import { NextRequest } from 'next/server';

// GET /api/[spaceId]/users/credits/reports — the logged-in user's paid reports:
// those still being generated (with step progress) and those done (with the
// report's current date and score). Reads only the database, so the credits
// page can poll it while a report is generating.
async function getHandler(_req: NextRequest, userContext: DoDaoJwtTokenPayload): Promise<UserReportsResponse> {
  const [inProgress, generated] = await Promise.all([loadReportsInProgress(userContext.userId), loadGeneratedReports(userContext.userId)]);
  return { inProgress, generated };
}

export const GET = withLoggedInUser<UserReportsResponse>(getHandler);
