"use server";

import { currentEmployer } from "@/lib/demo-user";
import { type OfferFormState, type OfferFormValues, readOfferForm } from "@/lib/offer-form";
import { employerApis } from "@/lib/services";
import { isApiError } from "@ofertownia/api-client";
import { redirect } from "next/navigation";

function failure(error: unknown, values: OfferFormValues): OfferFormState {
  if (isApiError(error, 400)) {
    return { status: "error", message: "Popraw zaznaczone pola.", fieldErrors: error.fieldErrors, values };
  }
  if (isApiError(error, 404) || isApiError(error, 409)) {
    return { status: "error", message: error.problem?.detail ?? "Nie można zapisać tego ogłoszenia.", values };
  }
  throw error;
}

/** Nowe ogłoszenie zapisuje się jako szkic. */
export async function createOffer(_previous: OfferFormState, formData: FormData): Promise<OfferFormState> {
  const form = readOfferForm(formData);
  if (!form.ok) return { status: "error", fieldErrors: form.fieldErrors, values: form.values };

  const { offers } = employerApis(await currentEmployer());
  try {
    await offers.createOffer(form.input);
  } catch (error) {
    return failure(error, form.values);
  }
  redirect("/");
}

export async function updateOffer(offerId: number, _previous: OfferFormState, formData: FormData): Promise<OfferFormState> {
  const form = readOfferForm(formData);
  if (!form.ok) return { status: "error", fieldErrors: form.fieldErrors, values: form.values };

  const { offers } = employerApis(await currentEmployer());
  try {
    await offers.updateOffer(offerId, form.input);
  } catch (error) {
    return failure(error, form.values);
  }
  redirect(`/offers/${offerId}`);
}
