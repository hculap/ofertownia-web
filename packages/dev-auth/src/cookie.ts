/** Ciasteczko z wybranym użytkownikiem demo, wspólne dla obu aplikacji. */
export const DEMO_USER_COOKIE = "ofertownia-demo-user";

const ONE_YEAR_SECONDS = 60 * 60 * 24 * 365;

/** Nagłówek `Set-Cookie` dla wybranego użytkownika demo. Wartość jest już sprawdzona (cyfry i dwukropek). */
export function demoUserCookieHeader(value: string): string {
  return `${DEMO_USER_COOKIE}=${value}; Path=/; Max-Age=${ONE_YEAR_SECONDS}; SameSite=Lax; HttpOnly`;
}
