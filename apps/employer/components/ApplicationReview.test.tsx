import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { http, HttpResponse } from "msw";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { server } from "@/test/server";
import { ApplicationReview } from "./ApplicationReview";

const refresh = vi.fn();

vi.mock("next/navigation", () => ({ useRouter: () => ({ refresh }) }));

beforeEach(() => {
  refresh.mockClear();
});

function serveStage(changed = true) {
  const bodies: unknown[] = [];
  server.use(
    http.put("*/api/applications/:id/stage", async ({ request }) => {
      const body = (await request.json()) as { stage: string };
      bodies.push(body);
      return HttpResponse.json({ id: 30001, stage: body.stage, changed });
    }),
  );
  return bodies;
}

describe("ApplicationReview", () => {
  it("changes the stage to the selected one", async () => {
    const bodies = serveStage();
    const user = userEvent.setup();
    render(<ApplicationReview applicationId={30001} stage="in_review" rating={null} />);

    await user.selectOptions(screen.getByRole("combobox", { name: "Etap" }), "interview");
    await user.click(screen.getByRole("button", { name: "Zmień etap" }));

    await waitFor(() => expect(screen.getByRole("status")).toHaveTextContent("Zapisano etap: Rozmowa."));
    expect(bodies).toEqual([{ stage: "interview" }]);
    expect(refresh).toHaveBeenCalledOnce();
  });

  it("keeps the message and follows the new stage after the page data is refreshed", async () => {
    serveStage();
    const user = userEvent.setup();
    const { rerender } = render(<ApplicationReview applicationId={30001} stage="in_review" rating={null} />);
    const status = screen.getByRole("status");

    await user.selectOptions(screen.getByRole("combobox", { name: "Etap" }), "interview");
    await user.click(screen.getByRole("button", { name: "Zmień etap" }));
    await waitFor(() => expect(status).toHaveTextContent("Zapisano etap: Rozmowa."));
    rerender(<ApplicationReview applicationId={30001} stage="interview" rating={null} />);

    expect(screen.getByRole("status")).toBe(status);
    expect(status).toHaveTextContent("Zapisano etap: Rozmowa.");
    expect(screen.getByRole("combobox", { name: "Etap" })).toHaveValue("interview");

    rerender(<ApplicationReview applicationId={30001} stage="offer" rating={null} />);

    expect(screen.getByRole("combobox", { name: "Etap" })).toHaveValue("offer");
  });

  it("says when the application already was at the chosen stage", async () => {
    const bodies = serveStage(false);
    render(<ApplicationReview applicationId={30001} stage="in_review" rating={null} />);

    await userEvent.setup().click(screen.getByRole("button", { name: "Zmień etap" }));

    await waitFor(() => expect(screen.getByRole("status")).toHaveTextContent("Etap bez zmian: W weryfikacji."));
    expect(bodies).toEqual([{ stage: "in_review" }]);
  });

  it("rejects with one click", async () => {
    const bodies = serveStage();
    render(<ApplicationReview applicationId={30001} stage="new" rating={null} />);

    await userEvent.setup().click(screen.getByRole("button", { name: "Odrzuć" }));

    expect(await screen.findByText("Zapisano etap: Odrzucona.")).toBeInTheDocument();
    expect(bodies).toEqual([{ stage: "rejected" }]);
  });

  it("does not offer rejecting twice", () => {
    render(<ApplicationReview applicationId={30001} stage="rejected" rating={null} />);

    expect(screen.getByRole("button", { name: "Odrzuć" })).toBeDisabled();
  });

  it("saves the rating", async () => {
    const ratings: unknown[] = [];
    server.use(
      http.put("*/api/applications/:id/rating", async ({ request }) => {
        ratings.push(await request.json());
        return HttpResponse.json({ id: 30001, rating: 5 });
      }),
    );
    render(<ApplicationReview applicationId={30001} stage="new" rating={2} />);

    expect(screen.getByRole("group", { name: "Ocena" })).toBeInTheDocument();
    await userEvent.setup().click(screen.getByRole("button", { name: "Ocena 5 z 5" }));

    await waitFor(() => expect(screen.getByRole("status")).toHaveTextContent("Zapisano ocenę 5 z 5."));
    expect(ratings).toEqual([{ rating: 5 }]);
  });

  it("shows the service's explanation when saving fails", async () => {
    server.use(
      http.put("*/api/applications/:id/stage", () =>
        HttpResponse.json({ title: "Nie znaleziono", status: 404, detail: "Nie znaleziono aplikacji." }, { status: 404 }),
      ),
    );
    render(<ApplicationReview applicationId={30001} stage="new" rating={null} />);

    await userEvent.setup().click(screen.getByRole("button", { name: "Zmień etap" }));

    await waitFor(() => expect(screen.getByRole("status")).toHaveTextContent("Nie znaleziono aplikacji."));
    expect(refresh).not.toHaveBeenCalled();
  });
});
