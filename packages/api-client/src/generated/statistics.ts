// Źródło: contracts/consumed/applications/statistics.yaml. Zmiany przez `pnpm --filter @ofertownia/api-client generate`.
export interface paths {
    "/employer/stats/offers": {
        parameters: {
            query?: never;
            header: {
                /**
                 * @description Identyfikator pracodawcy (użytkownik demo, bez logowania).
                 * @example 1
                 */
                "X-Demo-Employer-Id": components["parameters"]["DemoEmployerId"];
                /**
                 * @description Identyfikator osoby pracodawcy (`employerId * 10 + n`).
                 * @example 11
                 */
                "X-Demo-User-Id": components["parameters"]["DemoUserId"];
            };
            path?: never;
            cookie?: never;
        };
        /**
         * Podsumowanie ogłoszeń pracodawcy
         * @description Jedna pozycja na każde ogłoszenie pracodawcy z nagłówka, które ma co najmniej jedną aplikację.
         *     Ogłoszenia bez aplikacji nie występują na liście.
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
            header: {
                /**
                 * @description Identyfikator pracodawcy (użytkownik demo, bez logowania).
                 * @example 1
                 */
                "X-Demo-Employer-Id": components["parameters"]["DemoEmployerId"];
                /**
                 * @description Identyfikator osoby pracodawcy (`employerId * 10 + n`).
                 * @example 11
                 */
                "X-Demo-User-Id": components["parameters"]["DemoUserId"];
            };
            path: {
                /** @description Identyfikator ogłoszenia. */
                offerId: components["parameters"]["OfferId"];
            };
            cookie?: never;
        };
        /**
         * Statystyki jednego ogłoszenia
         * @description Liczby dla jednego ogłoszenia pracodawcy z nagłówka. Ogłoszenie innego pracodawcy albo
         *     nieistniejące: 404, tak samo w obu przypadkach.
         */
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
        /**
         * @description Liczby według źródła, z którego kandydat trafił do ogłoszenia: z listy (`list`), z wyszukiwania
         *     po słowie (`search`) albo z bezpośredniego linku (`direct`). Źródło bez zdarzeń ma wartość 0.
         */
        SourceCounts: {
            /** Format: int32 */
            list: number;
            /** Format: int32 */
            search: number;
            /** Format: int32 */
            direct: number;
        };
        OfferStatsList: {
            items: components["schemas"]["OfferStatsSummary"][];
        };
        OfferStatsSummary: {
            /** Format: int32 */
            offerId: number;
            /**
             * Format: int32
             * @description Liczba różnych kandydatów, którzy aplikowali na ogłoszenie.
             */
            candidates: number;
            /**
             * Format: int32
             * @description Aplikacje, których nikt z firmy jeszcze nie otworzył i które nie są odrzucone.
             */
            toReview: number;
        };
        OfferStats: {
            /** Format: int32 */
            offerId: number;
            /**
             * Format: int32
             * @description Liczba aplikacji. Aplikacja to jedno zgłoszenie; kandydat, który aplikował dwa razy,
             *     to dwie aplikacje.
             */
            applications: number;
            /**
             * Format: int32
             * @description Liczba różnych kandydatów, którzy aplikowali na ogłoszenie.
             */
            candidates: number;
            /**
             * Format: int32
             * @description Aplikacje, których nikt z firmy jeszcze nie otworzył i które nie są odrzucone.
             */
            toReview: number;
            /** @description Wyświetlenia formularza aplikacji tego ogłoszenia. */
            formViews: {
                /** Format: int32 */
                total: number;
                bySource: components["schemas"]["SourceCounts"];
            };
            /** @description Aplikacje według źródła. */
            applicationsBySource: components["schemas"]["SourceCounts"];
        };
        /** @description Błąd w formacie RFC 9457. */
        ProblemDetails: {
            type: string;
            title: string;
            /** Format: int32 */
            status: number;
            detail?: string;
            instance?: string;
            traceId?: string;
        } & {
            [key: string]: unknown;
        };
    };
    responses: {
        /** @description Brak nagłówków użytkownika demo albo nie są liczbami. */
        MissingDemoUser: {
            headers: {
                [name: string]: unknown;
            };
            content: {
                /**
                 * @example {
                 *       "type": "https://tools.ietf.org/html/rfc9110#section-15.5.2",
                 *       "title": "Brak użytkownika demo",
                 *       "status": 401,
                 *       "detail": "Wymagane są nagłówki X-Demo-Employer-Id i X-Demo-User-Id z identyfikatorami liczbowymi."
                 *     }
                 */
                "application/problem+json": components["schemas"]["ProblemDetails"];
            };
        };
        /** @description Ogłoszenie innego pracodawcy albo nieistniejące. */
        NotFound: {
            headers: {
                [name: string]: unknown;
            };
            content: {
                /**
                 * @example {
                 *       "type": "https://tools.ietf.org/html/rfc9110#section-15.5.5",
                 *       "title": "Nie znaleziono",
                 *       "status": 404,
                 *       "detail": "Nie znaleziono ogłoszenia."
                 *     }
                 */
                "application/problem+json": components["schemas"]["ProblemDetails"];
            };
        };
    };
    parameters: {
        /** @description Identyfikator ogłoszenia. */
        OfferId: number;
        /**
         * @description Identyfikator pracodawcy (użytkownik demo, bez logowania).
         * @example 1
         */
        DemoEmployerId: number;
        /**
         * @description Identyfikator osoby pracodawcy (`employerId * 10 + n`).
         * @example 11
         */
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
                /**
                 * @description Identyfikator pracodawcy (użytkownik demo, bez logowania).
                 * @example 1
                 */
                "X-Demo-Employer-Id": components["parameters"]["DemoEmployerId"];
                /**
                 * @description Identyfikator osoby pracodawcy (`employerId * 10 + n`).
                 * @example 11
                 */
                "X-Demo-User-Id": components["parameters"]["DemoUserId"];
            };
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Podsumowanie ogłoszeń. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "items": [
                     *         {
                     *           "offerId": 101,
                     *           "candidates": 42,
                     *           "toReview": 7
                     *         }
                     *       ]
                     *     }
                     */
                    "application/json": components["schemas"]["OfferStatsList"];
                };
            };
            401: components["responses"]["MissingDemoUser"];
        };
    };
    getOfferStats: {
        parameters: {
            query?: never;
            header: {
                /**
                 * @description Identyfikator pracodawcy (użytkownik demo, bez logowania).
                 * @example 1
                 */
                "X-Demo-Employer-Id": components["parameters"]["DemoEmployerId"];
                /**
                 * @description Identyfikator osoby pracodawcy (`employerId * 10 + n`).
                 * @example 11
                 */
                "X-Demo-User-Id": components["parameters"]["DemoUserId"];
            };
            path: {
                /** @description Identyfikator ogłoszenia. */
                offerId: components["parameters"]["OfferId"];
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
                    /**
                     * @example {
                     *       "offerId": 101,
                     *       "applications": 45,
                     *       "candidates": 42,
                     *       "toReview": 7,
                     *       "formViews": {
                     *         "total": 180,
                     *         "bySource": {
                     *           "list": 90,
                     *           "search": 60,
                     *           "direct": 30
                     *         }
                     *       },
                     *       "applicationsBySource": {
                     *         "list": 20,
                     *         "search": 15,
                     *         "direct": 10
                     *       }
                     *     }
                     */
                    "application/json": components["schemas"]["OfferStats"];
                };
            };
            401: components["responses"]["MissingDemoUser"];
            404: components["responses"]["NotFound"];
        };
    };
}
