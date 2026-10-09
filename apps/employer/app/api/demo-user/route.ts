import { parseEmployer, switchDemoUser } from "@ofertownia/dev-auth";

/** Zmiana pracodawcy lub osoby. Po zmianie wracamy do listy, bo bieżąca strona może należeć do innej firmy. */
export function POST(request: Request) {
  return switchDemoUser(request, { accept: (value) => parseEmployer(value) !== null, returnTo: "home" });
}
