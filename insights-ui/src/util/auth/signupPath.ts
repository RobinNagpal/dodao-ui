const MAX_SIGNUP_PATH_LENGTH = 500;

/**
 * The page a user signed up from, as stored in `users.signup_path`: only the
 * path (e.g. `/stocks/NASDAQ/AAPL`), without origin, query or hash. Accepts a
 * relative path or an absolute URL; anything unparseable gives null.
 */
export function toSignupPath(value: string | null | undefined): string | null {
  if (!value) return null;
  try {
    const { pathname } = new URL(value, 'https://koalagains.com');
    return pathname.slice(0, MAX_SIGNUP_PATH_LENGTH);
  } catch {
    return null;
  }
}
