import { OfferActions } from "@/components/OfferActions";
import { OfferTile } from "@/components/OfferTile";
import { StatusFilter } from "@/components/StatusFilter";
import { currentEmployer } from "@/lib/demo-user";
import { firstValue, parseOfferStatus, type SearchParams } from "@/lib/params";
import { employerApis } from "@/lib/services";

export default async function OffersPage({ searchParams }: { searchParams: Promise<SearchParams> }) {
  const status = parseOfferStatus(firstValue((await searchParams).status));
  const { offers } = employerApis(await currentEmployer());
  const { items } = await offers.listEmployerOffers(status);

  return (
    <>
      <h1>Ogłoszenia</h1>
      <StatusFilter current={status} />
      {items.length === 0 ? (
        <p className="empty-state">{status ? "Brak ogłoszeń w tym statusie." : "Nie masz jeszcze ogłoszeń."}</p>
      ) : (
        <ul className="card-grid" aria-label="Lista ogłoszeń">
          {items.map((offer) => (
            <li key={offer.id}>
              <OfferTile
                offer={offer}
                actions={<OfferActions offer={{ id: offer.id, title: offer.title, status: offer.status }} />}
              />
            </li>
          ))}
        </ul>
      )}
    </>
  );
}
