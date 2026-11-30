import { render, screen } from "@testing-library/react";
import { http, HttpResponse } from "msw";
import { describe, expect, it, vi } from "vitest";
import { CANDIDATES, server } from "@/test/server";
import ProfilePage from "./page";

vi.mock("next/headers", async () => (await import("@/test/next-mocks")).mockNextHeaders());
vi.mock("next/navigation", async () => (await import("@/test/next-mocks")).mockNextNavigation());

const notFound = (detail: string) =>
  HttpResponse.json({ title: "Nie znaleziono", status: 404, detail }, { status: 404, headers: { "Content-Type": "application/problem+json" } });

const profile = {
  id: 2003,
  firstName: "Anna",
  lastName: "Przykładowa",
  email: "anna@example.test",
  phone: null,
  city: "Gdańsk",
  headline: null,
  experience: null,
  skills: ["WMS", "Excel"],
};

const consents = {
  items: [
    { type: "current_recruitment", granted: true, changedAt: "2026-10-01T10:00:00Z" },
    { type: "future_recruitment", granted: false, changedAt: null },
  ],
};

describe("profile page", () => {
  it("fills the form with the profile and consents", async () => {
    server.use(
      http.get(`${CANDIDATES}/candidate/profile`, () => HttpResponse.json(profile)),
      http.get(`${CANDIDATES}/candidate/consents`, () => HttpResponse.json(consents)),
    );

    render(await ProfilePage());

    expect(screen.getByRole("form", { name: "Dane profilu" })).toBeInTheDocument();
    expect(screen.getByRole("textbox", { name: "Imię" })).toHaveValue("Anna");
    expect(screen.getByRole("textbox", { name: "Umiejętności" })).toHaveValue("WMS, Excel");
    expect(screen.getByRole("checkbox", { name: /rekrutacjach, w których biorę udział/ })).toBeChecked();
    expect(screen.getByRole("checkbox", { name: /przyszłych rekrutacji/ })).not.toBeChecked();
  });

  it("says the profile was anonymized when only the profile is gone", async () => {
    server.use(
      http.get(`${CANDIDATES}/candidate/profile`, () => notFound("Nie znaleziono profilu kandydata.")),
      http.get(`${CANDIDATES}/candidate/consents`, () => HttpResponse.json(consents)),
    );

    render(await ProfilePage());

    expect(screen.getByRole("status")).toHaveTextContent("Ten profil został zanonimizowany");
    expect(screen.queryByRole("form", { name: "Dane profilu" })).not.toBeInTheDocument();
  });

  it("says the profile was not found for a candidate the service does not know", async () => {
    server.use(
      http.get(`${CANDIDATES}/candidate/profile`, () => notFound("Nie znaleziono profilu kandydata.")),
      http.get(`${CANDIDATES}/candidate/consents`, () => notFound("Nie znaleziono kandydata.")),
    );

    render(await ProfilePage());

    expect(screen.getByRole("status")).toHaveTextContent("Nie znaleziono Twojego profilu kandydata.");
    expect(screen.queryByRole("form", { name: "Dane profilu" })).not.toBeInTheDocument();
  });
});
