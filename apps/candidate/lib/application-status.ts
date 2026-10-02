import type { ApplicationStage } from "@ofertownia/api-client";

/** Status aplikacji widziany przez kandydata. Szczegóły etapów zna tylko pracodawca. */
const CANDIDATE_STATUS: Record<ApplicationStage, string> = {
  new: "Wysłana",
  in_review: "W toku",
  interview: "W toku",
  offer: "W toku",
  hired: "Zakończona: zatrudnienie",
  rejected: "Zakończona: odrzucona",
};

export function candidateStatusLabel(stage: ApplicationStage): string {
  return CANDIDATE_STATUS[stage] ?? "W toku";
}
