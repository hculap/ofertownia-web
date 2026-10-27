/**
 * Czas w danych przykładowych zapisany względem dnia D, np. `D-18T10:15` to dzień D minus 18 dni, 10:15 UTC.
 * W trybie mocków dniem D jest dzisiejsza data (UTC), więc ogłoszenia mają zawsze aktualne statusy.
 */
const SEED_TIME = /^D([+-]\d+)T(\d{2}):(\d{2})$/;
const DAY_OFFSET = /^D([+-]\d+)$/;
const DAY_MS = 24 * 60 * 60 * 1000;

/** Początek dnia D (północ UTC) dla podanej chwili. */
export function dataDay(now: Date = new Date()): Date {
  return new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate()));
}

export function seedTime(value: string, day: Date): string {
  const match = SEED_TIME.exec(value);
  if (!match) throw new Error(`Nieprawidłowy czas w danych przykładowych: ${value}`);
  const [, days, hours, minutes] = match;
  return new Date(day.getTime() + Number(days) * DAY_MS + (Number(hours) * 60 + Number(minutes)) * 60_000).toISOString();
}

export function seedTimeOrNull(value: string | null, day: Date): string | null {
  return value === null ? null : seedTime(value, day);
}

/** Data `yyyy-MM-dd` dla klucza dnia, np. `D-3`. */
export function seedDate(key: string, day: Date): string {
  const match = DAY_OFFSET.exec(key);
  if (!match) throw new Error(`Nieprawidłowy dzień w danych przykładowych: ${key}`);
  return new Date(day.getTime() + Number(match[1]) * DAY_MS).toISOString().slice(0, 10);
}
