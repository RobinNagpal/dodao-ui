import { prisma } from '@/prisma';
import { KoalaGainsJwtTokenPayload } from '@/types/auth';
import { KoalaGainsSpaceId } from '@/types/koalaGainsConstants';
import { toSignupPath } from '@/util/auth/signupPath';
import { getAuthOptions } from '@dodao/web-core/api/auth/authOptions';
import { logError } from '@dodao/web-core/api/helpers/adapters/errorLogger';
import { Session } from '@dodao/web-core/types/auth/Session';
import { createUserAdapter, createVerificationTokenAdapter } from '@dodao/web-core/utils/auth/createPrismaAdapters';
import { PrismaAdapter } from '@next-auth/prisma-adapter';
import type { AdapterUser } from 'next-auth/adapters';
import { User as KoalaGainsUser } from '@prisma/client';
import jwt from 'jsonwebtoken';
import { cookies } from 'next/headers';

export const prismaAdapter = PrismaAdapter(prisma);

/**
 * The page an OAuth (Google) sign-in started from. NextAuth keeps the
 * `callbackUrl` passed to `signIn()` — the page the login popup was opened on —
 * in its callback-url cookie, which is still there when the provider redirects
 * back and the user is created. `__Secure-` prefixed on HTTPS.
 */
async function readOAuthSignupPath(): Promise<string | null> {
  try {
    const cookieStore = await cookies();
    const value = cookieStore.get('__Secure-next-auth.callback-url')?.value ?? cookieStore.get('next-auth.callback-url')?.value;
    return value ? toSignupPath(decodeURIComponent(value)) : null;
  } catch {
    // Never fail a sign-up over a tracking field.
    return null;
  }
}

// Create typed adapters from Prisma delegatesDATABASE_URL
const userAdapter = createUserAdapter(prisma.user);
const verificationTokenAdapter = createVerificationTokenAdapter(prisma.verificationToken);

const baseAuthOptions = getAuthOptions(
  {
    user: userAdapter,
    verificationToken: verificationTokenAdapter,
    adapter: {
      ...prismaAdapter,
      // OAuth sign-ups only; email sign-ups are created in login-signup-by-email.
      createUser: async (data: Omit<AdapterUser, 'id'>) => prismaAdapter.createUser!({ ...data, signupPath: await readOAuthSignupPath() } as typeof data),
      getUserByEmail: async (email: string) => {
        const user = await prisma.user.findUnique({
          where: { email_spaceId: { email, spaceId: KoalaGainsSpaceId } },
        });
        if (!user) return null;
        return {
          ...user,
          email: user.email || email,
          emailVerified: user.emailVerified || null,
        };
      },
    },
  },
  () => Promise.resolve(null),
  {
    callbacks: {
      async session(params): Promise<Session> {
        const { session, user, token } = params;
        console.log('[authOptions] Session callback - Processing session');

        let userInfo: any = {};
        if (token.sub) {
          console.log(`[authOptions] Session callback - Looking up user with ID: ${token.sub}`);
          try {
            const dbUser: KoalaGainsUser | null = await prisma.user.findUnique({
              where: { id: token.sub },
            });

            if (dbUser) {
              console.log(`[authOptions] Session callback - User found: ${dbUser.username}`);
              userInfo.username = dbUser.username;
              userInfo.authProvider = dbUser.authProvider;
              userInfo.spaceId = dbUser.spaceId;
              userInfo.id = dbUser.id;
              userInfo.role = dbUser.role;
              userInfo.email = dbUser.email;
            } else {
              console.log(`[authOptions] Session callback - No user found with ID: ${token.sub}`);
            }
          } catch (error) {
            await logError(
              'Failed to find user in session callback',
              {
                userId: token.sub,
              },
              error as Error
            );
          }
        }
        const doDaoJwtTokenPayload: KoalaGainsJwtTokenPayload = {
          userId: userInfo.id,
          spaceId: userInfo.spaceId,
          username: userInfo.username,
          email: userInfo.email,
          accountId: userInfo.id,
          role: userInfo.role,
        };
        console.log('[authOptions] Session callback - Returning session');

        let dodaoAccessToken = '';
        if (process.env.DODAO_AUTH_SECRET) {
          dodaoAccessToken = jwt.sign(doDaoJwtTokenPayload, process.env.DODAO_AUTH_SECRET);
        } else {
          console.error('[authOptions] DODAO_AUTH_SECRET is not set — cannot sign access token');
        }

        return {
          userId: userInfo.id,
          ...session,
          user: user?.email ? await prisma.user.findFirst({ where: { email: user.email } }) : undefined,
          ...userInfo,
          dodaoAccessToken,
        };
      },

      jwt: async (params) => {
        const { token, user, account, profile, isNewUser } = params;
        console.log('[authOptions] JWT callback - Processing JWT token');

        if (token.sub) {
          console.log(`[authOptions] JWT callback - Looking up user with ID: ${token.sub}`);
          try {
            const dbUser: KoalaGainsUser | null = await prisma.user.findUnique({
              where: { id: token.sub },
            });

            if (dbUser) {
              console.log(`[authOptions] JWT callback - User found: ${dbUser.username}`);
              token.spaceId = dbUser.spaceId;
              token.username = dbUser.username;
              token.authProvider = dbUser.authProvider;
              token.accountId = dbUser.id;
              token.role = dbUser.role;
              token.email = dbUser.email;
            } else {
              console.log(`[authOptions] JWT callback - No user found with ID: ${token.sub}`);
            }
          } catch (error) {
            await logError(
              'Failed to find user in JWT callback',
              {
                userId: token.sub,
              },
              error as Error
            );
          }
        }
        console.log('[authOptions] JWT callback - Returning token');
        return token;
      },
    },
  },
  KoalaGainsSpaceId
);

// Override cookie domain: the shared getAuthOptions defaults to '.tidbitshub.org'
// which is wrong for insights-ui (koalagains.com). Use COOKIE_DOMAIN env var or
// let the browser default to the current origin.
const koalaCookieDomain = process.env.VERCEL_ENV === 'production' ? process.env.COOKIE_DOMAIN || undefined : undefined;

export const authOptions = {
  ...baseAuthOptions,
  cookies: {
    ...baseAuthOptions.cookies,
    sessionToken: {
      name: 'next-auth.session-token',
      options: {
        httpOnly: true,
        secure: process.env.VERCEL_ENV === 'production',
        path: '/',
        sameSite: 'lax' as const,
        domain: koalaCookieDomain,
      },
    },
  },
};
