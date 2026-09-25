import "server-only";
import { isApiError, type OfferDetails } from "@ofertownia/api-client";
import { cache } from "react";
import { offersApi } from "./services";

/** Ogłoszenie opublikowane albo wygasłe; `null`, gdy usługa go nie zwraca (szkic, archiwum, brak). */
export const getOffer = cache(async (id: number): Promise<OfferDetails | null> => {
  try {
    return await offersApi().getOffer(id);
  } catch (error) {
    if (isApiError(error, 404)) return null;
    throw error;
  }
});

export function acceptsApplications(offer: OfferDetails): boolean {
  return offer.status === "published";
}
