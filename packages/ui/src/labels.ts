/** Wartości słownikowe z kontraktów usług i ich polskie etykiety. */

export const OFFER_STATUSES = ["draft", "published", "expired", "archived"] as const;
export type OfferStatus = (typeof OFFER_STATUSES)[number];

export const offerStatusLabels: Record<OfferStatus, string> = {
  draft: "Szkic",
  published: "Opublikowane",
  expired: "Wygasłe",
  archived: "Archiwalne",
};

export const OFFER_CATEGORIES = [
  "it",
  "sprzedaz",
  "obsluga-klienta",
  "logistyka",
  "finanse",
  "marketing",
  "administracja",
] as const;
export type OfferCategory = (typeof OFFER_CATEGORIES)[number];

export const categoryLabels: Record<OfferCategory, string> = {
  it: "IT",
  sprzedaz: "Sprzedaż",
  "obsluga-klienta": "Obsługa klienta",
  logistyka: "Logistyka",
  finanse: "Finanse",
  marketing: "Marketing",
  administracja: "Administracja",
};

export const APPLICATION_STAGES = ["new", "in_review", "interview", "offer", "hired", "rejected"] as const;
export type ApplicationStage = (typeof APPLICATION_STAGES)[number];

export const stageLabels: Record<ApplicationStage, string> = {
  new: "Nowa",
  in_review: "W weryfikacji",
  interview: "Rozmowa",
  offer: "Oferta",
  hired: "Zatrudnienie",
  rejected: "Odrzucona",
};

export const APPLICATION_SOURCES = ["list", "search", "direct"] as const;
export type ApplicationSource = (typeof APPLICATION_SOURCES)[number];

export const sourceLabels: Record<ApplicationSource, string> = {
  list: "Lista ofert",
  search: "Wyszukiwarka",
  direct: "Link bezpośredni",
};

export const CITIES = ["Warszawa", "Kraków", "Gdańsk", "Wrocław", "Poznań", "Łódź"] as const;

/** Etykieta dla wartości, której słownik nie zna (np. nowej w kontrakcie). */
export function labelFor<K extends string>(labels: Record<K, string>, value: string): string {
  return Object.hasOwn(labels, value) ? labels[value as K] : value;
}
