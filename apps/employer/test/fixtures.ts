import type { ApplicationDetails, EmployerOffer, EmployerOfferDetails, OfferApplication } from "@ofertownia/api-client";

export function employerOffer(overrides: Partial<EmployerOffer> = {}): EmployerOffer {
  return {
    id: 101,
    title: "Programista .NET",
    city: "Warszawa",
    category: "it",
    salaryMin: 9200,
    salaryMax: 11600,
    status: "published",
    createdAt: "2026-11-14T07:23:00Z",
    publishedAt: "2026-11-15T10:15:00Z",
    expiresAt: "2026-12-15T10:15:00Z",
    archivedAt: null,
    ...overrides,
  };
}

export function employerOfferDetails(overrides: Partial<EmployerOfferDetails> = {}): EmployerOfferDetails {
  return {
    ...employerOffer(),
    description: "Szukamy osoby do rozwoju systemu rozliczeń.\n\nPraca hybrydowa.",
    ...overrides,
  };
}

export function offerApplication(overrides: Partial<OfferApplication> = {}): OfferApplication {
  return {
    id: 30001,
    candidate: { id: 2001, displayName: "Kandydat 1", city: "Warszawa", anonymized: false },
    submittedAt: "2026-11-20T09:30:00Z",
    source: "list",
    stage: "new",
    rating: null,
    viewed: false,
    ...overrides,
  };
}

export function applicationDetails(overrides: Partial<ApplicationDetails> = {}): ApplicationDetails {
  return {
    id: 30001,
    offerId: 101,
    candidate: { id: 2001, displayName: "Kandydat 1", city: "Warszawa", anonymized: false },
    coverLetter: "Dzień dobry,\n\nchętnie dołączę do zespołu.",
    source: "list",
    stage: "in_review",
    rating: 3,
    submittedAt: "2026-11-20T09:30:00Z",
    viewedAt: null,
    stageHistory: [{ fromStage: "new", toStage: "in_review", changedByUserId: 11, changedAt: "2026-11-21T10:00:00Z" }],
    ...overrides,
  };
}
