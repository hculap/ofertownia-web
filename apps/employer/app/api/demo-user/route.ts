import { DEMO_EMPLOYER_COOKIE, parseEmployer, switchDemoUser } from "@ofertownia/dev-auth";

/** Zmiana pracodawcy lub osoby. Po zmianie wracamy do listy, bo bieżąca strona może należeć do innej firmy. */
export function POST(request: Request) {
  return switchDemoUser(request, {
    cookie: DEMO_EMPLOYER_COOKIE,
    accept: (value) => parseEmployer(value) !== null,
    returnTo: "home",
  });
}
