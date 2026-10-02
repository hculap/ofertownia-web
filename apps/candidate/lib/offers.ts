import "server-only";
import { type InternalOffer, isApiError, type OfferDetails } from "@ofertownia/api-client";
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

/** Ogłoszenia, na które kandydat aplikował (dowolny status), pobrane raz na identyfikator. */
export async function offersById(ids: readonly number[]): Promise<Map<number, InternalOffer>> {
  const api = offersApi();
  const offers = await Promise.all(
    [...new Set(ids)].map(async (id) => {
      try {
        return await api.getInternalOffer(id);
      } catch (error) {
        if (isApiError(error, 404)) return null;
        throw error;
      }
    }),
  );
  return new Map(offers.filter((offer) => offer !== null).map((offer) => [offer.id, offer]));
}
