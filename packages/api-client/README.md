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

## Klienci HTTP

`createOffersClient`, `createApplicationsClient` i `createCandidatesClient` przyjmują adres usługi
i nagłówki użytkownika demo:

```ts
import { createOffersClient, serviceUrl } from "@ofertownia/api-client";

const offers = createOffersClient({ baseUrl: serviceUrl("offers"), headers: employerHeaders(employer) });
const { items } = await offers.listEmployerOffers("published");
```

Adresy usług pochodzą ze zmiennych `OFFERS_API_URL`, `APPLICATIONS_API_URL`, `CANDIDATES_API_URL`
(domyślnie `http://localhost:5101`, `5102`, `5103`). Odpowiedź z kodem błędu kończy się wyjątkiem
`ApiError` z polami `status` i `problem` (problem details z usługi). W route handlerach
`errorResponse(error)` przekazuje taki błąd do przeglądarki bez zmian.
