/**
 * Ciasteczka z wybranym użytkownikiem demo, osobne dla każdej aplikacji. Przeglądarka nie rozdziela
 * ciasteczek według portu, więc przy wspólnej nazwie zmiana w jednej aplikacji nadpisałaby wybór w drugiej.
 */
export const DEMO_CANDIDATE_COOKIE = "ofertownia-demo-candidate";
export const DEMO_EMPLOYER_COOKIE = "ofertownia-demo-employer";

const ONE_YEAR_SECONDS = 60 * 60 * 24 * 365;

/** Nagłówek `Set-Cookie` dla wybranego użytkownika demo. Wartość jest już sprawdzona (cyfry i dwukropek). */
export function demoUserCookieHeader(name: string, value: string): string {
  return `${name}=${value}; Path=/; Max-Age=${ONE_YEAR_SECONDS}; SameSite=Lax; HttpOnly`;
}
