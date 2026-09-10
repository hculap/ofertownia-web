import type { ReactNode } from "react";
import { cx } from "./cx";

export interface TableColumn<Row> {
  id: string;
  header: ReactNode;
  cell: (row: Row) => ReactNode;
  /** Komórka opisuje wiersz (np. nazwa kandydata) i jest renderowana jako `<th scope="row">`. */
  isRowHeader?: boolean;
  align?: "start" | "end";
}

export interface TableProps<Row> {
  caption: ReactNode;
  hideCaption?: boolean;
  columns: readonly TableColumn<Row>[];
  rows: readonly Row[];
  rowKey: (row: Row) => string | number;
  /** Wiersze wyróżnione pogrubieniem, np. jeszcze nieotwarte. */
  isRowEmphasized?: (row: Row) => boolean;
  emptyMessage?: ReactNode;
  className?: string;
}

export function Table<Row>({
  caption,
  hideCaption = false,
  columns,
  rows,
  rowKey,
  isRowEmphasized,
  emptyMessage = "Brak danych.",
  className,
}: TableProps<Row>) {
  if (rows.length === 0) {
    return <p className="ui-table-empty">{emptyMessage}</p>;
  }

  return (
    <div className={cx("ui-table-wrapper", className)}>
      <table className="ui-table">
        <caption className={hideCaption ? "ui-visually-hidden" : "ui-table__caption"}>{caption}</caption>
        <thead>
          <tr>
            {columns.map((column) => (
              <th key={column.id} scope="col" className={cx(column.align === "end" && "ui-table__cell--end")}>
                {column.header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={rowKey(row)} className={cx(isRowEmphasized?.(row) && "ui-table__row--emphasized")}>
              {columns.map((column) => {
                const cellClassName = cx(column.align === "end" && "ui-table__cell--end") || undefined;
                return column.isRowHeader ? (
                  <th key={column.id} scope="row" className={cellClassName}>
                    {column.cell(row)}
                  </th>
                ) : (
                  <td key={column.id} className={cellClassName}>
                    {column.cell(row)}
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
