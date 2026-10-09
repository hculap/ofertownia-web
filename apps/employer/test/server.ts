import { setupServer } from "msw/node";

/** Serwer MSW dla testów. Każdy test dodaje potrzebne handlery przez `server.use(...)`. */
export const server = setupServer();

export const OFFERS = "http://offers.test";
export const APPLICATIONS = "http://applications.test";
export const CANDIDATES = "http://candidates.test";
