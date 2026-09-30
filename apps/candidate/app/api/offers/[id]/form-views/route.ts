import { candidateIdFromRequest } from "@/lib/demo-user";
import { readJsonObject } from "@/lib/http";
import { parseId, parseSource } from "@/lib/search-params";
import { applicationsApi } from "@/lib/services";
import { errorResponse, problemResponse } from "@ofertownia/api-client";
import type { NextRequest } from "next/server";

/** Wyświetlenie formularza aplikacji. Usługa zapisuje też kandydata demo z nagłówka. */
export async function POST(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const offerId = parseId((await params).id);
  if (offerId === null) {
    return problemResponse(404, "Nie znaleziono", "Nie znaleziono ogłoszenia.");
  }
  const body = await readJsonObject(request);

  try {
    await applicationsApi(candidateIdFromRequest(request)).recordFormView(offerId, parseSource(body?.source));
    return new Response(null, { status: 204 });
  } catch (error) {
    return errorResponse(error);
  }
}
