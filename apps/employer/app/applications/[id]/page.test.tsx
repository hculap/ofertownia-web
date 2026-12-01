import { render, screen, waitFor, within } from "@testing-library/react";
import { http, HttpResponse } from "msw";
import { describe, expect, it, vi } from "vitest";
import { applicationDetails, employerOfferDetails } from "@/test/fixtures";
import { APPLICATIONS, OFFERS, server } from "@/test/server";
import ApplicationPage from "./page";

vi.mock("next/headers", async () => (await import("@/test/next-mocks")).mockNextHeaders());
vi.mock("next/navigation", async () => (await import("@/test/next-mocks")).mockNextNavigation());

function serve(application = applicationDetails()) {
  const viewed: string[] = [];
  server.use(
    http.get(`${APPLICATIONS}/employer/applications/:id`, ({ params }) =>
      params.id === String(application.id)
        ? HttpResponse.json(application)
        : HttpResponse.json({ title: "Nie znaleziono", status: 404 }, { status: 404 }),
    ),
    http.get(`${OFFERS}/employer/offers/:id`, () => HttpResponse.json(employerOfferDetails())),
    http.get(`${OFFERS}/internal/employers`, () =>
      HttpResponse.json({ items: [{ id: 1, name: "Kotwica Software", users: [{ id: 11, displayName: "Użytkownik 11" }] }] }),
    ),
    http.post("*/api/applications/:id/viewed", ({ params }) => {
      viewed.push(String(params.id));
      return new HttpResponse(null, { status: 204 });
    }),
  );
  return viewed;
}

async function renderPage(id = "30001") {
  render(await ApplicationPage({ params: Promise.resolve({ id }) }));
}

describe("application page", () => {
  it("shows the candidate, cover letter, stage, rating and history", async () => {
    serve();

    await renderPage();

    expect(screen.getByRole("heading", { level: 1, name: "Kandydat 1" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Programista .NET" })).toHaveAttribute("href", "/offers/101");
    expect(screen.getByText("chętnie dołączę do zespołu.")).toBeInTheDocument();
    expect(screen.getByRole("combobox", { name: "Etap" })).toHaveValue("in_review");
    expect(screen.getByRole("button", { name: "Ocena 3 z 5" })).toHaveAttribute("aria-pressed", "true");
    expect(screen.getByRole("button", { name: "Ocena 4 z 5" })).toHaveAttribute("aria-pressed", "false");
    const history = within(screen.getByRole("region", { name: "Historia etapów" })).getByRole("listitem");
    expect(history).toHaveTextContent("Nowa → W weryfikacji");
    expect(history).toHaveTextContent("Użytkownik 11");
  });

  it("marks the application as viewed after opening", async () => {
    const viewed = serve();

    await renderPage();

    await waitFor(() => expect(viewed).toEqual(["30001"]));
  });

  it("splits a cover letter sent with Windows line endings into paragraphs", async () => {
    serve(applicationDetails({ coverLetter: "Dzień dobry,\r\n\r\nchętnie dołączę do zespołu.\r\nPozdrawiam" }));

    await renderPage();

    const letter = screen.getByRole("region", { name: "List motywacyjny" });
    const paragraphs = letter.querySelectorAll("p");
    expect(paragraphs).toHaveLength(2);
    expect(paragraphs[0]).toHaveTextContent("Dzień dobry,");
    expect(paragraphs[1]).toHaveTextContent("chętnie dołączę do zespołu. Pozdrawiam");
  });

  it("says when there is no cover letter and the candidate is anonymized", async () => {
    serve(
      applicationDetails({
        coverLetter: "",
        candidate: { id: 2009, displayName: "Kandydat zanonimizowany", city: null, anonymized: true },
        stageHistory: [],
      }),
    );

    await renderPage();

    expect(screen.getByText("Kandydat nie dołączył listu motywacyjnego.")).toBeInTheDocument();
    expect(screen.getByText("Dane kandydata zostały zanonimizowane na jego prośbę.")).toBeInTheDocument();
    expect(screen.getByText("Nie podano")).toBeInTheDocument();
    expect(screen.getByText("Etap nie był jeszcze zmieniany.")).toBeInTheDocument();
  });

  it("treats another employer's application as not found", async () => {
    serve();

    await expect(renderPage("30999")).rejects.toThrow("NEXT_NOT_FOUND");
  });
});
