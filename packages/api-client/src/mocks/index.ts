/**
 * Mocki usług dla trybu bez backendu (MSW). Dane to wycinek danych przykładowych platformy:
 * pracodawcy 1 i 2, ogłoszenia 101–108 i aplikacje na nie, z etykietami demo zamiast danych osobowych.
 */
import { createEmployerHandlers, type ServiceUrls } from "./employer-handlers";
import { createStatisticsHandlers } from "./statistics-handlers";
import type { MockStore } from "./store";

export { createEmployerHandlers, createStatisticsHandlers, type ServiceUrls };
export { createMockStore, type MockApplication, type MockEmployer, type MockOffer, type MockStore } from "./store";
export { dataDay, seedDate, seedTime } from "./seed-time";

/** Wszystkie handlery mocków panelu pracodawcy na jednym stanie. */
export function createMockHandlers(store: MockStore, urls: ServiceUrls) {
  return [...createEmployerHandlers(store, urls), ...createStatisticsHandlers(store, urls)];
}
