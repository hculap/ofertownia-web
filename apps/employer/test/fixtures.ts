import type { EmployerOffer } from "@ofertownia/api-client";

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
