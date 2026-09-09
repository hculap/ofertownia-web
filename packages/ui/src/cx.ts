/** Skleja nazwy klas CSS, pomijając puste wartości. */
export function cx(...values: Array<string | false | null | undefined>): string {
  return values.filter(Boolean).join(" ");
}
