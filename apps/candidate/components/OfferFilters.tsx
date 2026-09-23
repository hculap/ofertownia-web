import type { OfferFilters as Filters } from "@ofertownia/api-client";
import { buttonClassName, categoryLabels, CITIES, Field, OFFER_CATEGORIES } from "@ofertownia/ui";
import Link from "next/link";

export function OfferFilters({ filters }: { filters: Filters }) {
  return (
    <form className="filters" role="search" aria-label="Filtry ofert" action="/" method="get">
      <Field label="Słowo kluczowe" name="q">
        {(control) => <input {...control} type="search" defaultValue={filters.q ?? ""} />}
      </Field>
      <Field label="Miasto" name="city">
        {(control) => (
          <select {...control} defaultValue={filters.city ?? ""}>
            <option value="">Wszystkie miasta</option>
            {CITIES.map((city) => (
              <option key={city} value={city}>
                {city}
              </option>
            ))}
          </select>
        )}
      </Field>
      <Field label="Kategoria" name="category">
        {(control) => (
          <select {...control} defaultValue={filters.category ?? ""}>
            <option value="">Wszystkie kategorie</option>
            {OFFER_CATEGORIES.map((category) => (
              <option key={category} value={category}>
                {categoryLabels[category]}
              </option>
            ))}
          </select>
        )}
      </Field>
      <div className="filters__actions">
        <button type="submit" className={buttonClassName({ variant: "primary" })}>
          Szukaj
        </button>
        <Link href="/" className={buttonClassName({ variant: "ghost" })}>
          Wyczyść filtry
        </Link>
      </div>
    </form>
  );
}
