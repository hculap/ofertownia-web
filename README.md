# ofertownia-web

Aplikacje webowe Ofertowni w jednym repozytorium (pnpm + Turborepo):

- `apps/candidate`: serwis dla kandydatów, http://localhost:3000
- `apps/employer`: panel pracodawcy, http://localhost:3001

## Wymagania

- Node.js 22
- pnpm 10 (wersja z pola `packageManager`, np. przez `corepack enable`)

## Najważniejsze komendy

```bash
pnpm install
pnpm test        # testy wszystkich aplikacji i pakietów
pnpm build       # build produkcyjny aplikacji
```

## Panel pracodawcy bez usług (tryb mocków)

Panel da się uruchomić bez żadnej usługi backendowej:

```bash
pnpm --filter @ofertownia/employer dev:mocks
```

Skrypt ustawia `API_MOCKS=1`. Wtedy `apps/employer/instrumentation.ts` uruchamia w procesie serwera Next.js
serwer MSW z handlerami z `@ofertownia/api-client/mocks`. Strony i route handlery działają tak samo jak
z prawdziwymi usługami, tylko odpowiedzi przychodzą z danych przykładowych w
`packages/api-client/src/mocks/data/`: pracodawcy 1 i 2, ogłoszenia 101–108 i aplikacje na nie.
Kandydaci mają w tych danych etykiety („Kandydat 2001”), a osoby z firm „Użytkownik 11” itd.

Czasy w danych są zapisane względem dnia D (np. `D-18T10:15`) i liczone od dzisiejszej daty, więc
statusy ogłoszeń zgadzają się z kalendarzem. Zmiany zrobione w panelu (nowe ogłoszenie, zmiana etapu,
ocena) są trzymane w pamięci do restartu serwera.

## Obrazy Docker

Każda aplikacja ma własny `Dockerfile`; kontekstem budowania jest katalog główny repozytorium.
`turbo prune` wybiera tylko pakiety potrzebne danej aplikacji, a obraz zawiera build `standalone`
Next.js uruchamiany jako użytkownik `node`.

```bash
docker build -f apps/candidate/Dockerfile -t ofertownia-candidate-web:local .
docker build -f apps/employer/Dockerfile -t ofertownia-employer-web:local .
```

Kontener słucha na porcie 3000 (kandydat) albo 3001 (panel pracodawcy). Adresy usług podaj w zmiennych
`OFFERS_API_URL`, `APPLICATIONS_API_URL` i `CANDIDATES_API_URL`.
