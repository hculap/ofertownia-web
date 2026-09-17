import { type ClientOptions, createHttpClient } from "./http";
import type {
  ApplicationDetails,
  ApplicationInput,
  ApplicationSource,
  ApplicationStage,
  CandidateApplication,
  OfferApplications,
  RatingResult,
  StageChangeResult,
  SubmittedApplication,
} from "./types";

/** Klient usługi aplikacji. Nagłówki kandydata albo pracodawcy demo przekazuj w `options.headers`. */
export function createApplicationsClient(options: ClientOptions) {
  const http = createHttpClient(options);

  return {
    recordFormView: (offerId: number, source: ApplicationSource) => http.post(`/offers/${offerId}/form-views`, { source }),
    submitApplication: (input: ApplicationInput) => http.post<SubmittedApplication>("/applications", input),
    listCandidateApplications: () => http.get<{ items: CandidateApplication[] }>("/candidate/applications"),

    listOfferApplications: (offerId: number, stage?: ApplicationStage) =>
      http.get<OfferApplications>(`/employer/offers/${offerId}/applications`, { stage }),
    getApplication: (id: number) => http.get<ApplicationDetails>(`/employer/applications/${id}`),
    markApplicationViewed: (id: number) => http.post(`/employer/applications/${id}/viewed`),
    changeApplicationStage: (id: number, stage: ApplicationStage) =>
      http.put<StageChangeResult>(`/employer/applications/${id}/stage`, { stage }),
    rateApplication: (id: number, rating: number) => http.put<RatingResult>(`/employer/applications/${id}/rating`, { rating }),
  };
}

export type ApplicationsClient = ReturnType<typeof createApplicationsClient>;
