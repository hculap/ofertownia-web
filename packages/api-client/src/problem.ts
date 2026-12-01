/** Błąd w formacie RFC 9457 zwracany przez usługi. */
export interface ProblemDetails {
  type?: string;
  title?: string;
  status?: number;
  detail?: string;
  /** Błędy walidacji według pola (nazwy pól w camelCase). */
  errors?: Record<string, string[]>;
}

/** Typ problemu, którym usługi oznaczają błędy walidacji (400). */
export const VALIDATION_PROBLEM_TYPE = "https://tools.ietf.org/html/rfc9110#section-15.5.1";

/** Błąd walidacji w kształcie, który zwracają usługi: komunikaty po polsku według nazwy pola. */
export function validationProblem(errors: Record<string, string[]>): ProblemDetails {
  return { type: VALIDATION_PROBLEM_TYPE, title: "Nieprawidłowe dane", status: 400, errors };
}

/** Odpowiedź usługi z kodem błędu (4xx lub 5xx). */
export class ApiError extends Error {
  override readonly name = "ApiError";

  constructor(
    readonly method: string,
    readonly path: string,
    readonly status: number,
    readonly problem: ProblemDetails | null,
  ) {
    super(`${method} ${path} zwróciło ${status}${problem?.title ? ` (${problem.title})` : ""}`);
  }

  get fieldErrors(): Record<string, string[]> {
    return this.problem?.errors ?? {};
  }
}

export function isApiError(error: unknown, status?: number): error is ApiError {
  return error instanceof ApiError && (status === undefined || error.status === status);
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

/** Czyta problem details z odpowiedzi; `null`, gdy treść nie jest JSON-em. */
export async function readProblem(response: Response): Promise<ProblemDetails | null> {
  const contentType = response.headers.get("content-type") ?? "";
  if (!contentType.includes("json")) return null;
  try {
    const body: unknown = await response.json();
    return isRecord(body) ? (body as ProblemDetails) : null;
  } catch {
    return null;
  }
}
