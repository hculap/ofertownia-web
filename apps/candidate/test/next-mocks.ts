import { DEMO_CANDIDATE_COOKIE } from "@ofertownia/dev-auth";

/** Ciasteczko kandydata demo widziane przez `cookies()` w testach komponentów serwerowych i akcji. */
export const demoCookie: { value: string | undefined } = { value: "2003" };

export class RedirectSignal extends Error {
  constructor(readonly url: string) {
    super(`redirect ${url}`);
  }
}

export function mockNextHeaders() {
  return {
    cookies: async () => ({
      get: (name: string) => (name === DEMO_CANDIDATE_COOKIE && demoCookie.value ? { name, value: demoCookie.value } : undefined),
    }),
  };
}

export function mockNextNavigation() {
  return {
    notFound: () => {
      throw new Error("NEXT_NOT_FOUND");
    },
    redirect: (url: string) => {
      throw new RedirectSignal(url);
    },
    usePathname: () => "/",
    useRouter: () => ({ refresh: () => {}, push: () => {} }),
  };
}
