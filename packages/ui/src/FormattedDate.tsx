import { formatDate, formatDateTime } from "./format";

export interface FormattedDateProps {
  value: string | null | undefined;
  withTime?: boolean;
  fallback?: string;
}

/** Data w elemencie `<time>` z wartością maszynową w `dateTime`. */
export function FormattedDate({ value, withTime = false, fallback = "—" }: FormattedDateProps) {
  if (!value) return <>{fallback}</>;
  return <time dateTime={value}>{withTime ? formatDateTime(value, fallback) : formatDate(value, fallback)}</time>;
}
