import type { EmployerOfferDetails } from "@ofertownia/api-client";
import { categoryLabels, formatSalary, labelFor, splitParagraphs } from "@ofertownia/ui";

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
      {splitParagraphs(offer.description).map((paragraph, index) => (
        <p key={index}>{paragraph}</p>
      ))}
    </div>
  );
}
