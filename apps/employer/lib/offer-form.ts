import type { OfferCategory, OfferInput } from "@ofertownia/api-client";
import { OFFER_CATEGORIES } from "@ofertownia/ui";

export interface OfferFormValues {
  title: string;
  description: string;
  city: string;
  category: string;
  salaryMin: string;
  salaryMax: string;
}

export interface OfferFormState {
  status: "idle" | "error";
  message?: string;
  fieldErrors?: Record<string, string[]>;
  values?: OfferFormValues;
}

export const EMPTY_OFFER_FORM: OfferFormValues = {
  title: "",
  description: "",
  city: "",
  category: "",
  salaryMin: "",
  salaryMax: "",
};

type ParsedOfferForm =
  | { ok: true; input: OfferInput; values: OfferFormValues }
  | { ok: false; fieldErrors: Record<string, string[]>; values: OfferFormValues };

function isCategory(value: string): value is OfferCategory {
  return (OFFER_CATEGORIES as readonly string[]).includes(value);
}

function parseAmount(value: string): number | null | undefined {
  if (value === "") return null;
  return /^\d{1,9}$/.test(value) ? Number(value) : undefined;
}

/**
 * Dane formularza ogłoszenia. Sprawdzamy tu tylko to, czego bez tego nie da się wysłać
 * (kategoria, kwoty jako liczby). Pozostałe reguły sprawdza usługa ogłoszeń.
 */
export function readOfferForm(formData: FormData): ParsedOfferForm {
  const text = (name: keyof OfferFormValues) => String(formData.get(name) ?? "").trim();
  const values: OfferFormValues = {
    title: text("title"),
    description: text("description"),
    city: text("city"),
    category: text("category"),
    salaryMin: text("salaryMin").replace(/\s/g, ""),
    salaryMax: text("salaryMax").replace(/\s/g, ""),
  };

  const fieldErrors: Record<string, string[]> = {};
  const salaryMin = parseAmount(values.salaryMin);
  const salaryMax = parseAmount(values.salaryMax);
  if (!isCategory(values.category)) fieldErrors.category = ["Wybierz kategorię."];
  if (salaryMin === undefined) fieldErrors.salaryMin = ["Podaj kwotę w pełnych złotych."];
  if (salaryMax === undefined) fieldErrors.salaryMax = ["Podaj kwotę w pełnych złotych."];

  if (Object.keys(fieldErrors).length > 0 || !isCategory(values.category) || salaryMin === undefined || salaryMax === undefined) {
    return { ok: false, fieldErrors, values };
  }

  return {
    ok: true,
    values,
    input: {
      title: values.title,
      description: values.description,
      city: values.city,
      category: values.category,
      salaryMin,
      salaryMax,
    },
  };
}
