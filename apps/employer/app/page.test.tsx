import { render, screen, within } from "@testing-library/react";
import { http, HttpResponse } from "msw";
import { describe, expect, it, vi } from "vitest";
import { employerOffer } from "@/test/fixtures";
import { OFFERS, server } from "@/test/server";
import OffersPage from "./page";

vi.mock("next/headers", async () => (await import("@/test/next-mocks")).mockNextHeaders());
vi.mock("next/navigation", async () => (await import("@/test/next-mocks")).mockNextNavigation());

const offers = [
  employerOffer(),
  employerOffer({ id: 106, title: "Analityk danych", status: "draft", publishedAt: null, expiresAt: null }),
  employerOffer({ id: 103, title: "Tester oprogramowania", city: "Gdańsk", status: "expired" }),
];

function serveOffers() {
  const requests: Array<{ search: string; employer: string | null; user: string | null }> = [];
  server.use(
    http.get(`${OFFERS}/employer/offers`, ({ request }) => {
      requests.push({
        search: new URL(request.url).search,
        employer: request.headers.get("x-demo-employer-id"),
        user: request.headers.get("x-demo-user-id"),
      });
      return HttpResponse.json({ items: offers });
    }),
  );
  return requests;
}

async function renderPage(searchParams: Record<string, string> = {}) {
  render(await OffersPage({ searchParams: Promise.resolve(searchParams) }));
}

/** Tekst kafla bez dat (elementy `<time>`). */
function textWithoutDates(tile: HTMLElement): string {
  const copy = tile.cloneNode(true) as HTMLElement;
  copy.querySelectorAll("time").forEach((element) => element.remove());
  return copy.textContent ?? "";
}

describe("employer offers page", () => {
  it("renders a tile per offer with title, city, status and dates", async () => {
    serveOffers();

    await renderPage();

    const tile = screen.getByRole("article", { name: "Programista .NET" });
    expect(within(tile).getByRole("link", { name: "Programista .NET" })).toHaveAttribute("href", "/offers/101");
    expect(tile).toHaveTextContent("Warszawa");
    expect(tile).toHaveTextContent("Opublikowane");
    expect(within(tile).getByText("15 lis 2026")).toHaveAttribute("datetime", "2026-11-15T10:15:00Z");
    expect(screen.getByRole("article", { name: "Analityk danych" })).toHaveTextContent("Nieopublikowane");
  });

  it("shows no numbers on tiles", async () => {
    serveOffers();

    await renderPage();

    const tiles = screen.getAllByRole("article");
    expect(tiles).toHaveLength(3);
    for (const tile of tiles) {
      expect(textWithoutDates(tile)).not.toMatch(/\d/);
    }
  });

  it("asks for offers of the demo employer, filtered by status", async () => {
    const requests = serveOffers();

    await renderPage({ status: "expired" });

    expect(requests).toEqual([{ search: "?status=expired", employer: "1", user: "11" }]);
    expect(screen.getByRole("link", { name: "Wygasłe" })).toHaveAttribute("aria-current", "page");
  });

  it("ignores an unknown status", async () => {
    const requests = serveOffers();

    await renderPage({ status: "deleted" });

    expect(requests[0]?.search).toBe("");
    expect(screen.getByRole("link", { name: "Wszystkie" })).toHaveAttribute("aria-current", "page");
  });
});
