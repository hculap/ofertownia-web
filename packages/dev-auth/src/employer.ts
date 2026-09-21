export interface DemoEmployer {
  employerId: number;
  userId: number;
}

export const DEFAULT_EMPLOYER: DemoEmployer = { employerId: 1, userId: 11 };

/** Pracodawca i użytkownik z wartości `pracodawca:użytkownik`, np. `1:11`; `null` dla wartości nieprawidłowej. */
export function parseEmployer(value: string | null | undefined): DemoEmployer | null {
  const match = value ? /^(\d{1,9}):(\d{1,9})$/.exec(value) : null;
  if (!match) return null;
  const employerId = Number(match[1]);
  const userId = Number(match[2]);
  return employerId > 0 && userId > 0 ? { employerId, userId } : null;
}

/** Pracodawca z ciasteczka albo domyślny (`1:11`). */
export function employerFromCookie(value: string | null | undefined): DemoEmployer {
  return parseEmployer(value) ?? DEFAULT_EMPLOYER;
}

export function formatEmployer({ employerId, userId }: DemoEmployer): string {
  return `${employerId}:${userId}`;
}

export function employerHeaders({ employerId, userId }: DemoEmployer): Record<string, string> {
  return { "X-Demo-Employer-Id": String(employerId), "X-Demo-User-Id": String(userId) };
}
