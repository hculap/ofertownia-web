import { ApplicationsTable } from "@/components/ApplicationsTable";
import { OfferActions } from "@/components/OfferActions";
import { OfferDescription } from "@/components/OfferDescription";
import { OfferTabs, parseOfferTab } from "@/components/OfferTabs";
import { StageFilter } from "@/components/StageFilter";
import { getEmployerOfferOrNotFound, listApplicationsOrNotFound } from "@/lib/offers";
import { firstValue, parseId, parseStage, type SearchParams } from "@/lib/params";
import { FormattedDate, StatusBadge } from "@ofertownia/ui";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

interface OfferPageProps {
  params: Promise<{ id: string }>;
  searchParams: Promise<SearchParams>;
}

export async function generateMetadata({ params }: OfferPageProps): Promise<Metadata> {
  const offerId = parseId((await params).id);
  if (offerId === null) return {};
  const offer = await getEmployerOfferOrNotFound(offerId);
  return { title: offer.title };
}

export default async function OfferPage({ params, searchParams }: OfferPageProps) {
  const offerId = parseId((await params).id);
  if (offerId === null) notFound();
  const query = await searchParams;
  const tab = parseOfferTab(firstValue(query.tab));
  const stage = parseStage(firstValue(query.stage));
  const [offer, applications] = await Promise.all([
    getEmployerOfferOrNotFound(offerId),
    tab === "candidates" ? listApplicationsOrNotFound(offerId, stage) : null,
  ]);

  return (
    <>
      <p className="breadcrumbs">
        <Link href="/">Ogłoszenia</Link>
      </p>
      <header className="offer-header">
        <div>
          <h1>{offer.title}</h1>
          <dl className="meta">
            <div>
              <dt>Status</dt>
              <dd>
                <StatusBadge status={offer.status} />
              </dd>
            </div>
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
        </div>
        <div className="offer-header__actions">
          <OfferActions offer={{ id: offer.id, title: offer.title, status: offer.status }} />
        </div>
      </header>
      <OfferTabs offerId={offer.id} current={tab} />
      <section aria-label={tab === "candidates" ? "Kandydaci" : "Opis"} className="tab-panel">
        {applications ? (
          <>
            <StageFilter current={stage} />
            <ApplicationsTable applications={applications.items} filtered={stage !== undefined} />
          </>
        ) : (
          <OfferDescription offer={offer} />
        )}
      </section>
    </>
  );
}
