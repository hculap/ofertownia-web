import { http, HttpResponse } from "msw";
import { setupServer } from "msw/node";

/**
 * Serwer MSW dla testów. Każdy test dodaje handlery usług przez `server.use(...)`.
 * Domyślnie odpowiadają tylko route handlery aplikacji, które strony wołają z przeglądarki
 * (zapis wyświetleń); testy, które je sprawdzają, nadpisują je własnymi.
 */
export const server = setupServer(
  http.post("*/api/offers/:id/views", () => new HttpResponse(null, { status: 204 })),
  http.post("*/api/offers/:id/form-views", () => new HttpResponse(null, { status: 204 })),
);

export const OFFERS = "http://offers.test";
export const APPLICATIONS = "http://applications.test";
export const CANDIDATES = "http://candidates.test";
