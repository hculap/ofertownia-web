import Link from "next/link";

export type OfferTab = "candidates" | "description";

const TABS: Array<{ id: OfferTab; label: string; query: string }> = [
  { id: "candidates", label: "Kandydaci", query: "" },
  { id: "description", label: "Opis", query: "?tab=opis" },
];

export function parseOfferTab(value: string | undefined): OfferTab {
  return value === "opis" ? "description" : "candidates";
}

/** Zakładki strony ogłoszenia jako zwykłe linki: każda ma własny adres i działa bez JavaScriptu. */
export function OfferTabs({ offerId, current }: { offerId: number; current: OfferTab }) {
  return (
    <nav className="tabs" aria-label="Widok ogłoszenia">
      <ul>
        {TABS.map((tab) => (
          <li key={tab.id}>
            <Link href={`/offers/${offerId}${tab.query}`} aria-current={tab.id === current ? "page" : undefined}>
              {tab.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
