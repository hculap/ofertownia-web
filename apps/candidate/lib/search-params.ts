import type { OfferCategory, OfferFilters, ViewSource } from "@ofertownia/api-client";
import { OFFER_CATEGORIES } from "@ofertownia/ui";

export type SearchParams = Record<string, string | string[] | undefined>;

export function firstValue(value: string | string[] | undefined): string | undefined {
  return Array.isArray(value) ? value[0] : value;
}

function isCategory(value: string): value is OfferCategory {
  return (OFFER_CATEGORIES as readonly string[]).includes(value);
}

/** Filtry listy ofert z adresu strony. Puste i nieznane wartości są pomijane. */
export function readOfferFilters(params: SearchParams): OfferFilters {
  const q = firstValue(params.q)?.trim().slice(0, 100);
  const city = firstValue(params.city)?.trim().slice(0, 60);
  const category = firstValue(params.category);
  return {
    ...(q ? { q } : {}),
    ...(city ? { city } : {}),
    ...(category && isCategory(category) ? { category } : {}),
  };
}

const SOURCES: readonly string[] = ["list", "search", "direct"] satisfies ViewSource[];

/** Źródło wejścia na ogłoszenie z parametru `src`; brak lub nieznana wartość to wejście bezpośrednie. */
export function parseSource(value: unknown): ViewSource {
  return typeof value === "string" && SOURCES.includes(value) ? (value as ViewSource) : "direct";
}

/** Identyfikator z segmentu adresu; `null`, gdy to nie jest dodatnia liczba całkowita. */
export function parseId(value: string): number | null {
  if (!/^\d{1,9}$/.test(value)) return null;
  const id = Number(value);
  return id > 0 ? id : null;
}
