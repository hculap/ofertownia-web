import { OfferCard } from "@/components/OfferCard";
import { OfferFilters } from "@/components/OfferFilters";
import { readOfferFilters, type SearchParams } from "@/lib/search-params";
import { offersApi } from "@/lib/services";
import Link from "next/link";

export default async function OffersPage({ searchParams }: { searchParams: Promise<SearchParams> }) {
  const filters = readOfferFilters(await searchParams);
  const { items } = await offersApi().listOffers(filters);
  const source = filters.q ? "search" : "list";

  return (
    <>
      <h1>Oferty pracy</h1>
      <OfferFilters filters={filters} />
      {items.length === 0 ? (
        <p className="empty-state">
          Brak ofert spełniających kryteria. <Link href="/">Pokaż wszystkie oferty</Link>
        </p>
      ) : (
        <ul className="card-grid" aria-label="Oferty">
          {items.map((offer) => (
            <li key={offer.id}>
              <OfferCard offer={offer} source={source} />
            </li>
          ))}
        </ul>
      )}
    </>
  );
}
