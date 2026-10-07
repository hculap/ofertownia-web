"use server";

import { currentCandidateId } from "@/lib/demo-user";
import { candidatesApi } from "@/lib/services";
import { isApiError, type ProfileInput } from "@ofertownia/api-client";
import type { ProfileFormState, ProfileFormValues } from "./state";

function text(formData: FormData, name: string): string {
  return String(formData.get(name) ?? "");
}

function readValues(formData: FormData): ProfileFormValues {
  return {
    firstName: text(formData, "firstName").trim(),
    lastName: text(formData, "lastName").trim(),
    email: text(formData, "email").trim(),
    phone: text(formData, "phone"),
    city: text(formData, "city").trim(),
    headline: text(formData, "headline").trim(),
    experience: text(formData, "experience").trim(),
    skills: text(formData, "skills"),
    consentCurrentRecruitment: formData.get("consentCurrentRecruitment") === "on",
    consentFutureRecruitment: formData.get("consentFutureRecruitment") === "on",
  };
}

function toInput(values: ProfileFormValues): ProfileInput {
  return {
    firstName: values.firstName,
    lastName: values.lastName,
    email: values.email,
    phone: values.phone === "" ? null : values.phone,
    city: values.city,
    headline: values.headline || null,
    experience: values.experience || null,
    skills: values.skills
      .split(",")
      .map((skill) => skill.trim())
      .filter(Boolean),
    consents: [
      { type: "current_recruitment", granted: values.consentCurrentRecruitment },
      { type: "future_recruitment", granted: values.consentFutureRecruitment },
    ],
  };
}

export async function saveProfile(_previous: ProfileFormState, formData: FormData): Promise<ProfileFormState> {
  const values = readValues(formData);
  const candidateId = await currentCandidateId();

  try {
    await candidatesApi(candidateId).updateProfile(toInput(values));
  } catch (error) {
    if (isApiError(error, 400)) {
      return { status: "error", message: "Popraw zaznaczone pola.", fieldErrors: error.fieldErrors, values };
    }
    if (isApiError(error, 404)) {
      return { status: "error", message: "Ten profil nie jest już dostępny.", values };
    }
    throw error;
  }

  return { status: "saved", values };
}
