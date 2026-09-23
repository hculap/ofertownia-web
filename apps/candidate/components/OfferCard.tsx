import type { OfferListItem, ViewSource } from "@ofertownia/api-client";
import { FormattedDate, formatSalary, Tile } from "@ofertownia/ui";
import Link from "next/link";

export function OfferCard({ offer, source }: { offer: OfferListItem; source: ViewSource }) {
  return (
    <Tile title={<Link href={`/offers/${offer.id}?src=${source}`}>{offer.title}</Link>}>
      <p className="offer-card__company">{offer.employerName}</p>
      <dl className="meta">
        <div>
          <dt>Miasto</dt>
          <dd>{offer.city}</dd>
        </div>
        <div>
          <dt>Wynagrodzenie</dt>
          <dd>{formatSalary(offer.salaryMin, offer.salaryMax)}</dd>
        </div>
        <div>
          <dt>Dodano</dt>
          <dd>
            <FormattedDate value={offer.publishedAt} />
          </dd>
        </div>
      </dl>
    </Tile>
  );
}
