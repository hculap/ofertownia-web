import { type SetupServer, setupServer } from "msw/node";
import { serviceUrl } from "../config";
import { setServiceFetch } from "../http";
import { createEmployerHandlers } from "./employer-handlers";
import { createMockStore } from "./store";

const MOCK_SERVER = Symbol.for("ofertownia.api-client.mock-server");

type GlobalWithMockServer = typeof globalThis & { [MOCK_SERVER]?: SetupServer };

/**
 * Uruchamia mocki usług w procesie serwera Next.js (tryb `API_MOCKS=1`). Żądania pod adresy usług
 * z `OFFERS_API_URL` i `APPLICATIONS_API_URL` obsługuje MSW, pozostałe przechodzą dalej bez zmian.
 * Drugie wywołanie w tym samym procesie zwraca już działający serwer.
 */
export function startMockServer(): SetupServer {
  const global = globalThis as GlobalWithMockServer;
  const running = global[MOCK_SERVER];
  if (running) return running;

  const store = createMockStore();
  const server = setupServer(
    ...createEmployerHandlers(store, { offers: serviceUrl("offers"), applications: serviceUrl("applications") }),
  );
  server.listen({ onUnhandledRequest: "bypass" });
  setServiceFetch(globalThis.fetch);
  global[MOCK_SERVER] = server;
  return server;
}
