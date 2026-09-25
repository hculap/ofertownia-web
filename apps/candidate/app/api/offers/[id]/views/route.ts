import { readJsonObject } from "@/lib/http";
import { parseId, parseSource } from "@/lib/search-params";
import { offersApi } from "@/lib/services";
import { errorResponse, problemResponse } from "@ofertownia/api-client";
import type { NextRequest } from "next/server";

/** Wyświetlenie ogłoszenia z przeglądarki. Źródło z treści żądania, domyślnie `direct`. */
export async function POST(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const offerId = parseId((await params).id);
  if (offerId === null) {
    return problemResponse(404, "Nie znaleziono", "Nie znaleziono ogłoszenia.");
  }
  const body = await readJsonObject(request);

  try {
    await offersApi().recordOfferView(offerId, parseSource(body?.source));
    return new Response(null, { status: 204 });
  } catch (error) {
    return errorResponse(error);
  }
}
