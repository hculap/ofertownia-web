"use server";

import { currentCandidateId } from "@/lib/demo-user";
import { parseId, parseSource } from "@/lib/search-params";
import { applicationsApi, candidatesApi } from "@/lib/services";
import { isApiError } from "@ofertownia/api-client";
import { redirect } from "next/navigation";
import { type ApplicationFormState, COVER_LETTER_MAX_LENGTH } from "./state";

export async function submitApplication(_previous: ApplicationFormState, formData: FormData): Promise<ApplicationFormState> {
  const offerId = parseId(String(formData.get("offerId") ?? ""));
  const source = parseSource(formData.get("source"));
  const coverLetter = String(formData.get("coverLetter") ?? "").trim();
  const consentCurrentRecruitment = formData.get("consentCurrentRecruitment") === "on";
  const consentFutureRecruitment = formData.get("consentFutureRecruitment") === "on";
  const values = { coverLetter, consentFutureRecruitment };

  if (offerId === null) {
    return { status: "error", message: "Nie znaleziono ogłoszenia.", values };
  }

  const fieldErrors: Record<string, string[]> = {};
  if (!consentCurrentRecruitment) {
    fieldErrors.consentCurrentRecruitment = ["Zgoda na udział w rekrutacji jest wymagana."];
  }
  if (coverLetter.length > COVER_LETTER_MAX_LENGTH) {
    fieldErrors.coverLetter = [`List motywacyjny może mieć najwyżej ${COVER_LETTER_MAX_LENGTH} znaków.`];
  }
  if (Object.keys(fieldErrors).length > 0) {
    return { status: "error", fieldErrors, values };
  }

  const candidateId = await currentCandidateId();
  try {
    const candidates = candidatesApi(candidateId);
    await candidates.updateConsent({ type: "current_recruitment", granted: true });
    await candidates.updateConsent({ type: "future_recruitment", granted: consentFutureRecruitment });
    await applicationsApi(candidateId).submitApplication({ offerId, source, coverLetter, consentCurrentRecruitment: true });
  } catch (error) {
    if (isApiError(error, 400)) {
      return { status: "error", message: "Sprawdź dane w formularzu.", fieldErrors: error.fieldErrors, values };
    }
    if (isApiError(error, 404) || isApiError(error, 409)) {
      return { status: "error", message: error.problem?.detail ?? "Ogłoszenie nie przyjmuje już aplikacji.", values };
    }
    throw error;
  }

  redirect(`/offers/${offerId}/apply/sent`);
}
