import "server-only";
import { createApplicationsClient, createOffersClient, serviceUrl } from "@ofertownia/api-client";
import { type DemoEmployer, employerHeaders } from "@ofertownia/dev-auth";

/** Klienci usług z nagłówkami wybranego pracodawcy i osoby. */
export function employerApis(employer: DemoEmployer) {
  const headers = employerHeaders(employer);
  return {
    offers: createOffersClient({ baseUrl: serviceUrl("offers"), headers }),
    applications: createApplicationsClient({ baseUrl: serviceUrl("applications"), headers }),
  };
}
