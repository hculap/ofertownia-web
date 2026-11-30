import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { http, HttpResponse } from "msw";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { server } from "@/test/server";
import { OfferActions } from "./OfferActions";

const refresh = vi.fn();

vi.mock("next/navigation", () => ({ useRouter: () => ({ refresh }) }));

beforeEach(() => {
  refresh.mockClear();
});

describe("OfferActions", () => {
  it("offers only the actions allowed for the status", () => {
    const { rerender } = render(<OfferActions offer={{ id: 106, title: "Analityk danych", status: "draft" }} />);
    expect(screen.getByRole("button", { name: /Publikuj/ })).toBeInTheDocument();
    expect(screen.queryByRole("button", { name: /Archiwizuj/ })).not.toBeInTheDocument();

    rerender(<OfferActions offer={{ id: 103, title: "Tester oprogramowania", status: "expired" }} />);
    expect(screen.queryByRole("button", { name: /Publikuj/ })).not.toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Archiwizuj ogłoszenie Tester oprogramowania" })).toBeInTheDocument();

    rerender(<OfferActions offer={{ id: 105, title: "Księgowa", status: "archived" }} />);
    expect(screen.queryByRole("button")).not.toBeInTheDocument();
    expect(screen.queryByRole("link")).not.toBeInTheDocument();
  });

  it("links to the edit form for drafts and published offers", () => {
    render(<OfferActions offer={{ id: 101, title: "Programista .NET", status: "published" }} />);

    expect(screen.getByRole("link", { name: "Edytuj ogłoszenie Programista .NET" })).toHaveAttribute("href", "/offers/101/edit");
  });

  it("publishes through the route handler and refreshes the page", async () => {
    const calls: string[] = [];
    server.use(
      http.post("*/api/offers/:id/publish", ({ params }) => {
        calls.push(String(params.id));
        return HttpResponse.json({ id: 106, status: "published" });
      }),
    );
    render(<OfferActions offer={{ id: 106, title: "Analityk danych", status: "draft" }} />);

    await userEvent.setup().click(screen.getByRole("button", { name: /Publikuj/ }));

    await waitFor(() => expect(refresh).toHaveBeenCalledOnce());
    expect(calls).toEqual(["106"]);
  });

  it("shows the explanation when archiving is refused", async () => {
    vi.spyOn(window, "confirm").mockReturnValue(true);
    server.use(
      http.post("*/api/offers/:id/archive", () =>
        HttpResponse.json({ title: "Konflikt", status: 409, detail: "Ogłoszenie w tym statusie nie może zostać zarchiwizowane." }, { status: 409 }),
      ),
    );
    render(<OfferActions offer={{ id: 101, title: "Programista .NET", status: "published" }} />);

    await userEvent.setup().click(screen.getByRole("button", { name: /Archiwizuj/ }));

    expect(await screen.findByRole("alert")).toHaveTextContent("Ogłoszenie w tym statusie nie może zostać zarchiwizowane.");
    expect(refresh).not.toHaveBeenCalled();
  });

  it("does nothing when archiving is not confirmed", async () => {
    vi.spyOn(window, "confirm").mockReturnValue(false);
    render(<OfferActions offer={{ id: 101, title: "Programista .NET", status: "published" }} />);

    await userEvent.setup().click(screen.getByRole("button", { name: /Archiwizuj/ }));

    expect(refresh).not.toHaveBeenCalled();
  });
});
