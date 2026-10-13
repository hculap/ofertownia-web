import { employerFromRequest } from "@/lib/demo-user";
import { parseId } from "@/lib/params";
import { employerApis } from "@/lib/services";
import { errorResponse, problemResponse } from "@ofertownia/api-client";
import type { NextRequest } from "next/server";

/**
 * Archiwizacja ogłoszenia (przycisk na kaflu).
 *
 * Wzorzec route handlera w tej aplikacji: przeglądarka woła `/api/...` aplikacji, handler bierze
 * pracodawcę demo z ciasteczka żądania, woła usługę z nagłówkami demo i oddaje jej odpowiedź.
 * Błąd usługi (np. 409 z wyjaśnieniem) przechodzi do przeglądarki jako problem details.
 */
export async function POST(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const offerId = parseId((await params).id);
  if (offerId === null) {
    return problemResponse(404, "Nie znaleziono", "Nie znaleziono ogłoszenia.");
  }

  try {
    const offer = await employerApis(employerFromRequest(request)).offers.archiveOffer(offerId);
    return Response.json(offer);
  } catch (error) {
    return errorResponse(error);
  }
}
