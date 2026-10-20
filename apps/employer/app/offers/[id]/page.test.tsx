import { render, screen, within } from "@testing-library/react";
import { http, HttpResponse } from "msw";
import { describe, expect, it, vi } from "vitest";
import { employerOfferDetails, offerApplication } from "@/test/fixtures";
import { APPLICATIONS, OFFERS, server } from "@/test/server";
import OfferPage from "./page";

vi.mock("next/headers", async () => (await import("@/test/next-mocks")).mockNextHeaders());
vi.mock("next/navigation", async () => (await import("@/test/next-mocks")).mockNextNavigation());

const applications = [
  offerApplication(),
  offerApplication({
    id: 30002,
    candidate: { id: 2002, displayName: "Kandydat zanonimizowany", city: null, anonymized: true },
    source: "search",
    stage: "interview",
    rating: 4,
    viewed: true,
  }),
];

function serve(options: { offerStatus?: number } = {}) {
  const applicationRequests: string[] = [];
  server.use(
    http.get(`${OFFERS}/employer/offers/:id`, () =>
      options.offerStatus
        ? HttpResponse.json({ title: "Nie znaleziono", status: 404 }, { status: options.offerStatus })
        : HttpResponse.json(employerOfferDetails()),
    ),
    http.get(`${APPLICATIONS}/employer/offers/:offerId/applications`, ({ request, params }) => {
      applicationRequests.push(`${String(params.offerId)}${new URL(request.url).search}`);
      return HttpResponse.json({ offerId: 101, items: applications });
    }),
  );
  return applicationRequests;
}

async function renderPage(searchParams: Record<string, string> = {}, id = "101") {
  render(await OfferPage({ params: Promise.resolve({ id }), searchParams: Promise.resolve(searchParams) }));
}

describe("employer offer page", () => {
  it("shows candidates by default, with unopened applications emphasized", async () => {
    serve();

    await renderPage();

    expect(screen.getByRole("heading", { level: 1, name: "Programista .NET" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Kandydaci" })).toHaveAttribute("aria-current", "page");
    const [, unopened, opened] = screen.getAllByRole("row");
    expect(within(unopened!).getByRole("rowheader")).toHaveTextContent("Kandydat 1 (jeszcze nieotwarta)");
    expect(within(unopened!).getByRole("link", { name: "Kandydat 1" })).toHaveAttribute("href", "/applications/30001");
    expect(unopened).toHaveClass("ui-table__row--emphasized");
    expect(unopened).toHaveTextContent("Lista ofert");
    expect(unopened).toHaveTextContent("Nowa");
    expect(within(unopened!).getByLabelText("Bez oceny")).toBeInTheDocument();
    expect(opened).not.toHaveClass("ui-table__row--emphasized");
    expect(opened).toHaveTextContent("Kandydat zanonimizowany");
    expect(opened).toHaveTextContent("Wyszukiwarka");
    expect(opened).toHaveTextContent("Rozmowa");
    expect(opened).toHaveTextContent("4 z 5");
  });

  it("filters candidates by stage", async () => {
    const requests = serve();

    await renderPage({ stage: "interview" });

    expect(requests).toEqual(["101?stage=interview"]);
    expect(screen.getByRole("combobox", { name: "Etap" })).toHaveValue("interview");
  });

  it("ignores an unknown stage", async () => {
    const requests = serve();

    await renderPage({ stage: "archived" });

    expect(requests).toEqual(["101"]);
  });

  it("shows the description tab without asking for applications", async () => {
    const requests = serve();

    await renderPage({ tab: "opis" });

    expect(screen.getByRole("link", { name: "Opis" })).toHaveAttribute("aria-current", "page");
    expect(screen.getByText("Praca hybrydowa.")).toBeInTheDocument();
    expect(screen.getByText("9 200–11 600 zł")).toBeInTheDocument();
    expect(screen.queryByRole("table")).not.toBeInTheDocument();
    expect(requests).toEqual([]);
  });

  it("treats another employer's offer as not found", async () => {
    serve({ offerStatus: 404 });

    await expect(renderPage()).rejects.toThrow("NEXT_NOT_FOUND");
  });
});
