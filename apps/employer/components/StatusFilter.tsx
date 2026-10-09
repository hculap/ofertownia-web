import type { OfferStatus } from "@ofertownia/api-client";
import Link from "next/link";

const FILTERS: Array<{ status: OfferStatus | undefined; label: string }> = [
  { status: undefined, label: "Wszystkie" },
  { status: "draft", label: "Szkice" },
  { status: "published", label: "Opublikowane" },
  { status: "expired", label: "Wygasłe" },
  { status: "archived", label: "Archiwalne" },
];

export function StatusFilter({ current }: { current: OfferStatus | undefined }) {
  return (
    <nav className="segmented" aria-label="Status ogłoszeń">
      <ul>
        {FILTERS.map(({ status, label }) => (
          <li key={label}>
            <Link href={status ? `/?status=${status}` : "/"} aria-current={status === current ? "page" : undefined}>
              {label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
