// Źródło: contracts/consumed/offers/openapi.yaml. Zmiany przez `pnpm --filter @ofertownia/api-client generate`.
export interface paths {
    "/offers": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Lista opublikowanych ogłoszeń
         * @description Tylko ogłoszenia w statusie `published`, od najnowszej publikacji (`publishedAt` malejąco, potem `id`
         *     malejąco). Bez stronicowania.
         */
        get: operations["listPublishedOffers"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/offers/{id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Szczegóły ogłoszenia
         * @description Dostępne dla ogłoszeń opublikowanych i wygasłych (wygasłe są nadal osiągalne z bezpośredniego linku).
         *     Szkic, ogłoszenie archiwalne lub nieistniejące: 404.
         */
        get: operations["getOffer"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/offers/{id}/views": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Zapis wyświetlenia ogłoszenia
         * @description Dozwolone dla ogłoszeń opublikowanych i wygasłych.
         */
        post: operations["recordOfferView"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/employer/offers": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Ogłoszenia pracodawcy
         * @description Ogłoszenia pracodawcy z nagłówka, sortowane po `coalesce(publishedAt, createdAt)` malejąco.
         */
        get: operations["listEmployerOffers"];
        put?: never;
        /** Nowe ogłoszenie (szkic) */
        post: operations["createOffer"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/employer/offers/{id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Ogłoszenie pracodawcy
         * @description Ogłoszenie innego pracodawcy jest zgłaszane jako 404, tak jak nieistniejące.
         */
        get: operations["getEmployerOffer"];
        /**
         * Zmiana treści ogłoszenia
         * @description Dozwolona dla statusów `draft` i `published`. Wygasłe i archiwalne: 409.
         */
        put: operations["updateOffer"];
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/employer/offers/{id}/publish": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Publikacja szkicu
         * @description Tylko ze statusu `draft`. Ustawia `publishedAt` na teraz i `expiresAt` na 30 dni później,
         *     publikuje zdarzenie `OfferPublished`. Inny status: 409.
         */
        post: operations["publishOffer"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/employer/offers/{id}/archive": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Archiwizacja ogłoszenia
         * @description Ze statusu `published` lub `expired`. Szkic i ogłoszenie już archiwalne: 409.
         */
        post: operations["archiveOffer"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/employer/offers/{id}/views/daily": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Dzienne wyświetlenia ogłoszenia
         * @description Każdy dzień zakresu (także z zerem), rosnąco. `from` domyślnie to dzień publikacji (UTC),
         *     `to` domyślnie dzisiaj (UTC). Szkic bez `from`: `from` i `to` równe `null`, pusta lista dni.
         *     `from` późniejsze niż `to` albo zakres dłuższy niż 366 dni: 400.
         */
        get: operations["getOfferDailyViews"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/employer/profile": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Pracodawca i osoba z nagłówków */
        get: operations["getEmployerProfile"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/internal/offers/{id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Ogłoszenie dla innych usług
         * @description Dowolny status. `acceptsApplications` jest prawdą tylko dla statusu `published`.
         */
        get: operations["getInternalOffer"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/internal/employers": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Pracodawcy i ich użytkownicy */
        get: operations["listEmployers"];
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
        /** @enum {string} */
        OfferStatus: "draft" | "published" | "expired" | "archived";
        /** @enum {string} */
        OfferCategory: "it" | "sprzedaz" | "obsluga-klienta" | "logistyka" | "finanse" | "marketing" | "administracja";
        /**
         * @description Skąd kandydat trafił do ogłoszenia.
         * @enum {string}
         */
        ViewSource: "list" | "search" | "direct";
        ViewInput: {
            source: components["schemas"]["ViewSource"];
        };
        OfferListItem: {
            id: number;
            title: string;
            employerId: number;
            employerName: string;
            city: string;
            category: components["schemas"]["OfferCategory"];
            salaryMin: number | null;
            salaryMax: number | null;
            /** Format: date-time */
            publishedAt: string;
            /** Format: date-time */
            expiresAt: string;
        };
        OfferDetails: components["schemas"]["OfferListItem"] & {
            description: string;
            status: components["schemas"]["OfferStatus"];
        };
        EmployerOffer: {
            id: number;
            title: string;
            city: string;
            category: components["schemas"]["OfferCategory"];
            salaryMin: number | null;
            salaryMax: number | null;
            status: components["schemas"]["OfferStatus"];
            /** Format: date-time */
            createdAt: string;
            /** Format: date-time */
            publishedAt: string | null;
            /** Format: date-time */
            expiresAt: string | null;
            /** Format: date-time */
            archivedAt: string | null;
        };
        EmployerOfferDetails: components["schemas"]["EmployerOffer"] & {
            description: string;
        };
        OfferInput: {
            title: string;
            description: string;
            city: string;
            category: components["schemas"]["OfferCategory"];
            salaryMin?: number | null;
            /** @description Nie mniejsze niż `salaryMin`. */
            salaryMax?: number | null;
        };
        DailyViews: {
            offerId: number;
            /** Format: date */
            from: string | null;
            /** Format: date */
            to: string | null;
            days: {
                /** Format: date */
                date: string;
                views: number;
            }[];
        };
        EmployerProfile: {
            employerId: number;
            employerName: string;
            userId: number;
            userDisplayName: string;
        };
        InternalOffer: {
            id: number;
            title: string;
            employerId: number;
            employerName: string;
            employerContactEmail: string;
            city: string;
            category: components["schemas"]["OfferCategory"];
            status: components["schemas"]["OfferStatus"];
            /** Format: date-time */
            publishedAt: string | null;
            /** Format: date-time */
            expiresAt: string | null;
            acceptsApplications: boolean;
        };
        EmployerWithUsers: {
            id: number;
            name: string;
            users: {
                id: number;
                displayName: string;
            }[];
        };
        /** @description Błąd w formacie RFC 9457. */
        ProblemDetails: {
            type?: string;
            title?: string;
            status?: number;
            detail?: string;
            instance?: string;
        };
        ValidationProblemDetails: components["schemas"]["ProblemDetails"] & {
            /** @description Komunikaty błędów według pola (nazwy pól w camelCase). */
            errors: {
                [key: string]: string[];
            };
        };
    };
    responses: {
        /** @description Nieprawidłowe dane. */
        ValidationError: {
            headers: {
                [name: string]: unknown;
            };
            content: {
                "application/problem+json": components["schemas"]["ValidationProblemDetails"];
            };
        };
        /** @description Brak użytkownika demo. */
        Unauthorized: {
            headers: {
                [name: string]: unknown;
            };
            content: {
                "application/problem+json": components["schemas"]["ProblemDetails"];
            };
        };
        /** @description Nie znaleziono. */
        NotFound: {
            headers: {
                [name: string]: unknown;
            };
            content: {
                "application/problem+json": components["schemas"]["ProblemDetails"];
            };
        };
        /** @description Operacja niedozwolona w obecnym stanie. */
        Conflict: {
            headers: {
                [name: string]: unknown;
            };
            content: {
                "application/problem+json": components["schemas"]["ProblemDetails"];
            };
        };
    };
    parameters: {
        OfferId: number;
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
    listPublishedOffers: {
        parameters: {
            query?: {
                /** @description Fragment tytułu lub opisu, bez rozróżniania wielkości liter. */
                q?: string;
                /** @description Miasto, dokładne dopasowanie bez rozróżniania wielkości liter. */
                city?: string;
                /** @description Kod kategorii. */
                category?: components["schemas"]["OfferCategory"];
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Lista ogłoszeń. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        items: components["schemas"]["OfferListItem"][];
                    };
                };
            };
            400: components["responses"]["ValidationError"];
        };
    };
    getOffer: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                id: components["parameters"]["OfferId"];
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Ogłoszenie. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["OfferDetails"];
                };
            };
            404: components["responses"]["NotFound"];
        };
    };
    recordOfferView: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                id: components["parameters"]["OfferId"];
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["ViewInput"];
            };
        };
        responses: {
            /** @description Wyświetlenie zapisane. */
            204: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            400: components["responses"]["ValidationError"];
            404: components["responses"]["NotFound"];
        };
    };
    listEmployerOffers: {
        parameters: {
            query?: {
                /** @description Filtr statusu. Brak parametru oznacza wszystkie statusy. */
                status?: components["schemas"]["OfferStatus"];
            };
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
            /** @description Lista ogłoszeń pracodawcy. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        items: components["schemas"]["EmployerOffer"][];
                    };
                };
            };
            400: components["responses"]["ValidationError"];
            401: components["responses"]["Unauthorized"];
        };
    };
    createOffer: {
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
        requestBody: {
            content: {
                "application/json": components["schemas"]["OfferInput"];
            };
        };
        responses: {
            /** @description Utworzony szkic ogłoszenia. */
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["EmployerOfferDetails"];
                };
            };
            400: components["responses"]["ValidationError"];
            401: components["responses"]["Unauthorized"];
        };
    };
    getEmployerOffer: {
        parameters: {
            query?: never;
            header: {
                /** @description Identyfikator pracodawcy demo. */
                "X-Demo-Employer-Id": components["parameters"]["DemoEmployerId"];
                /** @description Identyfikator użytkownika pracodawcy demo. */
                "X-Demo-User-Id": components["parameters"]["DemoUserId"];
            };
            path: {
                id: components["parameters"]["OfferId"];
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Ogłoszenie. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["EmployerOfferDetails"];
                };
            };
            401: components["responses"]["Unauthorized"];
            404: components["responses"]["NotFound"];
        };
    };
    updateOffer: {
        parameters: {
            query?: never;
            header: {
                /** @description Identyfikator pracodawcy demo. */
                "X-Demo-Employer-Id": components["parameters"]["DemoEmployerId"];
                /** @description Identyfikator użytkownika pracodawcy demo. */
                "X-Demo-User-Id": components["parameters"]["DemoUserId"];
            };
            path: {
                id: components["parameters"]["OfferId"];
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["OfferInput"];
            };
        };
        responses: {
            /** @description Zmienione ogłoszenie. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["EmployerOfferDetails"];
                };
            };
            400: components["responses"]["ValidationError"];
            401: components["responses"]["Unauthorized"];
            404: components["responses"]["NotFound"];
            409: components["responses"]["Conflict"];
        };
    };
    publishOffer: {
        parameters: {
            query?: never;
            header: {
                /** @description Identyfikator pracodawcy demo. */
                "X-Demo-Employer-Id": components["parameters"]["DemoEmployerId"];
                /** @description Identyfikator użytkownika pracodawcy demo. */
                "X-Demo-User-Id": components["parameters"]["DemoUserId"];
            };
            path: {
                id: components["parameters"]["OfferId"];
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Opublikowane ogłoszenie. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["EmployerOfferDetails"];
                };
            };
            401: components["responses"]["Unauthorized"];
            404: components["responses"]["NotFound"];
            409: components["responses"]["Conflict"];
        };
    };
    archiveOffer: {
        parameters: {
            query?: never;
            header: {
                /** @description Identyfikator pracodawcy demo. */
                "X-Demo-Employer-Id": components["parameters"]["DemoEmployerId"];
                /** @description Identyfikator użytkownika pracodawcy demo. */
                "X-Demo-User-Id": components["parameters"]["DemoUserId"];
            };
            path: {
                id: components["parameters"]["OfferId"];
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Zarchiwizowane ogłoszenie. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["EmployerOfferDetails"];
                };
            };
            401: components["responses"]["Unauthorized"];
            404: components["responses"]["NotFound"];
            409: components["responses"]["Conflict"];
        };
    };
    getOfferDailyViews: {
        parameters: {
            query?: {
                from?: string;
                to?: string;
            };
            header: {
                /** @description Identyfikator pracodawcy demo. */
                "X-Demo-Employer-Id": components["parameters"]["DemoEmployerId"];
                /** @description Identyfikator użytkownika pracodawcy demo. */
                "X-Demo-User-Id": components["parameters"]["DemoUserId"];
            };
            path: {
                id: components["parameters"]["OfferId"];
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Wyświetlenia dzień po dniu. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["DailyViews"];
                };
            };
            400: components["responses"]["ValidationError"];
            401: components["responses"]["Unauthorized"];
            404: components["responses"]["NotFound"];
        };
    };
    getEmployerProfile: {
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
            /** @description Dane pracodawcy i osoby. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["EmployerProfile"];
                };
            };
            401: components["responses"]["Unauthorized"];
            404: components["responses"]["NotFound"];
        };
    };
    getInternalOffer: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                id: components["parameters"]["OfferId"];
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Ogłoszenie. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["InternalOffer"];
                };
            };
            404: components["responses"]["NotFound"];
        };
    };
    listEmployers: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Lista pracodawców. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        items: components["schemas"]["EmployerWithUsers"][];
                    };
                };
            };
        };
    };
}
