import { employerFromRequest } from "@/lib/demo-user";
import { parseId } from "@/lib/params";
import { employerApis } from "@/lib/services";
import { errorResponse, problemResponse } from "@ofertownia/api-client";
import type { NextRequest } from "next/server";

/** Oznacza aplikację jako otwartą. Woła go komponent `MarkViewed` po wejściu na stronę aplikacji. */
export async function POST(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const applicationId = parseId((await params).id);
  if (applicationId === null) {
    return problemResponse(404, "Nie znaleziono", "Nie znaleziono aplikacji.");
  }

  try {
    await employerApis(employerFromRequest(request)).applications.markApplicationViewed(applicationId);
    return new Response(null, { status: 204 });
  } catch (error) {
    return errorResponse(error);
  }
}
