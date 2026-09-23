import type { OfferDetails, OfferListItem } from "@ofertownia/api-client";

export function offerListItem(overrides: Partial<OfferListItem> = {}): OfferListItem {
  return {
    id: 101,
    title: "Programista .NET",
    employerId: 1,
    employerName: "Kotwica Software",
    city: "Warszawa",
    category: "it",
    salaryMin: 9200,
    salaryMax: 11600,
    publishedAt: "2026-11-15T10:15:00Z",
    expiresAt: "2026-12-15T10:15:00Z",
    ...overrides,
  };
}

export function offerDetails(overrides: Partial<OfferDetails> = {}): OfferDetails {
  return {
    ...offerListItem(),
    description: "Szukamy osoby na stanowisko: Programista .NET.\n\nOferujemy umowę o pracę.",
    status: "published",
    ...overrides,
  };
}
