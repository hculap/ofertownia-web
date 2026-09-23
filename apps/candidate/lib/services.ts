import "server-only";
import {
  createApplicationsClient,
  createCandidatesClient,
  createOffersClient,
  serviceUrl,
} from "@ofertownia/api-client";
import { candidateHeaders } from "@ofertownia/dev-auth";

/** Publiczne endpointy usługi ogłoszeń i endpoint wewnętrzny z tytułem ogłoszenia. */
export function offersApi() {
  return createOffersClient({ baseUrl: serviceUrl("offers") });
}

export function applicationsApi(candidateId: number) {
  return createApplicationsClient({ baseUrl: serviceUrl("applications"), headers: candidateHeaders(candidateId) });
}

export function candidatesApi(candidateId: number) {
  return createCandidatesClient({ baseUrl: serviceUrl("candidates"), headers: candidateHeaders(candidateId) });
}
