import "server-only";
import { candidateFromCookie, DEMO_CANDIDATE_COOKIE } from "@ofertownia/dev-auth";
import { cookies } from "next/headers";
import type { NextRequest } from "next/server";

/** Kandydat demo wybrany w przełączniku (komponenty serwerowe i akcje serwerowe). */
export async function currentCandidateId(): Promise<number> {
  const cookieStore = await cookies();
  return candidateFromCookie(cookieStore.get(DEMO_CANDIDATE_COOKIE)?.value);
}

/** Kandydat demo z ciasteczka żądania (route handlery). */
export function candidateIdFromRequest(request: NextRequest): number {
  return candidateFromCookie(request.cookies.get(DEMO_CANDIDATE_COOKIE)?.value);
}
