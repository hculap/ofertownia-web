import type { ApplicationStage, OfferStatus } from "@ofertownia/api-client";
import { APPLICATION_STAGES, OFFER_STATUSES } from "@ofertownia/ui";

export type SearchParams = Record<string, string | string[] | undefined>;

export function firstValue(value: string | string[] | undefined): string | undefined {
  return Array.isArray(value) ? value[0] : value;
}

/** Identyfikator z segmentu adresu; `null`, gdy to nie jest dodatnia liczba całkowita. */
export function parseId(value: string): number | null {
  if (!/^\d{1,9}$/.test(value)) return null;
  const id = Number(value);
  return id > 0 ? id : null;
}

export function parseOfferStatus(value: string | undefined): OfferStatus | undefined {
  return (OFFER_STATUSES as readonly string[]).includes(value ?? "") ? (value as OfferStatus) : undefined;
}

export function parseStage(value: string | undefined): ApplicationStage | undefined {
  return (APPLICATION_STAGES as readonly string[]).includes(value ?? "") ? (value as ApplicationStage) : undefined;
}
