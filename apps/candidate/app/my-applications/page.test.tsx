import { render, screen, within } from "@testing-library/react";
import { http, HttpResponse } from "msw";
import { describe, expect, it, vi } from "vitest";
import { APPLICATIONS, OFFERS, server } from "@/test/server";
import MyApplicationsPage from "./page";

vi.mock("next/headers", async () => (await import("@/test/next-mocks")).mockNextHeaders());

function internalOffer(id: number, title: string, status: string) {
  return {
    id,
    title,
    employerId: 1,
    employerName: "Kotwica Software",
    employerContactEmail: "kontakt@example.test",
    city: "Warszawa",
    category: "it",
    status,
    publishedAt: "2026-10-01T10:00:00Z",
    expiresAt: "2026-10-31T10:00:00Z",
    acceptsApplications: status === "published",
  };
}

describe("my applications page", () => {
  it("lists applications of the demo candidate with offer titles and statuses", async () => {
    const offerRequests: string[] = [];
    server.use(
      http.get(`${APPLICATIONS}/candidate/applications`, ({ request }) =>
        HttpResponse.json({
          items:
            request.headers.get("x-demo-candidate-id") === "2003"
              ? [
                  { id: 30010, offerId: 101, stage: "interview", submittedAt: "2026-11-20T09:00:00Z", updatedAt: "2026-11-22T09:00:00Z" },
                  { id: 30005, offerId: 105, stage: "rejected", submittedAt: "2026-10-02T09:00:00Z", updatedAt: "2026-10-10T09:00:00Z" },
                  { id: 30004, offerId: 101, stage: "new", submittedAt: "2026-09-30T09:00:00Z", updatedAt: "2026-09-30T09:00:00Z" },
                ]
              : [],
        }),
      ),
      http.get(`${OFFERS}/internal/offers/:id`, ({ params }) => {
        offerRequests.push(String(params.id));
        return HttpResponse.json(
          params.id === "101" ? internalOffer(101, "Programista .NET", "published") : internalOffer(105, "Księgowa", "archived"),
        );
      }),
    );

    render(await MyApplicationsPage());

    const rows = screen.getAllByRole("row").slice(1);
    expect(rows).toHaveLength(3);
    expect(within(rows[0]!).getByRole("link", { name: "Programista .NET" })).toHaveAttribute("href", "/offers/101");
    expect(rows[0]).toHaveTextContent("W toku");
    expect(rows[1]).toHaveTextContent("Księgowa");
    expect(within(rows[1]!).queryByRole("link")).not.toBeInTheDocument();
    expect(rows[1]).toHaveTextContent("Zakończona: odrzucona");
    expect(rows[2]).toHaveTextContent("Wysłana");
    expect(offerRequests.sort()).toEqual(["101", "105"]);
  });

  it("invites to browse offers when there are no applications", async () => {
    server.use(http.get(`${APPLICATIONS}/candidate/applications`, () => HttpResponse.json({ items: [] })));

    render(await MyApplicationsPage());

    expect(screen.getByRole("link", { name: "Przeglądaj oferty" })).toHaveAttribute("href", "/");
  });
});
