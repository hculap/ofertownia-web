export interface ApplicationFormState {
  status: "idle" | "error";
  message?: string;
  fieldErrors?: Record<string, string[]>;
  /** Wartości z ostatniego wysłania, żeby formularz ich nie zgubił po błędzie. */
  values?: { coverLetter: string; consentFutureRecruitment: boolean };
}

export const initialApplicationFormState: ApplicationFormState = { status: "idle" };

export const COVER_LETTER_MAX_LENGTH = 4000;
