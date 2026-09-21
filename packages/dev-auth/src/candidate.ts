export const DEFAULT_CANDIDATE_ID = 2001;

/** Kandydaci do wyboru w przełączniku aplikacji kandydata. */
export const DEMO_CANDIDATES = Array.from({ length: 10 }, (_, index) => {
  const id = DEFAULT_CANDIDATE_ID + index;
  return { id, label: `Kandydat ${id}` };
});

/** Identyfikator kandydata z wartości ciasteczka; `null` dla wartości nieprawidłowej. */
export function parseCandidateId(value: string | null | undefined): number | null {
  if (!value || !/^\d{1,9}$/.test(value)) return null;
  const id = Number(value);
  return id > 0 ? id : null;
}

/** Kandydat z ciasteczka albo kandydat domyślny (2001). */
export function candidateFromCookie(value: string | null | undefined): number {
  return parseCandidateId(value) ?? DEFAULT_CANDIDATE_ID;
}

export function candidateHeaders(candidateId: number): Record<string, string> {
  return { "X-Demo-Candidate-Id": String(candidateId) };
}
