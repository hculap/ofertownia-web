import { type ClientOptions, createHttpClient } from "./http";
import type {
  EmployerDirectoryEntry,
  EmployerOffer,
  EmployerOfferDetails,
  EmployerProfile,
  InternalOffer,
  OfferDetails,
  OfferFilters,
  OfferInput,
  OfferListItem,
  OfferStatus,
  ViewSource,
} from "./types";

/** Klient usługi ogłoszeń. Nagłówki pracodawcy demo przekazuj w `options.headers`. */
export function createOffersClient(options: ClientOptions) {
  const http = createHttpClient(options);

  return {
    listOffers: (filters: OfferFilters = {}) => http.get<{ items: OfferListItem[] }>("/offers", filters),
    getOffer: (id: number) => http.get<OfferDetails>(`/offers/${id}`),
    recordOfferView: (id: number, source: ViewSource) => http.post(`/offers/${id}/views`, { source }),

    listEmployerOffers: (status?: OfferStatus) => http.get<{ items: EmployerOffer[] }>("/employer/offers", { status }),
    getEmployerOffer: (id: number) => http.get<EmployerOfferDetails>(`/employer/offers/${id}`),
    createOffer: (input: OfferInput) => http.post<EmployerOfferDetails>("/employer/offers", input),
    updateOffer: (id: number, input: OfferInput) => http.put<EmployerOfferDetails>(`/employer/offers/${id}`, input),
    publishOffer: (id: number) => http.post<EmployerOfferDetails>(`/employer/offers/${id}/publish`),
    archiveOffer: (id: number) => http.post<EmployerOfferDetails>(`/employer/offers/${id}/archive`),
    getEmployerProfile: () => http.get<EmployerProfile>("/employer/profile"),

    getInternalOffer: (id: number) => http.get<InternalOffer>(`/internal/offers/${id}`),
    listEmployers: () => http.get<{ items: EmployerDirectoryEntry[] }>("/internal/employers"),
  };
}

export type OffersClient = ReturnType<typeof createOffersClient>;
