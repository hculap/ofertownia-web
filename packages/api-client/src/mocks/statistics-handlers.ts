import { http, HttpResponse } from "msw";
import type { DailyViews, OfferStats, OfferStatsList } from "../types";
import statsData from "./data/stats.json";
import type { ServiceUrls } from "./employer-handlers";
import { demoEmployer, invalid, notFound, unauthorized } from "./problem";
import { seedDate } from "./seed-time";
import type { MockStore } from "./store";

interface OfferStatsData {
  employerId: number;
  applications: number;
  candidates: number;
  toReview: number;
  applicationsBySource: OfferStats["applicationsBySource"];
  formViews: OfferStats["formViews"];
  offerViewsDaily: Record<string, number>;
}

const STATS: Record<string, OfferStatsData> = statsData;
const DATE = /^\d{4}-\d{2}-\d{2}$/;
const DAY_MS = 24 * 60 * 60 * 1000;
const MAX_RANGE_DAYS = 366;
const NO_SOURCES = { list: 0, search: 0, direct: 0 };

function parseDate(value: string): number | null {
  if (!DATE.test(value)) return null;
  const time = Date.parse(`${value}T00:00:00Z`);
  return Number.isNaN(time) || new Date(time).toISOString().slice(0, 10) !== value ? null : time;
}

function offerStats(offerId: number): OfferStats {
  const data = STATS[String(offerId)];
  return {
    offerId,
    applications: data?.applications ?? 0,
    candidates: data?.candidates ?? 0,
    toReview: data?.toReview ?? 0,
    formViews: data?.formViews ?? { total: 0, bySource: NO_SOURCES },
    applicationsBySource: data?.applicationsBySource ?? NO_SOURCES,
  };
}

/**
 * Kontrakt statystyk (`contracts/consumed/applications/statistics.yaml`) i dzienne wyświetlenia
 * ogłoszenia z usługi ogłoszeń. Liczby dla ogłoszeń 101–108 pochodzą z danych kontrolnych platformy.
 */
export function createStatisticsHandlers(store: MockStore, urls: ServiceUrls) {
  const offersUrl = urls.offers.replace(/\/+$/, "");
  const applicationsUrl = urls.applications.replace(/\/+$/, "");

  const ownOffer = (employerId: number, id: unknown) =>
    store.offers.find((offer) => offer.id === Number(id) && offer.employerId === employerId);

  return [
    http.get(`${applicationsUrl}/employer/stats/offers`, ({ request }) => {
      const demo = demoEmployer(request);
      if (!demo) return unauthorized();
      const items: OfferStatsList["items"] = store.offers
        .filter((offer) => offer.employerId === demo.employerId)
        .map((offer) => offerStats(offer.id))
        .filter((stats) => stats.applications > 0)
        .sort((a, b) => a.offerId - b.offerId)
        .map(({ offerId, candidates, toReview }) => ({ offerId, candidates, toReview }));
      return HttpResponse.json({ items });
    }),

    http.get(`${applicationsUrl}/employer/offers/:offerId/stats`, ({ request, params }) => {
      const demo = demoEmployer(request);
      if (!demo) return unauthorized();
      const offer = ownOffer(demo.employerId, params.offerId);
      return offer ? HttpResponse.json(offerStats(offer.id)) : notFound("Nie znaleziono ogłoszenia.");
    }),

    http.get(`${offersUrl}/employer/offers/:id/views/daily`, ({ request, params }) => {
      const demo = demoEmployer(request);
      if (!demo) return unauthorized();
      const offer = ownOffer(demo.employerId, params.id);
      if (!offer) return notFound("Nie znaleziono ogłoszenia.");

      const query = new URL(request.url).searchParams;
      const fromParam = query.get("from") ?? offer.publishedAt?.slice(0, 10) ?? null;
      const toParam = query.get("to") ?? store.dataDay.toISOString().slice(0, 10);
      if (fromParam === null) {
        return HttpResponse.json({ offerId: offer.id, from: null, to: null, days: [] } satisfies DailyViews);
      }

      const from = parseDate(fromParam);
      const to = parseDate(toParam);
      const errors: Record<string, string[]> = {};
      if (from === null) errors.from = ["Podaj datę w formacie RRRR-MM-DD."];
      if (to === null) errors.to = ["Podaj datę w formacie RRRR-MM-DD."];
      if (from !== null && to !== null && from > to) errors.from = ["Data początkowa nie może być późniejsza niż końcowa."];
      if (from !== null && to !== null && (to - from) / DAY_MS + 1 > MAX_RANGE_DAYS) {
        errors.to = [`Zakres może mieć najwyżej ${MAX_RANGE_DAYS} dni.`];
      }
      if (from === null || to === null || Object.keys(errors).length > 0) return invalid(errors);

      const viewsByDate = new Map(
        Object.entries(STATS[String(offer.id)]?.offerViewsDaily ?? {}).map(([key, views]) => [seedDate(key, store.dataDay), views]),
      );
      const days: DailyViews["days"] = [];
      for (let time = from; time <= to; time += DAY_MS) {
        const date = new Date(time).toISOString().slice(0, 10);
        days.push({ date, views: viewsByDate.get(date) ?? 0 });
      }
      return HttpResponse.json({ offerId: offer.id, from: fromParam, to: toParam, days } satisfies DailyViews);
    }),
  ];
}
