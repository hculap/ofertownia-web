"use client";

import { Button, Field } from "@ofertownia/ui";
import { useActionState } from "react";
import { errorsFor, type ProfileFormState, type ProfileFormValues } from "./state";

interface ProfileFormProps {
  initialValues: ProfileFormValues;
  action: (state: ProfileFormState, formData: FormData) => Promise<ProfileFormState>;
}

export function ProfileForm({ initialValues, action }: ProfileFormProps) {
  const [state, formAction, pending] = useActionState(action, { status: "idle" });
  const values = state.values ?? initialValues;
  const errors = (field: string) => errorsFor(state.fieldErrors, field);

  return (
    <form action={formAction} className="form" aria-label="Dane profilu">
      {state.status === "saved" && (
        <p className="notice notice--success" role="status">
          Zapisano zmiany.
        </p>
      )}
      {state.status === "error" && state.message && (
        <p className="notice notice--error" role="alert">
          {state.message}
        </p>
      )}

      <fieldset className="form__group">
        <legend>Dane osobowe</legend>
        <div className="form__row">
          <Field label="Imię" name="firstName" required error={errors("firstName")}>
            {(control) => <input {...control} autoComplete="given-name" maxLength={60} defaultValue={values.firstName} />}
          </Field>
          <Field label="Nazwisko" name="lastName" required error={errors("lastName")}>
            {(control) => <input {...control} autoComplete="family-name" maxLength={60} defaultValue={values.lastName} />}
          </Field>
        </div>
        <div className="form__row">
          <Field label="E-mail" name="email" required error={errors("email")}>
            {(control) => <input {...control} type="email" autoComplete="email" maxLength={120} defaultValue={values.email} />}
          </Field>
          <Field label="Telefon" name="phone" hint="Na przykład +48600100200." error={errors("phone")}>
            {(control) => <input {...control} type="tel" autoComplete="tel" defaultValue={values.phone} />}
          </Field>
        </div>
        <Field label="Miasto" name="city" required error={errors("city")}>
          {(control) => <input {...control} autoComplete="address-level2" maxLength={60} defaultValue={values.city} />}
        </Field>
      </fieldset>

      <fieldset className="form__group">
        <legend>Doświadczenie</legend>
        <Field label="Stanowisko" name="headline" hint="Krótko, np. Księgowa z uprawnieniami." error={errors("headline")}>
          {(control) => <input {...control} maxLength={120} defaultValue={values.headline} />}
        </Field>
        <Field label="Doświadczenie zawodowe" name="experience" error={errors("experience")}>
          {(control) => <textarea {...control} rows={6} maxLength={4000} defaultValue={values.experience} />}
        </Field>
        <Field label="Umiejętności" name="skills" hint="Oddziel przecinkami, najwyżej 20." error={errors("skills")}>
          {(control) => <input {...control} defaultValue={values.skills} />}
        </Field>
      </fieldset>

      <fieldset className="form__group">
        <legend>Zgody</legend>
        <Field
          variant="checkbox"
          name="consentCurrentRecruitment"
          label="Zgoda na przetwarzanie danych w rekrutacjach, w których biorę udział."
          error={errors("consents")}
        >
          {(control) => <input type="checkbox" {...control} defaultChecked={values.consentCurrentRecruitment} />}
        </Field>
        <Field variant="checkbox" name="consentFutureRecruitment" label="Zgoda na kontakt w sprawie przyszłych rekrutacji.">
          {(control) => <input type="checkbox" {...control} defaultChecked={values.consentFutureRecruitment} />}
        </Field>
      </fieldset>

      <div className="form__actions">
        <Button type="submit" variant="primary" pending={pending}>
          Zapisz zmiany
        </Button>
      </div>
    </form>
  );
}
