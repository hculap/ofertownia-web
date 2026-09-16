// Typy domenowe wyprowadzone z wygenerowanych kontraktów. Odwołujemy się do ścieżek i operacji,
// a nie do nazw schematów, bo nazwy schematów wybiera usługa udostępniająca kontrakt.
import type { paths as ApplicationsPaths } from "./generated/applications";
import type { paths as CandidatesPaths } from "./generated/candidates";
import type { paths as OffersPaths } from "./generated/offers";
import type { paths as StatisticsPaths } from "./generated/statistics";

type JsonResponse<Operation, Status extends number> = Operation extends { responses: infer Responses }
  ? Status extends keyof Responses
    ? Responses[Status] extends { content: { "application/json": infer Body } }
      ? Body
      : never
    : never
  : never;

type JsonRequest<Operation> = Operation extends { requestBody?: infer RequestBody }
  ? NonNullable<RequestBody> extends { content: { "application/json": infer Body } }
    ? Body
    : never
  : never;

type Query<Operation> = Operation extends { parameters: { query?: infer Params } } ? NonNullable<Params> : never;

/**
 * Usługi zawsze zwracają wszystkie pola odpowiedzi (wartości puste jako `null`),
 * więc pola odpowiedzi traktujemy jako obecne, niezależnie od listy `required` w kontrakcie.
 */
export type Complete<T> = T extends readonly (infer Item)[]
  ? Complete<Item>[]
  : T extends object
    ? { [Key in keyof T]-?: Complete<Exclude<T[Key], undefined>> }
    : T;

type Response<Operation, Status extends number = 200> = Complete<JsonResponse<Operation, Status>>;

// Ogłoszenia (usługa offers)

export type OfferFilters = Query<OffersPaths["/offers"]["get"]>;
export type OfferListItem = Response<OffersPaths["/offers"]["get"]>["items"][number];
export type OfferDetails = Response<OffersPaths["/offers/{id}"]["get"]>;
export type OfferCategory = OfferListItem["category"];
export type OfferStatus = OfferDetails["status"];
export type ViewSource = JsonRequest<OffersPaths["/offers/{id}/views"]["post"]>["source"];

export type EmployerOffer = Response<OffersPaths["/employer/offers"]["get"]>["items"][number];
export type EmployerOfferDetails = Response<OffersPaths["/employer/offers/{id}"]["get"]>;
export type OfferInput = JsonRequest<OffersPaths["/employer/offers"]["post"]>;
export type EmployerProfile = Response<OffersPaths["/employer/profile"]["get"]>;
export type DailyViews = Response<OffersPaths["/employer/offers/{id}/views/daily"]["get"]>;

export type InternalOffer = Response<OffersPaths["/internal/offers/{id}"]["get"]>;
export type EmployerDirectoryEntry = Response<OffersPaths["/internal/employers"]["get"]>["items"][number];

// Aplikacje (usługa applications)

export type ApplicationInput = JsonRequest<ApplicationsPaths["/applications"]["post"]>;
export type SubmittedApplication = Response<ApplicationsPaths["/applications"]["post"], 201>;
export type ApplicationSource = ApplicationInput["source"];
export type CandidateApplication = Response<ApplicationsPaths["/candidate/applications"]["get"]>["items"][number];
export type ApplicationStage = CandidateApplication["stage"];

export type OfferApplications = Response<ApplicationsPaths["/employer/offers/{offerId}/applications"]["get"]>;
export type OfferApplication = OfferApplications["items"][number];
export type CandidateSummary = OfferApplication["candidate"];
export type ApplicationDetails = Response<ApplicationsPaths["/employer/applications/{id}"]["get"]>;
export type StageChange = ApplicationDetails["stageHistory"][number];
export type StageChangeResult = Response<ApplicationsPaths["/employer/applications/{id}/stage"]["put"]>;
export type RatingResult = Response<ApplicationsPaths["/employer/applications/{id}/rating"]["put"]>;

// Statystyki ogłoszeń (kontrakt statistics.yaml usługi applications)

export type OfferStatsList = Response<StatisticsPaths["/employer/stats/offers"]["get"]>;
export type OfferStats = Response<StatisticsPaths["/employer/offers/{offerId}/stats"]["get"]>;

// Kandydaci (usługa candidates)

export type CandidateProfile = Response<CandidatesPaths["/candidate/profile"]["get"]>;
export type ProfileInput = JsonRequest<CandidatesPaths["/candidate/profile"]["put"]>;
export type ConsentList = Response<CandidatesPaths["/candidate/consents"]["get"]>;
export type ConsentState = ConsentList["items"][number];
export type ConsentInput = JsonRequest<CandidatesPaths["/candidate/consents"]["put"]>;
export type ConsentType = ConsentInput["type"];
