# @ofertownia/dev-auth

Użytkownik demo zamiast logowania. Wybór jest zapisany w ciasteczku `ofertownia-demo-user`:

- aplikacja kandydata: identyfikator kandydata, np. `2001` (domyślnie 2001),
- panel pracodawcy: `pracodawca:użytkownik`, np. `1:11` (domyślnie `1:11`).

Warstwa serwerowa zamienia ciasteczko na nagłówki, którym ufają usługi: `candidateHeaders(id)`
(`X-Demo-Candidate-Id`) i `employerHeaders(employer)` (`X-Demo-Employer-Id`, `X-Demo-User-Id`).

`DemoUserSwitcher` to formularz w nagłówku aplikacji. Wysyła pole `user` do route handlera
`app/api/demo-user/route.ts`, który woła `switchDemoUser(request, { accept })`.
