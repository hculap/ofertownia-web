import "server-only";
import { type DemoEmployer, DEMO_USER_COOKIE, employerFromCookie } from "@ofertownia/dev-auth";
import { cookies } from "next/headers";
import type { NextRequest } from "next/server";

/** Pracodawca i osoba wybrani w przełączniku (komponenty serwerowe i akcje serwerowe). */
export async function currentEmployer(): Promise<DemoEmployer> {
  const cookieStore = await cookies();
  return employerFromCookie(cookieStore.get(DEMO_USER_COOKIE)?.value);
}

/** Pracodawca i osoba z ciasteczka żądania (route handlery). */
export function employerFromRequest(request: NextRequest): DemoEmployer {
  return employerFromCookie(request.cookies.get(DEMO_USER_COOKIE)?.value);
}
