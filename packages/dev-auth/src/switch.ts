import { demoUserCookieHeader } from "./cookie";

export interface SwitchDemoUserOptions {
  /** Ciasteczko tej aplikacji: `DEMO_CANDIDATE_COOKIE` albo `DEMO_EMPLOYER_COOKIE`. */
  cookie: string;
  /** Czy wartość z formularza jest poprawnym użytkownikiem demo dla tej aplikacji. */
  accept: (value: string) => boolean;
  /** Dokąd wrócić po zmianie: na stronę, z której wysłano formularz, albo na stronę główną. */
  returnTo?: "referer" | "home";
}

/**
 * Ścieżka strony, z której wysłano formularz, gdy jest z tego samego hosta; inaczej `/`.
 * Host porównujemy z nagłówkiem `Host`, bo w obrazie standalone `request.url` ma adres nasłuchu
 * serwera (np. `0.0.0.0:3000`), a nie adres z przeglądarki. Ścieżki zaczynające się od `//`
 * odrzucamy, bo przeglądarka potraktowałaby je jako adres innego serwera.
 */
function refererPath(request: Request): string {
  const referer = request.headers.get("referer");
  if (!referer) return "/";
  try {
    const target = new URL(referer);
    const host = request.headers.get("host") ?? new URL(request.url).host;
    if (target.host !== host || target.pathname.startsWith("//")) return "/";
    return `${target.pathname}${target.search}`;
  } catch {
    return "/";
  }
}

/**
 * Obsługa formularza przełącznika (POST, pole `user`): zapisuje ciasteczko i przekierowuje z powrotem.
 * Do użycia w route handlerze `app/api/demo-user/route.ts`.
 */
export async function switchDemoUser(
  request: Request,
  { cookie, accept, returnTo = "referer" }: SwitchDemoUserOptions,
): Promise<Response> {
  const form = await request.formData().catch(() => null);
  const value = form?.get("user");

  if (typeof value !== "string" || !accept(value)) {
    return Response.json(
      {
        type: "https://tools.ietf.org/html/rfc9110#section-15.5.1",
        title: "Nieprawidłowe dane",
        status: 400,
        errors: { user: ["Wybierz użytkownika z listy."] },
      },
      { status: 400, headers: { "Content-Type": "application/problem+json" } },
    );
  }

  return new Response(null, {
    status: 303,
    headers: {
      Location: returnTo === "referer" ? refererPath(request) : "/",
      "Set-Cookie": demoUserCookieHeader(cookie, value),
    },
  });
}
