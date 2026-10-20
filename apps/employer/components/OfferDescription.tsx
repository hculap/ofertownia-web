import type { EmployerOfferDetails } from "@ofertownia/api-client";
import { categoryLabels, formatSalary, labelFor } from "@ofertownia/ui";

export function OfferDescription({ offer }: { offer: EmployerOfferDetails }) {
  return (
    <div className="offer-description">
      <dl className="details">
        <div>
          <dt>Kategoria</dt>
          <dd>{labelFor(categoryLabels, offer.category)}</dd>
        </div>
        <div>
          <dt>Wynagrodzenie</dt>
          <dd>{formatSalary(offer.salaryMin, offer.salaryMax)}</dd>
        </div>
      </dl>
      {offer.description
        .split(/\n{2,}/)
        .filter((paragraph) => paragraph.trim() !== "")
        .map((paragraph, index) => (
          <p key={index}>{paragraph}</p>
        ))}
    </div>
  );
}
