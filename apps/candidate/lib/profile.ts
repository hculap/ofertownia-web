import "server-only";
import { type CandidateProfile, type ConsentState, isApiError } from "@ofertownia/api-client";
import { candidatesApi } from "./services";

/** Profil kandydata; `null` dla profilu zanonimizowanego albo nieistniejącego (usługa zwraca 404). */
export async function getProfile(candidateId: number): Promise<CandidateProfile | null> {
  try {
    return await candidatesApi(candidateId).getProfile();
  } catch (error) {
    if (isApiError(error, 404)) return null;
    throw error;
  }
}

/**
 * Zgody kandydata; `null`, gdy kandydat nie istnieje (usługa zwraca 404). Profil zanonimizowany
 * nadal ma zapisane zgody, więc po tym wyniku odróżniamy go od kandydata, którego nie ma.
 */
export async function getConsents(candidateId: number): Promise<ConsentState[] | null> {
  try {
    return (await candidatesApi(candidateId).getConsents()).items;
  } catch (error) {
    if (isApiError(error, 404)) return null;
    throw error;
  }
}
