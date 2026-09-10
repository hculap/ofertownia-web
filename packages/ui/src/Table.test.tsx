import { render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Table, type TableColumn } from "./Table";

interface Row {
  id: number;
  name: string;
  city: string;
  viewed: boolean;
}

const columns: TableColumn<Row>[] = [
  { id: "name", header: "Kandydat", cell: (row) => row.name, isRowHeader: true },
  { id: "city", header: "Miasto", cell: (row) => row.city },
];

const rows: Row[] = [
  { id: 1, name: "Kandydat 2001", city: "Warszawa", viewed: true },
  { id: 2, name: "Kandydat 2002", city: "Kraków", viewed: false },
];

describe("Table", () => {
  it("renders a captioned table with column and row headers", () => {
    render(<Table caption="Kandydaci" columns={columns} rows={rows} rowKey={(row) => row.id} />);

    const table = screen.getByRole("table", { name: "Kandydaci" });
    expect(within(table).getAllByRole("columnheader").map((cell) => cell.textContent)).toEqual(["Kandydat", "Miasto"]);
    expect(within(table).getByRole("rowheader", { name: "Kandydat 2002" })).toBeInTheDocument();
  });

  it("emphasizes selected rows", () => {
    render(
      <Table caption="Kandydaci" columns={columns} rows={rows} rowKey={(row) => row.id} isRowEmphasized={(row) => !row.viewed} />,
    );

    expect(screen.getByRole("row", { name: /Kandydat 2002/ })).toHaveClass("ui-table__row--emphasized");
    expect(screen.getByRole("row", { name: /Kandydat 2001/ })).not.toHaveClass("ui-table__row--emphasized");
  });

  it("shows a message instead of an empty table", () => {
    render(<Table caption="Kandydaci" columns={columns} rows={[]} rowKey={(row) => row.id} emptyMessage="Brak aplikacji." />);

    expect(screen.queryByRole("table")).not.toBeInTheDocument();
    expect(screen.getByText("Brak aplikacji.")).toBeInTheDocument();
  });
});
