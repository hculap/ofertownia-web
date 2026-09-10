const TIME_ZONE = "Europe/Warsaw";

const dateFormat = new Intl.DateTimeFormat("pl-PL", {
  day: "numeric",
  month: "short",
  year: "numeric",
  timeZone: TIME_ZONE,
});

const dateTimeFormat = new Intl.DateTimeFormat("pl-PL", {
  day: "numeric",
  month: "short",
  year: "numeric",
  hour: "2-digit",
  minute: "2-digit",
  timeZone: TIME_ZONE,
});

const amountFormat = new Intl.NumberFormat("pl-PL", { maximumFractionDigits: 0, useGrouping: "always" });

type DateInput = string | Date | null | undefined;

function toDate(value: DateInput): Date | null {
  if (value == null || value === "") return null;
  const date = value instanceof Date ? value : new Date(value);
  return Number.isNaN(date.getTime()) ? null : date;
}

/** Data w polskim formacie, np. „15 lis 2026”. Czas polski niezależnie od strefy serwera. */
export function formatDate(value: DateInput, fallback = "—"): string {
  const date = toDate(value);
  return date ? dateFormat.format(date) : fallback;
}

/** Data z godziną, np. „15 lis 2026, 10:15”. */
export function formatDateTime(value: DateInput, fallback = "—"): string {
  const date = toDate(value);
  return date ? dateTimeFormat.format(date) : fallback;
}

export function formatAmount(value: number): string {
  return amountFormat.format(value);
}

/** Widełki wynagrodzenia w złotych. */
export function formatSalary(min: number | null | undefined, max: number | null | undefined): string {
  if (min != null && max != null) {
    return min === max ? `${formatAmount(min)} zł` : `${formatAmount(min)}–${formatAmount(max)} zł`;
  }
  if (min != null) return `od ${formatAmount(min)} zł`;
  if (max != null) return `do ${formatAmount(max)} zł`;
  return "Wynagrodzenie do uzgodnienia";
}
