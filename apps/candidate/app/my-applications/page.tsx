import { candidateStatusLabel } from "@/lib/application-status";
import { currentCandidateId } from "@/lib/demo-user";
import { offersById } from "@/lib/offers";
import { applicationsApi } from "@/lib/services";
import type { CandidateApplication, InternalOffer } from "@ofertownia/api-client";
import { FormattedDate, Table, type TableColumn } from "@ofertownia/ui";
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "Moje aplikacje" };

function offerCell(offer: InternalOffer | undefined) {
  if (!offer) return "Ogłoszenie niedostępne";
  return offer.status === "published" || offer.status === "expired" ? (
    <Link href={`/offers/${offer.id}`}>{offer.title}</Link>
  ) : (
    offer.title
  );
}

export default async function MyApplicationsPage() {
  const candidateId = await currentCandidateId();
  const { items } = await applicationsApi(candidateId).listCandidateApplications();
  const offers = await offersById(items.map((application) => application.offerId));

  const columns: TableColumn<CandidateApplication>[] = [
    { id: "offer", header: "Ogłoszenie", isRowHeader: true, cell: (row) => offerCell(offers.get(row.offerId)) },
    { id: "employer", header: "Pracodawca", cell: (row) => offers.get(row.offerId)?.employerName ?? "—" },
    { id: "submittedAt", header: "Wysłana", cell: (row) => <FormattedDate value={row.submittedAt} /> },
    { id: "status", header: "Status", cell: (row) => candidateStatusLabel(row.stage) },
  ];

  return (
    <>
      <h1>Moje aplikacje</h1>
      <Table
        caption="Wysłane aplikacje"
        hideCaption
        columns={columns}
        rows={items}
        rowKey={(row) => row.id}
        emptyMessage={
          <>
            Nie masz jeszcze żadnych aplikacji. <Link href="/">Przeglądaj oferty</Link>
          </>
        }
      />
    </>
  );
}
