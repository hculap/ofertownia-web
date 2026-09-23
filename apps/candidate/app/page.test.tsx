import { render, screen, within } from "@testing-library/react";
import { http, HttpResponse } from "msw";
import { describe, expect, it } from "vitest";
import { offerListItem } from "@/test/fixtures";
import { OFFERS, server } from "@/test/server";
import OffersPage from "./page";

function serveOffers(items = [offerListItem(), offerListItem({ id: 102, title: "Specjalista ds. obsługi klienta", city: "Kraków" })]) {
  const requests: URL[] = [];
  server.use(
    http.get(`${OFFERS}/offers`, ({ request }) => {
      requests.push(new URL(request.url));
      return HttpResponse.json({ items });
    }),
  );
  return requests;
}

async function renderPage(searchParams: Record<string, string> = {}) {
  render(await OffersPage({ searchParams: Promise.resolve(searchParams) }));
}

describe("offers list page", () => {
  it("shows offer cards with company, city, salary and date", async () => {
    serveOffers();

    await renderPage();

    const card = screen.getByRole("article", { name: "Programista .NET" });
    expect(card).toHaveTextContent("Kotwica Software");
    expect(card).toHaveTextContent("Warszawa");
    expect(card).toHaveTextContent(/9\s200–11\s600 zł/);
    expect(within(card).getByText("15 lis 2026")).toHaveAttribute("datetime", "2026-11-15T10:15:00Z");
  });

  it("links from the plain list with src=list", async () => {
    serveOffers();

    await renderPage({ city: "Kraków" });

    expect(screen.getByRole("link", { name: "Programista .NET" })).toHaveAttribute("href", "/offers/101?src=list");
  });

  it("links from a keyword search with src=search and passes the filters on", async () => {
    const requests = serveOffers();

    await renderPage({ q: " tester ", category: "it", city: "Gdańsk" });

    expect(screen.getByRole("link", { name: "Programista .NET" })).toHaveAttribute("href", "/offers/101?src=search");
    expect(Object.fromEntries(requests[0]!.searchParams)).toEqual({ q: "tester", city: "Gdańsk", category: "it" });
  });

  it("ignores an unknown category", async () => {
    const requests = serveOffers();

    await renderPage({ category: "rolnictwo" });

    expect(requests[0]!.search).toBe("");
  });

  it("says when nothing matches", async () => {
    serveOffers([]);

    await renderPage({ q: "astronauta" });

    expect(screen.getByText(/Brak ofert spełniających kryteria/)).toBeInTheDocument();
    expect(screen.queryByRole("list", { name: "Oferty" })).not.toBeInTheDocument();
  });
});
