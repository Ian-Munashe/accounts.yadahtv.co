/**
 * Whether the session cookie must carry the `Secure` attribute.
 *
 * Defaults to the production rule (HTTPS only). `NEXT_COOKIE_SECURE=false` is an explicit
 * opt-out for deployments that are also reached over plain HTTP — such as the internal
 * `http://10.10.1.2:3001` address — because browsers silently discard `Secure` cookies on
 * non-HTTPS origins. When that happens the token write appears to succeed while the client
 * ends up with no session and every follow-up call fails with "No session".
 *
 * Any value other than the literal "false" keeps the production default, so a typo can
 * never weaken the cookie.
 */
export const isSecureCookie = (): boolean =>
  process.env.NEXT_COOKIE_SECURE === "false" ? false : process.env.NODE_ENV === "production";
