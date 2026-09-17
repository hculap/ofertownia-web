import { type ClientOptions, createHttpClient } from "./http";
import type { CandidateProfile, ConsentInput, ConsentList, ProfileInput } from "./types";

/** Klient usługi kandydatów. Nagłówek kandydata demo przekazuj w `options.headers`. */
export function createCandidatesClient(options: ClientOptions) {
  const http = createHttpClient(options);

  return {
    getProfile: () => http.get<CandidateProfile>("/candidate/profile"),
    updateProfile: (input: ProfileInput) => http.put<CandidateProfile>("/candidate/profile", input),
    getConsents: () => http.get<ConsentList>("/candidate/consents"),
    updateConsent: (input: ConsentInput) => http.put<ConsentList>("/candidate/consents", input),
  };
}

export type CandidatesClient = ReturnType<typeof createCandidatesClient>;
