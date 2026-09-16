# @ofertownia/api-client

Typy i klienci HTTP usług Ofertowni, używane wyłącznie po stronie serwera aplikacji Next.js.

## Typy z kontraktów

Kopie kontraktów leżą w `contracts/consumed/` w katalogu głównym repozytorium. Typy w `src/generated/`
generuje z nich `openapi-typescript`:

```bash
pnpm --filter @ofertownia/api-client generate
```

Wygenerowane pliki są w repozytorium. Po zmianie kopii kontraktu uruchom generowanie ponownie i dołącz
zmienione pliki do tego samego commita. `src/types.ts` nadaje typom nazwy domenowe (np. `OfferListItem`,
`ApplicationDetails`) na podstawie ścieżek i operacji z kontraktów.
