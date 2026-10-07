export interface ProfileFormValues {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  city: string;
  headline: string;
  experience: string;
  /** Umiejętności oddzielone przecinkami. */
  skills: string;
  consentCurrentRecruitment: boolean;
  consentFutureRecruitment: boolean;
}

export interface ProfileFormState {
  status: "idle" | "saved" | "error";
  message?: string;
  fieldErrors?: Record<string, string[]>;
  values?: ProfileFormValues;
}

/** Błędy pola z odpowiedzi usługi, także dla elementów listy (np. `skills[2]`). */
export function errorsFor(fieldErrors: Record<string, string[]> | undefined, field: string): string[] {
  if (!fieldErrors) return [];
  return Object.entries(fieldErrors)
    .filter(([key]) => key === field || key.startsWith(`${field}[`) || key.startsWith(`${field}.`))
    .flatMap(([, messages]) => messages);
}
