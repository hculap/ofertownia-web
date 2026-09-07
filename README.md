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
