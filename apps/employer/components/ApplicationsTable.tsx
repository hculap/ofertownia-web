import type { OfferApplication } from "@ofertownia/api-client";
import { FormattedDate, labelFor, sourceLabels, stageLabels, Table, type TableColumn } from "@ofertownia/ui";
import Link from "next/link";

function rating(value: number | null) {
  return value === null ? <span aria-label="Bez oceny">—</span> : `${value} z 5`;
}

const columns: TableColumn<OfferApplication>[] = [
  {
    id: "candidate",
    header: "Kandydat",
    isRowHeader: true,
    cell: (row) => (
      <>
        <Link href={`/applications/${row.id}`}>{row.candidate.displayName}</Link>
        {!row.viewed && <span className="ui-visually-hidden"> (jeszcze nieotwarta)</span>}
      </>
    ),
  },
  { id: "city", header: "Miasto", cell: (row) => row.candidate.city ?? "—" },
  { id: "submittedAt", header: "Data aplikacji", cell: (row) => <FormattedDate value={row.submittedAt} /> },
  { id: "source", header: "Źródło", cell: (row) => labelFor(sourceLabels, row.source) },
  { id: "stage", header: "Etap", cell: (row) => labelFor(stageLabels, row.stage) },
  { id: "rating", header: "Ocena", cell: (row) => rating(row.rating) },
];

export function ApplicationsTable({ applications, filtered }: { applications: OfferApplication[]; filtered: boolean }) {
  return (
    <Table
      caption="Kandydaci"
      hideCaption
      columns={columns}
      rows={applications}
      rowKey={(row) => row.id}
      isRowEmphasized={(row) => !row.viewed}
      emptyMessage={filtered ? "Nikt nie jest na tym etapie." : "Nikt jeszcze nie aplikował na to ogłoszenie."}
    />
  );
}
