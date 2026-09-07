# ofertownia-web

Aplikacje webowe Ofertowni: serwis dla kandydatów (`apps/candidate`, port 3000) i panel pracodawcy (`apps/employer`, port 3001). Mapa usług, zdarzeń i portów: repozytorium `ofertownia-platform`.

## Kontrakty
- `contracts/consumed/`: kopie kontraktów usług, z których korzystamy.
- Typy w `packages/api-client/src/generated/` powstają z tych kopii: `pnpm --filter @ofertownia/api-client generate`.

## Budowanie i testy
- `pnpm install`
- `pnpm test` (wszystkie aplikacje i pakiety przez Turborepo)
- `pnpm vitest` (Vitest w trybie obserwowania; w katalogu pakietu uruchamia tylko jego testy)

## Zasady
- Nie zmieniaj plików w `contracts/consumed/`. To kopie, źródłem jest usługa, która je udostępnia.
- Przeglądarka nie woła usług bezpośrednio: dane pobiera warstwa serwerowa Next.js.
- Bez danych osobowych w logach (imię, nazwisko, e-mail, telefon, treść listu): logujemy identyfikatory.
- Każda zmiana z testem albo z opisanym powodem, dlaczego testu nie ma.
- Nie czytaj plików `.env`.
