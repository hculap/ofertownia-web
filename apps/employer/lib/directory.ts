import "server-only";
import type { EmployerDirectoryEntry } from "@ofertownia/api-client";
import { cache } from "react";
import { currentEmployer } from "./demo-user";
import { employerApis } from "./services";

/** Pracodawcy demo z osobami (przełącznik i podpisy w historii etapów). Pusta lista, gdy usługa nie odpowiada. */
export const getEmployerDirectory = cache(async (): Promise<EmployerDirectoryEntry[]> => {
  try {
    const { items } = await employerApis(await currentEmployer()).offers.listEmployers();
    return items;
  } catch (error) {
    console.error("Brak listy pracodawców demo", error instanceof Error ? error.message : error);
    return [];
  }
});

export function personName(directory: EmployerDirectoryEntry[], employerId: number, userId: number | null): string {
  if (userId === null) return "automatycznie";
  const user = directory.find((employer) => employer.id === employerId)?.users.find((candidate) => candidate.id === userId);
  return user?.displayName ?? `osoba nr ${userId}`;
}
