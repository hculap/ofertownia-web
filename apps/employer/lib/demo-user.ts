import "server-only";
import { DEMO_EMPLOYER_COOKIE, type DemoEmployer, employerFromCookie } from "@ofertownia/dev-auth";
import { cookies } from "next/headers";
import type { NextRequest } from "next/server";

/** Pracodawca i osoba wybrani w przełączniku (komponenty serwerowe i akcje serwerowe). */
export async function currentEmployer(): Promise<DemoEmployer> {
  const cookieStore = await cookies();
  return employerFromCookie(cookieStore.get(DEMO_EMPLOYER_COOKIE)?.value);
}

/** Pracodawca i osoba z ciasteczka żądania (route handlery). */
export function employerFromRequest(request: NextRequest): DemoEmployer {
  return employerFromCookie(request.cookies.get(DEMO_EMPLOYER_COOKIE)?.value);
}
