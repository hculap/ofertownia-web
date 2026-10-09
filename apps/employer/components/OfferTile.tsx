import type { EmployerOffer } from "@ofertownia/api-client";
import { FormattedDate, StatusBadge, Tile } from "@ofertownia/ui";
import Link from "next/link";
import type { ReactNode } from "react";

export function OfferTile({ offer, actions }: { offer: EmployerOffer; actions?: ReactNode }) {
  return (
    <Tile
      title={<Link href={`/offers/${offer.id}`}>{offer.title}</Link>}
      badge={<StatusBadge status={offer.status} />}
      actions={actions}
    >
      <dl className="meta">
        <div>
          <dt>Miasto</dt>
          <dd>{offer.city}</dd>
        </div>
        <div>
          <dt>Publikacja</dt>
          <dd>
            <FormattedDate value={offer.publishedAt} fallback="Nieopublikowane" />
          </dd>
        </div>
        <div>
          <dt>Koniec publikacji</dt>
          <dd>
            <FormattedDate value={offer.expiresAt} />
          </dd>
        </div>
      </dl>
    </Tile>
  );
}
