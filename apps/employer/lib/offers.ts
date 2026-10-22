import "server-only";
import {
  type ApplicationDetails,
  type ApplicationStage,
  type EmployerOfferDetails,
  isApiError,
  type OfferApplications,
} from "@ofertownia/api-client";
import { notFound } from "next/navigation";
import { cache } from "react";
import { currentEmployer } from "./demo-user";
import { employerApis } from "./services";

/**
 * Ogłoszenie wybranego pracodawcy albo strona 404 (także dla ogłoszenia innej firmy).
 * `cache` łączy wołania z `generateMetadata` i strony w jedno żądanie do usługi.
 */
export const getEmployerOfferOrNotFound = cache(async (offerId: number): Promise<EmployerOfferDetails> => {
  const { offers } = employerApis(await currentEmployer());
  try {
    return await offers.getEmployerOffer(offerId);
  } catch (error) {
    if (isApiError(error, 404)) notFound();
    throw error;
  }
});

export function isEditable(status: EmployerOfferDetails["status"]): boolean {
  return status === "draft" || status === "published";
}

/** Aplikacje na ogłoszenie wybranego pracodawcy albo strona 404. */
export async function listApplicationsOrNotFound(offerId: number, stage?: ApplicationStage): Promise<OfferApplications> {
  const { applications } = employerApis(await currentEmployer());
  try {
    return await applications.listOfferApplications(offerId, stage);
  } catch (error) {
    if (isApiError(error, 404)) notFound();
    throw error;
  }
}

/** Aplikacja na ogłoszenie wybranego pracodawcy albo strona 404. */
export const getApplicationOrNotFound = cache(async (applicationId: number): Promise<ApplicationDetails> => {
  const { applications } = employerApis(await currentEmployer());
  try {
    return await applications.getApplication(applicationId);
  } catch (error) {
    if (isApiError(error, 404)) notFound();
    throw error;
  }
});
