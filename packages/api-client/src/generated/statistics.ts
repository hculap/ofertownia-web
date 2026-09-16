// Źródło: contracts/consumed/applications/statistics.yaml. Zmiany przez `pnpm --filter @ofertownia/api-client generate`.
export interface paths {
    "/employer/stats/offers": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Podsumowanie ogłoszeń pracodawcy
         * @description Tylko ogłoszenia pracodawcy z nagłówka, które mają co najmniej jedną aplikację.
         */
        get: operations["listOfferStats"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/employer/offers/{offerId}/stats": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Statystyki jednego ogłoszenia */
        get: operations["getOfferStats"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
}
export type webhooks = Record<string, never>;
export interface components {
    schemas: {
        /** @description Liczby według źródła, z którego kandydat trafił do ogłoszenia lub formularza. */
        SourceCounts: {
            list: number;
            search: number;
            direct: number;
        };
        OfferStatsSummary: {
            offerId: number;
            /** @description Liczba różnych kandydatów, którzy aplikowali na ogłoszenie. */
            candidates: number;
            /** @description Aplikacje, których nikt z firmy jeszcze nie otworzył i które nie są odrzucone. */
            toReview: number;
        };
        OfferStats: {
            offerId: number;
            /** @description Liczba aplikacji. Aplikacja to jedno zgłoszenie; ten sam kandydat może aplikować kilka razy. */
            applications: number;
            /** @description Liczba różnych kandydatów, którzy aplikowali na ogłoszenie. */
            candidates: number;
            /** @description Aplikacje, których nikt z firmy jeszcze nie otworzył i które nie są odrzucone. */
            toReview: number;
            /** @description Wyświetlenia formularza aplikacji. */
            formViews: {
                total: number;
                bySource: components["schemas"]["SourceCounts"];
            };
            applicationsBySource: components["schemas"]["SourceCounts"];
        };
        /** @description Błąd w formacie RFC 9457. */
        ProblemDetails: {
            type?: string;
            title?: string;
            status?: number;
            detail?: string;
            instance?: string;
        };
    };
    responses: {
        /** @description Brak użytkownika demo. */
        Unauthorized: {
            headers: {
                [name: string]: unknown;
            };
            content: {
                "application/problem+json": components["schemas"]["ProblemDetails"];
            };
        };
        /** @description Ogłoszenie innego pracodawcy albo nieistniejące. */
        NotFound: {
            headers: {
                [name: string]: unknown;
            };
            content: {
                "application/problem+json": components["schemas"]["ProblemDetails"];
            };
        };
    };
    parameters: {
        /** @description Identyfikator pracodawcy demo. */
        DemoEmployerId: number;
        /** @description Identyfikator użytkownika pracodawcy demo. */
        DemoUserId: number;
    };
    requestBodies: never;
    headers: never;
    pathItems: never;
}
export type $defs = Record<string, never>;
export interface operations {
    listOfferStats: {
        parameters: {
            query?: never;
            header: {
                /** @description Identyfikator pracodawcy demo. */
                "X-Demo-Employer-Id": components["parameters"]["DemoEmployerId"];
                /** @description Identyfikator użytkownika pracodawcy demo. */
                "X-Demo-User-Id": components["parameters"]["DemoUserId"];
            };
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Podsumowanie dla każdego ogłoszenia. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        items: components["schemas"]["OfferStatsSummary"][];
                    };
                };
            };
            401: components["responses"]["Unauthorized"];
        };
    };
    getOfferStats: {
        parameters: {
            query?: never;
            header: {
                /** @description Identyfikator pracodawcy demo. */
                "X-Demo-Employer-Id": components["parameters"]["DemoEmployerId"];
                /** @description Identyfikator użytkownika pracodawcy demo. */
                "X-Demo-User-Id": components["parameters"]["DemoUserId"];
            };
            path: {
                offerId: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Statystyki ogłoszenia. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["OfferStats"];
                };
            };
            401: components["responses"]["Unauthorized"];
            404: components["responses"]["NotFound"];
        };
    };
}
