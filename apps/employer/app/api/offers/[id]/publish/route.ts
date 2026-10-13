import { employerFromRequest } from "@/lib/demo-user";
import { parseId } from "@/lib/params";
import { employerApis } from "@/lib/services";
import { errorResponse, problemResponse } from "@ofertownia/api-client";
import type { NextRequest } from "next/server";

/** Publikacja szkicu (przycisk na kaflu). Ten sam wzorzec co `archive/route.ts`. */
export async function POST(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const offerId = parseId((await params).id);
  if (offerId === null) {
    return problemResponse(404, "Nie znaleziono", "Nie znaleziono ogłoszenia.");
  }

  try {
    const offer = await employerApis(employerFromRequest(request)).offers.publishOffer(offerId);
    return Response.json(offer);
  } catch (error) {
    return errorResponse(error);
  }
}
