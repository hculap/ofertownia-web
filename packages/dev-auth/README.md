# @ofertownia/dev-auth

Użytkownik demo zamiast logowania. Każda aplikacja zapisuje wybór we własnym ciasteczku:

- aplikacja kandydata: `ofertownia-demo-candidate` (`DEMO_CANDIDATE_COOKIE`) z identyfikatorem kandydata,
  np. `2001` (domyślnie 2001),
- panel pracodawcy: `ofertownia-demo-employer` (`DEMO_EMPLOYER_COOKIE`) z wartością `pracodawca:użytkownik`,
  np. `1:11` (domyślnie `1:11`).

Przeglądarka nie rozdziela ciasteczek według portu, więc przy jednej wspólnej nazwie zmiana użytkownika
w jednej aplikacji nadpisywałaby wybór w drugiej.

Warstwa serwerowa zamienia ciasteczko na nagłówki, którym ufają usługi: `candidateHeaders(id)`
(`X-Demo-Candidate-Id`) i `employerHeaders(employer)` (`X-Demo-Employer-Id`, `X-Demo-User-Id`).

`DemoUserSwitcher` to formularz w nagłówku aplikacji. Wysyła pole `user` do route handlera
`app/api/demo-user/route.ts`, który woła `switchDemoUser(request, { cookie, accept })`. Po zmianie
wraca na stronę, z której wysłano formularz, jeśli jest z tego samego hosta; z `returnTo: "home"`
(panel pracodawcy) zawsze na stronę główną.
