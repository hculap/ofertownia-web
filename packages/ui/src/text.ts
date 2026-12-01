/**
 * Akapity tekstu rozdzielone pustą linią (także linią z samymi spacjami). Działa dla końców linii
 * `\n` i `\r\n`, bo tekst z formularza przychodzi z CRLF. Akapity są przycięte, puste pomijamy.
 */
export function splitParagraphs(text: string): string[] {
  return text
    .split(/\r?\n\s*\r?\n/)
    .map((paragraph) => paragraph.trim())
    .filter(Boolean);
}
