import { ApiError, type ProblemDetails, validationProblem } from "./problem";

const PROBLEM_HEADERS = { "Content-Type": "application/problem+json" };

/** Odpowiedź z problem details, np. dla błędnego parametru w route handlerze. */
export function problemResponse(status: number, title: string, detail?: string): Response {
  const problem: ProblemDetails = { title, status, ...(detail ? { detail } : {}) };
  return Response.json(problem, { status, headers: PROBLEM_HEADERS });
}

/**
 * Odpowiedź 400 dla błędnej treści żądania w route handlerze, w tym samym kształcie co błędy
 * walidacji usług, np. `validationProblemResponse({ stage: ["Wybierz etap z listy."] })`.
 */
export function validationProblemResponse(errors: Record<string, string[]>): Response {
  return Response.json(validationProblem(errors), { status: 400, headers: PROBLEM_HEADERS });
}

/**
 * Odpowiedź route handlera po nieudanym wołaniu usługi. Błąd usługi przekazujemy dalej
 * (status i problem details), a brak odpowiedzi usługi zgłaszamy jako 502.
 */
export function errorResponse(error: unknown): Response {
  if (error instanceof ApiError) {
    const problem = error.problem ?? { title: "Błąd usługi", status: error.status };
    return Response.json(problem, { status: error.status, headers: PROBLEM_HEADERS });
  }
  console.error("Usługa nie odpowiedziała", error instanceof Error ? error.message : error);
  return problemResponse(502, "Usługa jest chwilowo niedostępna", "Spróbuj ponownie za chwilę.");
}
