"use client";

import type { OfferFormState, OfferFormValues } from "@/lib/offer-form";
import { Button, buttonClassName, categoryLabels, CITIES, Field, OFFER_CATEGORIES } from "@ofertownia/ui";
import Link from "next/link";
import { useActionState } from "react";

interface OfferFormProps {
  initialValues: OfferFormValues;
  action: (state: OfferFormState, formData: FormData) => Promise<OfferFormState>;
  submitLabel: string;
  cancelHref: string;
}

export function OfferForm({ initialValues, action, submitLabel, cancelHref }: OfferFormProps) {
  const [state, formAction, pending] = useActionState(action, { status: "idle" });
  const values = state.values ?? initialValues;
  const errors = state.fieldErrors ?? {};

  return (
    <form action={formAction} className="form" aria-label="Treść ogłoszenia">
      {state.message && (
        <p className="notice notice--error" role="alert">
          {state.message}
        </p>
      )}
      <Field label="Tytuł" name="title" required hint="Od 5 do 120 znaków." error={errors.title}>
        {(control) => <input {...control} minLength={5} maxLength={120} defaultValue={values.title} />}
      </Field>
      <Field label="Opis" name="description" required hint="Najwyżej 5000 znaków." error={errors.description}>
        {(control) => <textarea {...control} rows={10} maxLength={5000} defaultValue={values.description} />}
      </Field>
      <div className="form__row">
        <Field label="Miasto" name="city" required error={errors.city}>
          {(control) => (
            <>
              <input {...control} list="city-options" maxLength={60} defaultValue={values.city} />
              <datalist id="city-options">
                {CITIES.map((city) => (
                  <option key={city} value={city} />
                ))}
              </datalist>
            </>
          )}
        </Field>
        <Field label="Kategoria" name="category" required error={errors.category}>
          {(control) => (
            <select {...control} defaultValue={values.category}>
              <option value="">Wybierz kategorię</option>
              {OFFER_CATEGORIES.map((category) => (
                <option key={category} value={category}>
                  {categoryLabels[category]}
                </option>
              ))}
            </select>
          )}
        </Field>
      </div>
      <fieldset className="form__group">
        <legend>Wynagrodzenie w złotych miesięcznie (opcjonalnie)</legend>
        <div className="form__row">
          <Field label="Od" name="salaryMin" error={errors.salaryMin}>
            {(control) => <input {...control} inputMode="numeric" defaultValue={values.salaryMin} />}
          </Field>
          <Field label="Do" name="salaryMax" error={errors.salaryMax}>
            {(control) => <input {...control} inputMode="numeric" defaultValue={values.salaryMax} />}
          </Field>
        </div>
      </fieldset>
      <div className="form__actions">
        <Button type="submit" variant="primary" pending={pending}>
          {submitLabel}
        </Button>
        <Link href={cancelHref} className={buttonClassName({ variant: "ghost" })}>
          Anuluj
        </Link>
      </div>
    </form>
  );
}
