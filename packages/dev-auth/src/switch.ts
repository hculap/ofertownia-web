import { demoUserCookieHeader } from "./cookie";

export interface SwitchDemoUserOptions {
  /** Czy wartość z formularza jest poprawnym użytkownikiem demo dla tej aplikacji. */
  accept: (value: string) => boolean;
  /** Dokąd wrócić po zmianie: na stronę, z której wysłano formularz, albo na stronę główną. */
  returnTo?: "referer" | "home";
}

function refererPath(request: Request): string {
  const referer = request.headers.get("referer");
  if (!referer) return "/";
  try {
    const target = new URL(referer);
    return target.origin === new URL(request.url).origin ? `${target.pathname}${target.search}` : "/";
  } catch {
    return "/";
  }
}

/**
 * Obsługa formularza przełącznika (POST, pole `user`): zapisuje ciasteczko i przekierowuje z powrotem.
 * Do użycia w route handlerze `app/api/demo-user/route.ts`.
 */
export async function switchDemoUser(request: Request, { accept, returnTo = "referer" }: SwitchDemoUserOptions): Promise<Response> {
  const form = await request.formData().catch(() => null);
  const value = form?.get("user");

  if (typeof value !== "string" || !accept(value)) {
    return Response.json(
      { title: "Nieprawidłowe dane", status: 400, errors: { user: ["Wybierz użytkownika z listy."] } },
      { status: 400, headers: { "Content-Type": "application/problem+json" } },
    );
  }

  return new Response(null, {
    status: 303,
    headers: {
      Location: returnTo === "referer" ? refererPath(request) : "/",
      "Set-Cookie": demoUserCookieHeader(value),
    },
  });
}
