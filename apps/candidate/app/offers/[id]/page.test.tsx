import { render, screen } from "@testing-library/react";
import { http, HttpResponse } from "msw";
import { describe, expect, it, vi } from "vitest";
import { offerDetails } from "@/test/fixtures";
import { OFFERS, server } from "@/test/server";
import OfferPage from "./page";

vi.mock("next/navigation", () => ({
  notFound: () => {
    throw new Error("NEXT_NOT_FOUND");
  },
}));

async function renderOffer(offer = offerDetails(), searchParams: Record<string, string> = {}) {
  server.use(http.get(`${OFFERS}/offers/${offer.id}`, () => HttpResponse.json(offer)));
  render(await OfferPage({ params: Promise.resolve({ id: String(offer.id) }), searchParams: Promise.resolve(searchParams) }));
}

describe("offer details page", () => {
  it("shows the offer with an apply link that keeps the source", async () => {
    await renderOffer(offerDetails(), { src: "search" });

    expect(screen.getByRole("heading", { level: 1, name: "Programista .NET" })).toBeInTheDocument();
    expect(screen.getByText("Oferujemy umowę o pracę.")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Aplikuj" })).toHaveAttribute("href", "/offers/101/apply?src=search");
  });

  it("uses a direct source when the link had none", async () => {
    await renderOffer();

    expect(screen.getByRole("link", { name: "Aplikuj" })).toHaveAttribute("href", "/offers/101/apply?src=direct");
  });

  it("tells that an expired offer no longer accepts applications", async () => {
    await renderOffer(offerDetails({ id: 103, title: "Tester oprogramowania", status: "expired" }));

    expect(screen.getByRole("status")).toHaveTextContent("To ogłoszenie nie przyjmuje już aplikacji");
    expect(screen.queryByRole("link", { name: "Aplikuj" })).not.toBeInTheDocument();
  });

  it("shows not found for a missing offer", async () => {
    server.use(
      http.get(`${OFFERS}/offers/999`, () =>
        HttpResponse.json({ title: "Nie znaleziono", status: 404 }, { status: 404, headers: { "Content-Type": "application/problem+json" } }),
      ),
    );

    await expect(
      OfferPage({ params: Promise.resolve({ id: "999" }), searchParams: Promise.resolve({}) }),
    ).rejects.toThrow("NEXT_NOT_FOUND");
  });
});
