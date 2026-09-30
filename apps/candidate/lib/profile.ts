import "server-only";
import { type CandidateProfile, isApiError } from "@ofertownia/api-client";
import { candidatesApi } from "./services";

/** Profil kandydata; `null` dla profilu zanonimizowanego (usługa zwraca 404). */
export async function getProfile(candidateId: number): Promise<CandidateProfile | null> {
  try {
    return await candidatesApi(candidateId).getProfile();
  } catch (error) {
    if (isApiError(error, 404)) return null;
    throw error;
  }
}
