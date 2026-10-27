/**
 * Mocki usług dla trybu bez backendu (MSW). Dane to wycinek danych przykładowych platformy:
 * pracodawcy 1 i 2, ogłoszenia 101–108 i aplikacje na nie, z etykietami demo zamiast danych osobowych.
 */
export { createEmployerHandlers, type ServiceUrls } from "./employer-handlers";
export { createMockStore, type MockApplication, type MockEmployer, type MockOffer, type MockStore } from "./store";
export { dataDay, seedDate, seedTime } from "./seed-time";
