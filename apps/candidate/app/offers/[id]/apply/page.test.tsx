import { render, screen } from "@testing-library/react";
import { http, HttpResponse } from "msw";
import { describe, expect, it, vi } from "vitest";
import { offerDetails } from "@/test/fixtures";
import { CANDIDATES, OFFERS, server } from "@/test/server";
import ApplyPage from "./page";

vi.mock("next/headers", async () => (await import("@/test/next-mocks")).mockNextHeaders());
vi.mock("next/navigation", async () => (await import("@/test/next-mocks")).mockNextNavigation());

function serveCandidate() {
  server.use(
    http.get(`${CANDIDATES}/candidate/profile`, () =>
      HttpResponse.json({
        id: 2003,
        firstName: "Anna",
        lastName: "Przykładowa",
        email: "anna@example.test",
        phone: null,
        city: "Gdańsk",
        headline: "Specjalistka ds. logistyki",
        experience: null,
        skills: [],
      }),
    ),
    http.get(`${CANDIDATES}/candidate/consents`, () =>
      HttpResponse.json({
        items: [
          { type: "current_recruitment", granted: false, changedAt: null },
          { type: "future_recruitment", granted: true, changedAt: "2026-10-01T10:00:00Z" },
        ],
      }),
    ),
  );
}

async function renderApply(offer = offerDetails()) {
  server.use(http.get(`${OFFERS}/offers/${offer.id}`, () => HttpResponse.json(offer)));
  render(await ApplyPage({ params: Promise.resolve({ id: String(offer.id) }), searchParams: Promise.resolve({ src: "list" }) }));
}

describe("apply page", () => {
  it("shows profile data read-only and the consents", async () => {
    serveCandidate();

    await renderApply();

    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent("Aplikacja na stanowisko Programista .NET");
    expect(screen.getByText("Anna Przykładowa")).toBeInTheDocument();
    expect(screen.queryByRole("textbox", { name: /E-mail/ })).not.toBeInTheDocument();
    expect(screen.getByRole("checkbox", { name: /w tej rekrutacji/ })).toBeRequired();
    expect(screen.getByRole("checkbox", { name: /przyszłych rekrutacji/ })).toBeChecked();
  });

  it("does not show the form to a candidate the service does not know", async () => {
    const notFound = () =>
      HttpResponse.json({ title: "Nie znaleziono", status: 404 }, { status: 404, headers: { "Content-Type": "application/problem+json" } });
    server.use(
      http.get(`${CANDIDATES}/candidate/profile`, notFound),
      http.get(`${CANDIDATES}/candidate/consents`, notFound),
    );

    await renderApply();

    expect(screen.getByRole("status")).toHaveTextContent("Nie znaleziono Twojego profilu kandydata");
    expect(screen.queryByRole("button", { name: "Wyślij aplikację" })).not.toBeInTheDocument();
  });

  it("does not show the form for an expired offer", async () => {
    await renderApply(offerDetails({ status: "expired" }));

    expect(screen.getByRole("status")).toHaveTextContent("To ogłoszenie nie przyjmuje już aplikacji");
    expect(screen.queryByRole("button", { name: "Wyślij aplikację" })).not.toBeInTheDocument();
  });
});
