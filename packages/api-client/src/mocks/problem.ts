import { HttpResponse } from "msw";
import { validationProblem } from "../problem";

const PROBLEM_HEADERS = { "Content-Type": "application/problem+json" };

export function problem(status: number, title: string, detail?: string, errors?: Record<string, string[]>) {
  return HttpResponse.json(
    { title, status, ...(detail ? { detail } : {}), ...(errors ? { errors } : {}) },
    { status, headers: PROBLEM_HEADERS },
  );
}

export const notFound = (detail: string) => problem(404, "Nie znaleziono", detail);

export const unauthorized = () =>
  problem(401, "Brak użytkownika demo", "Brak nagłówków X-Demo-Employer-Id i X-Demo-User-Id albo nie są liczbami.");

export const invalid = (errors: Record<string, string[]>) =>
  HttpResponse.json(validationProblem(errors), { status: 400, headers: PROBLEM_HEADERS });

/** Pracodawca i osoba z nagłówków demo albo `null`, gdy ich brak lub są nieprawidłowe. */
export function demoEmployer(request: Request): { employerId: number; userId: number } | null {
  const employerId = Number(request.headers.get("x-demo-employer-id"));
  const userId = Number(request.headers.get("x-demo-user-id"));
  if (!Number.isInteger(employerId) || employerId <= 0 || !Number.isInteger(userId) || userId <= 0) return null;
  return { employerId, userId };
}
