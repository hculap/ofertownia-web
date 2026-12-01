# ofertownia-web

Aplikacje webowe Ofertowni w jednym repozytorium (pnpm + Turborepo):

- `apps/candidate`: serwis dla kandydatów, http://localhost:3000 (oferty, aplikowanie, moje aplikacje, profil),
- `apps/employer`: panel pracodawcy, http://localhost:3001 (ogłoszenia, kandydaci, etapy rekrutacji).

Obie aplikacje to Next.js (App Router) z warstwą serwerową, która woła usługi `ofertownia-offers`,
`ofertownia-applications` i `ofertownia-candidates`. Mapa usług i portów jest w repozytorium
`ofertownia-platform`.

## Wymagania

- Node.js 22
- pnpm 10 (wersja z pola `packageManager`, np. przez `corepack enable`)

## Najważniejsze komendy

```bash
pnpm install
pnpm dev         # obie aplikacje w trybie deweloperskim (potrzebują działających usług)
pnpm test        # testy wszystkich aplikacji i pakietów (Turborepo)
pnpm vitest      # Vitest w trybie obserwowania, dla całego repozytorium albo w katalogu pakietu
pnpm lint
pnpm typecheck
pnpm build       # build produkcyjny obu aplikacji
```

Jedna aplikacja: `pnpm --filter @ofertownia/employer dev` (albo `@ofertownia/candidate`).

## Struktura

```
apps/candidate        serwis dla kandydatów (port 3000)
apps/employer         panel pracodawcy (port 3001)
packages/ui           wspólne komponenty: Tile, Table, StatusBadge, Counter, SidePanel, Button, Field
packages/api-client   typy z kontraktów, klienci HTTP usług, mocki MSW
packages/dev-auth     użytkownik demo: ciasteczko, nagłówki, przełącznik w nagłówku strony
packages/config       wspólne ustawienia TypeScript i ESLint
contracts/consumed    kopie kontraktów usług, z których korzystamy
```

Pakiety w `packages/` nie mają własnego kroku budowania: aplikacje kompilują ich źródła
(`transpilePackages` w `next.config.ts`).

## Konfiguracja

Adresy usług podaje się w zmiennych środowiskowych (wzór w `.env.example`):

| Zmienna | Domyślnie |
|---|---|
| `OFFERS_API_URL` | `http://localhost:5101` |
| `APPLICATIONS_API_URL` | `http://localhost:5102` |
| `CANDIDATES_API_URL` | `http://localhost:5103` |
| `API_MOCKS` | brak; `1` włącza mocki w panelu pracodawcy |

Zmienne czyta tylko serwer, nie mają prefiksu `NEXT_PUBLIC_`.

## Użytkownik demo

Logowania nie ma. Wybrany użytkownik jest w ciasteczku aplikacji, a warstwa serwerowa zamienia go
na nagłówki, którym ufają usługi:

- serwis kandydata: ciasteczko `ofertownia-demo-candidate` z identyfikatorem kandydata, domyślnie `2001`
  → `X-Demo-Candidate-Id`,
- panel pracodawcy: ciasteczko `ofertownia-demo-employer` z wartością `pracodawca:osoba`, domyślnie `1:11`
  → `X-Demo-Employer-Id` i `X-Demo-User-Id`.

Każda aplikacja ma własne ciasteczko, bo przeglądarka nie rozdziela ciasteczek według portu: przy jednej
nazwie zmiana użytkownika na `localhost:3000` zmieniałaby go też na `localhost:3001`.

Przełącznik w nagłówku strony wysyła formularz do `POST /api/demo-user`, który ustawia ciasteczko.

## Jak aplikacje rozmawiają z usługami

Przeglądarka nigdy nie woła usług. Dane do stron pobierają komponenty serwerowe, formularze wysyłają
akcje serwerowe, a pozostałe interakcje z przeglądarki (przyciski, zapis wyświetleń) idą do route
handlerów aplikacji w `app/api/**/route.ts`. Uzasadnienie jest w `.knowledge/2026-09-warstwa-serwerowa.md`.

Wzorcem route handlera jest `apps/employer/app/api/offers/[id]/archive/route.ts`:

```ts
export async function POST(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const offerId = parseId((await params).id);
  if (offerId === null) {
    return problemResponse(404, "Nie znaleziono", "Nie znaleziono ogłoszenia.");
  }

  try {
    const offer = await employerApis(employerFromRequest(request)).offers.archiveOffer(offerId);
    return Response.json(offer);
  } catch (error) {
    return errorResponse(error);
  }
}
```

1. Parametry z adresu i treść żądania sprawdzamy na miejscu: błędny identyfikator to 404 (`problemResponse`),
   złe dane to 400 z `validationProblemResponse({ pole: ["komunikat"] })`, w tym samym kształcie co błędy
   walidacji usług (`type`, `title`, `status`, `errors`).
2. Użytkownika demo bierzemy z ciasteczka żądania (`employerFromRequest`, `candidateIdFromRequest`).
3. Usługę wołamy klientem z `@ofertownia/api-client`; klient dokłada nagłówki demo.
4. Błąd usługi (np. 409 z wyjaśnieniem) `errorResponse` oddaje przeglądarce jako problem details
   z tym samym statusem, a brak odpowiedzi usługi jako 502.

Po stronie przeglądarki komponent kliencki woła `fetch("/api/offers/101/archive", { method: "POST" })`,
pokazuje komunikat z odpowiedzi błędu (`detail`, a przy błędzie walidacji pierwszy komunikat z `errors`)
i po sukcesie odświeża dane strony (`router.refresh()`).
Testy takich handlerów są obok nich, np. `archive/route.test.ts` (MSW udaje usługę).

## Kontrakty i typy

`contracts/consumed/` zawiera kopie kontraktów OpenAPI dostarczonych przez usługi:
`offers/openapi.yaml`, `applications/openapi.yaml`, `applications/statistics.yaml`,
`candidates/openapi.yaml`. Nie zmieniamy ich ręcznie: nowa wersja przychodzi z repozytorium usługi.
Po podmianie kopii wygeneruj typy jedną komendą i dołącz zmiany do tego samego commita:

```bash
pnpm --filter @ofertownia/api-client generate
```

## Testy

Vitest z Testing Library (jsdom) i MSW. Każda aplikacja i każdy pakiet z testami ma własny
`vitest.config`, a `vitest.config.ts` w katalogu głównym zbiera je w jeden przebieg dla `pnpm vitest`.

- Komponenty serwerowe testujemy, renderując wynik funkcji strony: `render(await Page({ params, searchParams }))`.
- Route handlery i akcje serwerowe działają w środowisku `node` (`// @vitest-environment node` na górze pliku).
- Usługi udaje MSW (`test/server.ts` w każdej aplikacji); adresy usług w testach to `http://offers.test` itd.
- `next/headers` i `next/navigation` podmienia `test/next-mocks.ts`.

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
`OFFERS_API_URL`, `APPLICATIONS_API_URL` i `CANDIDATES_API_URL`. Obraz panelu uruchomiony
z `-e API_MOCKS=1` działa na mockach, bez usług.

## Publikacja obrazów

`.github/workflows/images.yml` buduje oba obrazy dla `linux/amd64` i `linux/arm64` po każdym pushu do
`main` (albo ręcznie) i publikuje je w `ghcr.io/hculap/ofertownia-candidate-web` oraz
`ghcr.io/hculap/ofertownia-employer-web` z tagami `w1` i `sha-<skrót commita>`.
