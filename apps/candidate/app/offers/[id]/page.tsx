import { OfferDescription } from "@/components/OfferDescription";
import { RecordView } from "@/components/RecordView";
import { acceptsApplications, getOffer } from "@/lib/offers";
import { firstValue, parseId, parseSource, type SearchParams } from "@/lib/search-params";
import { buttonClassName, categoryLabels, FormattedDate, formatSalary, labelFor } from "@ofertownia/ui";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

interface OfferPageProps {
  params: Promise<{ id: string }>;
  searchParams: Promise<SearchParams>;
}

export async function generateMetadata({ params }: OfferPageProps): Promise<Metadata> {
  const offerId = parseId((await params).id);
  const offer = offerId === null ? null : await getOffer(offerId);
  return { title: offer?.title ?? "Oferta pracy" };
}

export default async function OfferPage({ params, searchParams }: OfferPageProps) {
  const offerId = parseId((await params).id);
  if (offerId === null) notFound();
  const source = parseSource(firstValue((await searchParams).src));
  const offer = (await getOffer(offerId)) ?? notFound();
  const open = acceptsApplications(offer);

  return (
    <article className="offer" aria-labelledby="offer-title">
      <RecordView endpoint={`/api/offers/${offer.id}/views`} source={source} />
      <p className="breadcrumbs">
        <Link href="/">Oferty pracy</Link>
      </p>
      <h1 id="offer-title">{offer.title}</h1>
      <p className="offer__company">{offer.employerName}</p>
      <dl className="meta meta--offer">
        <div>
          <dt>Miasto</dt>
          <dd>{offer.city}</dd>
        </div>
        <div>
          <dt>Kategoria</dt>
          <dd>{labelFor(categoryLabels, offer.category)}</dd>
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
        <div>
          <dt>{open ? "Ważne do" : "Wygasło"}</dt>
          <dd>
            <FormattedDate value={offer.expiresAt} />
          </dd>
        </div>
      </dl>
      {open ? (
        <p>
          <Link href={`/offers/${offer.id}/apply?src=${source}`} className={buttonClassName({ variant: "primary" })}>
            Aplikuj
          </Link>
        </p>
      ) : (
        <p className="notice notice--warning" role="status">
          To ogłoszenie nie przyjmuje już aplikacji
        </p>
      )}
      <section className="offer__section" aria-labelledby="offer-description">
        <h2 id="offer-description">Opis stanowiska</h2>
        <OfferDescription text={offer.description} />
      </section>
    </article>
  );
}
