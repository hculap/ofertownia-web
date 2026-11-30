# Warstwa serwerowa zamiast wołania usług z przeglądarki

Ustalenia z początku września 2026.

- Usługi ufają nagłówkom `X-Demo-Employer-Id`, `X-Demo-User-Id` i `X-Demo-Candidate-Id`. Gdyby przeglądarka wołała je bezpośrednio, każdy mógłby podać dowolny identyfikator i czytać cudze dane.
- Dlatego strony to komponenty serwerowe i akcje serwerowe, a interakcje z przeglądarki idą do route handlerów aplikacji (`app/api/**/route.ts`). Dopiero one wołają usługi.
- Nagłówki ustawia warstwa serwerowa na podstawie ciasteczka użytkownika demo (pakiet `@ofertownia/dev-auth`). Każda aplikacja ma własne: `ofertownia-demo-candidate` i `ofertownia-demo-employer`.
- Adresy usług są tylko po stronie serwera (`OFFERS_API_URL` i pozostałe), bez prefiksu `NEXT_PUBLIC_`.
