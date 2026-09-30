"use client";

import { Button, Field } from "@ofertownia/ui";
import { useActionState } from "react";
import { type ApplicationFormState, COVER_LETTER_MAX_LENGTH, initialApplicationFormState } from "./state";

interface ApplicationFormProps {
  offerId: number;
  source: string;
  futureConsentGranted: boolean;
  action: (state: ApplicationFormState, formData: FormData) => Promise<ApplicationFormState>;
}

export function ApplicationForm({ offerId, source, futureConsentGranted, action }: ApplicationFormProps) {
  const [state, formAction, pending] = useActionState(action, initialApplicationFormState);

  return (
    <form action={formAction} className="form" aria-labelledby="application-form-title">
      <h2 id="application-form-title">Twoja aplikacja</h2>
      <input type="hidden" name="offerId" value={offerId} />
      <input type="hidden" name="source" value={source} />
      {state.message && (
        <p className="notice notice--error" role="alert">
          {state.message}
        </p>
      )}
      <Field
        label="List motywacyjny"
        name="coverLetter"
        hint={`Opcjonalnie, najwyżej ${COVER_LETTER_MAX_LENGTH} znaków.`}
        error={state.fieldErrors?.coverLetter}
      >
        {(control) => (
          <textarea {...control} rows={8} maxLength={COVER_LETTER_MAX_LENGTH} defaultValue={state.values?.coverLetter ?? ""} />
        )}
      </Field>
      <fieldset className="form__group">
        <legend>Zgody</legend>
        <Field
          variant="checkbox"
          required
          name="consentCurrentRecruitment"
          label="Zgadzam się na przetwarzanie moich danych w tej rekrutacji."
          error={state.fieldErrors?.consentCurrentRecruitment}
        >
          {(control) => <input type="checkbox" {...control} />}
        </Field>
        <Field
          variant="checkbox"
          name="consentFutureRecruitment"
          label="Zgadzam się na kontakt w sprawie przyszłych rekrutacji."
          hint="Możesz ją wycofać w każdej chwili w profilu."
        >
          {(control) => (
            <input
              type="checkbox"
              {...control}
              defaultChecked={state.values?.consentFutureRecruitment ?? futureConsentGranted}
            />
          )}
        </Field>
      </fieldset>
      <div className="form__actions">
        <Button type="submit" variant="primary" pending={pending}>
          Wyślij aplikację
        </Button>
      </div>
    </form>
  );
}
