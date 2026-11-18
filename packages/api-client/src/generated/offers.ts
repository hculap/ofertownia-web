// Źródło: contracts/consumed/offers/openapi.yaml. Zmiany przez `pnpm --filter @ofertownia/api-client generate`.
export interface paths {
    "/health": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Stan usługi
         * @description 200, gdy baza danych odpowiada, w przeciwnym razie 503.
         */
        get: operations["getHealth"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/offers": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Lista opublikowanych ogłoszeń
         * @description Tylko ogłoszenia w statusie `published`, od najnowszej publikacji
         *     (`publishedAt` malejąco, przy równych datach `id` malejąco). Bez stronicowania.
         *     Puste parametry są ignorowane.
         */
        get: operations["listOffers"];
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
         * @description Zwraca ogłoszenia opublikowane i wygasłe (wygasłe nadal otwierają się z bezpośredniego linku;
         *     aplikacja kandydata pokazuje, że nie przyjmują już aplikacji). Szkic, ogłoszenie archiwalne
         *     albo nieistniejące: 404.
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
         * @description Zapisuje jedno wyświetlenie z czasem serwera i źródłem, z którego kandydat trafił do ogłoszenia.
         *     Dozwolone dla ogłoszeń opublikowanych i wygasłych, dla pozostałych 404.
         */
        post: operations["recordOfferView"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/employer/profile": {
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
         * Profil zalogowanej osoby pracodawcy
         * @description 404, gdy para identyfikatorów z nagłówków nie wskazuje istniejącej osoby tego pracodawcy.
         */
        get: operations["getEmployerProfile"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/employer/offers": {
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
         * Ogłoszenia pracodawcy
         * @description Ogłoszenia pracodawcy z nagłówka w dowolnym statusie albo w wybranym statusie,
         *     posortowane po `coalesce(publishedAt, createdAt)` malejąco.
         */
        get: operations["listEmployerOffers"];
        put?: never;
        /** Nowe ogłoszenie (szkic) */
        post: operations["createEmployerOffer"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/employer/offers/{id}": {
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
                id: components["parameters"]["OfferId"];
            };
            cookie?: never;
        };
        /** Ogłoszenie pracodawcy z opisem */
        get: operations["getEmployerOffer"];
        /**
         * Edycja ogłoszenia
         * @description Zmienia treść ogłoszenia w statusie `draft` albo `published`. Daty publikacji i wygaśnięcia
         *     się nie zmieniają. Ogłoszenie wygasłe albo archiwalne: 409.
         */
        put: operations["updateEmployerOffer"];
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
                id: components["parameters"]["OfferId"];
            };
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Publikacja szkicu
         * @description Tylko ze statusu `draft` (inaczej 409). Ustawia `publishedAt` na teraz i `expiresAt` na
         *     teraz + 30 dni, a potem publikuje zdarzenie `OfferPublished` (patrz `events.yaml`).
         */
        post: operations["publishEmployerOffer"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/employer/offers/{id}/archive": {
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
                id: components["parameters"]["OfferId"];
            };
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Archiwizacja ogłoszenia
         * @description Ze statusu `published` albo `expired`; ustawia `archivedAt`. Szkic i ogłoszenie archiwalne dają 409.
         */
        post: operations["archiveEmployerOffer"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/employer/offers/{id}/views/daily": {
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
                id: components["parameters"]["OfferId"];
            };
            cookie?: never;
        };
        /**
         * Dzienne wyświetlenia ogłoszenia
         * @description Liczba wyświetleń ogłoszenia pracodawcy z nagłówka w kolejnych dniach (daty w UTC), rosnąco.
         *     Zwraca każdy dzień z zakresu, także dni bez wyświetleń (`views: 0`).
         *     - `from` domyślnie: dzień publikacji (data UTC z `publishedAt`).
         *     - `to` domyślnie: dzisiaj (UTC).
         *     - Szkic, który nigdy nie był opublikowany, bez `from`: 200 z `from: null`, `to: null`, `days: []`.
         *     - `from` późniejsze niż `to` albo zakres dłuższy niż 366 dni: 400 (błąd przy polu `from`).
         *     - Ogłoszenie innego pracodawcy: 404.
         */
        get: operations["getEmployerOfferDailyViews"];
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
         * Ogłoszenie w dowolnym statusie
         * @description Dla innych usług (np. sprawdzenie właściciela ogłoszenia, przyjmowanie aplikacji, powiadomienia).
         *     `acceptsApplications` jest `true` tylko dla statusu `published`.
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
        /**
         * Pracodawcy i osoby pracodawców
         * @description Lista do przełącznika użytkownika demo w panelu pracodawcy, posortowana po `id`.
         */
        get: operations["listInternalEmployers"];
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
         * @description Status ogłoszenia.
         * @enum {string}
         */
        OfferStatus: "draft" | "published" | "expired" | "archived";
        /**
         * @description Kod kategorii ogłoszenia.
         * @enum {string}
         */
        OfferCategory: "it" | "sprzedaz" | "obsluga-klienta" | "logistyka" | "finanse" | "marketing" | "administracja";
        /**
         * @description Skąd kandydat trafił do ogłoszenia (z listy, z wyszukiwania po słowie albo z bezpośredniego linku).
         * @enum {string}
         */
        ViewSource: "list" | "search" | "direct";
        Health: {
            /** @enum {string} */
            status: "ok" | "unavailable";
        };
        OfferListResponse: {
            items: components["schemas"]["OfferListItem"][];
        };
        OfferListItem: {
            /** Format: int32 */
            id: number;
            title: string;
            /** Format: int32 */
            employerId: number;
            employerName: string;
            city: string;
            category: components["schemas"]["OfferCategory"];
            /** Format: int32 */
            salaryMin: number | null;
            /** Format: int32 */
            salaryMax: number | null;
            /** Format: date-time */
            publishedAt: string;
            /** Format: date-time */
            expiresAt: string;
        };
        OfferDetails: {
            /** Format: int32 */
            id: number;
            title: string;
            /** Format: int32 */
            employerId: number;
            employerName: string;
            city: string;
            category: components["schemas"]["OfferCategory"];
            /** Format: int32 */
            salaryMin: number | null;
            /** Format: int32 */
            salaryMax: number | null;
            /** Format: date-time */
            publishedAt: string;
            /** Format: date-time */
            expiresAt: string;
            description: string;
            /** @description `published` albo `expired`. */
            status: components["schemas"]["OfferStatus"];
        };
        RecordViewRequest: {
            source: components["schemas"]["ViewSource"];
        };
        /**
         * @description Treść ogłoszenia przy tworzeniu i edycji.
         * @example {
         *       "title": "Programista .NET",
         *       "description": "Szukamy osoby do zespołu produktowego.",
         *       "city": "Warszawa",
         *       "category": "it",
         *       "salaryMin": 9000,
         *       "salaryMax": 12000
         *     }
         */
        OfferRequest: {
            title: string;
            description: string;
            city: string;
            category: components["schemas"]["OfferCategory"];
            /** Format: int32 */
            salaryMin?: number | null;
            /**
             * Format: int32
             * @description Nie mniejsze niż `salaryMin`.
             */
            salaryMax?: number | null;
        };
        EmployerOfferListResponse: {
            items: components["schemas"]["EmployerOfferItem"][];
        };
        EmployerOfferItem: {
            /** Format: int32 */
            id: number;
            title: string;
            city: string;
            category: components["schemas"]["OfferCategory"];
            /** Format: int32 */
            salaryMin: number | null;
            /** Format: int32 */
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
        EmployerOfferDetails: {
            /** Format: int32 */
            id: number;
            title: string;
            city: string;
            category: components["schemas"]["OfferCategory"];
            /** Format: int32 */
            salaryMin: number | null;
            /** Format: int32 */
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
            description: string;
        };
        DailyViewsResponse: {
            /** Format: int32 */
            offerId: number;
            /** Format: date */
            from: string | null;
            /** Format: date */
            to: string | null;
            days: components["schemas"]["DailyViewsDay"][];
        };
        DailyViewsDay: {
            /** Format: date */
            date: string;
            /** Format: int32 */
            views: number;
        };
        EmployerProfile: {
            /** Format: int32 */
            employerId: number;
            employerName: string;
            /** Format: int32 */
            userId: number;
            userDisplayName: string;
        };
        InternalOffer: {
            /** Format: int32 */
            id: number;
            title: string;
            /** Format: int32 */
            employerId: number;
            employerName: string;
            /** Format: email */
            employerContactEmail: string;
            city: string;
            category: components["schemas"]["OfferCategory"];
            status: components["schemas"]["OfferStatus"];
            /** Format: date-time */
            publishedAt: string | null;
            /** Format: date-time */
            expiresAt: string | null;
            /** @description `true` tylko dla statusu `published`. */
            acceptsApplications: boolean;
        };
        InternalEmployersResponse: {
            items: components["schemas"]["InternalEmployer"][];
        };
        InternalEmployer: {
            /** Format: int32 */
            id: number;
            name: string;
            users: components["schemas"]["InternalEmployerUser"][];
        };
        InternalEmployerUser: {
            /** Format: int32 */
            id: number;
            displayName: string;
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
        ValidationProblemDetails: components["schemas"]["ProblemDetails"] & {
            /** @description Komunikaty po polsku dla pól w camelCase. */
            errors: {
                [key: string]: string[];
            };
        };
    };
    responses: {
        /** @description Nieprawidłowe dane. Komunikaty po polsku, pogrupowane po nazwie pola. */
        ValidationProblem: {
            headers: {
                [name: string]: unknown;
            };
            content: {
                /**
                 * @example {
                 *       "type": "https://tools.ietf.org/html/rfc9110#section-15.5.1",
                 *       "title": "Nieprawidłowe dane",
                 *       "status": 400,
                 *       "errors": {
                 *         "title": [
                 *           "Tytuł musi mieć od 5 do 120 znaków."
                 *         ]
                 *       }
                 *     }
                 */
                "application/problem+json": components["schemas"]["ValidationProblemDetails"];
            };
        };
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
        /** @description Nie znaleziono (także zasób innego pracodawcy). */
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
        /** @description Operacja niedozwolona w obecnym statusie ogłoszenia. */
        Conflict: {
            headers: {
                [name: string]: unknown;
            };
            content: {
                /**
                 * @example {
                 *       "type": "https://tools.ietf.org/html/rfc9110#section-15.5.10",
                 *       "title": "Konflikt",
                 *       "status": 409,
                 *       "detail": "Ogłoszenie w tym statusie nie może zostać opublikowane."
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
    getHealth: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Usługa i baza działają. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "status": "ok"
                     *     }
                     */
                    "application/json": components["schemas"]["Health"];
                };
            };
            /** @description Baza danych nie odpowiada. */
            503: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "status": "unavailable"
                     *     }
                     */
                    "application/json": components["schemas"]["Health"];
                };
            };
        };
    };
    listOffers: {
        parameters: {
            query?: {
                /** @description Fragment tytułu albo opisu, bez rozróżniania wielkości liter. */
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
                    "application/json": components["schemas"]["OfferListResponse"];
                };
            };
            400: components["responses"]["ValidationProblem"];
        };
    };
    getOffer: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Identyfikator ogłoszenia. */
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
                /** @description Identyfikator ogłoszenia. */
                id: components["parameters"]["OfferId"];
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                /**
                 * @example {
                 *       "source": "list"
                 *     }
                 */
                "application/json": components["schemas"]["RecordViewRequest"];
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
            400: components["responses"]["ValidationProblem"];
            404: components["responses"]["NotFound"];
        };
    };
    getEmployerProfile: {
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
            /** @description Profil. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["EmployerProfile"];
                };
            };
            401: components["responses"]["MissingDemoUser"];
            404: components["responses"]["NotFound"];
        };
    };
    listEmployerOffers: {
        parameters: {
            query?: {
                status?: components["schemas"]["OfferStatus"];
            };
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
            /** @description Lista ogłoszeń pracodawcy. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["EmployerOfferListResponse"];
                };
            };
            400: components["responses"]["ValidationProblem"];
            401: components["responses"]["MissingDemoUser"];
        };
    };
    createEmployerOffer: {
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
        requestBody: {
            content: {
                "application/json": components["schemas"]["OfferRequest"];
            };
        };
        responses: {
            /** @description Utworzone ogłoszenie w statusie `draft`. */
            201: {
                headers: {
                    /** @description Adres ogłoszenia, np. `/employer/offers/1001`. */
                    Location?: string;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["EmployerOfferDetails"];
                };
            };
            400: components["responses"]["ValidationProblem"];
            401: components["responses"]["MissingDemoUser"];
        };
    };
    getEmployerOffer: {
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
            401: components["responses"]["MissingDemoUser"];
            404: components["responses"]["NotFound"];
        };
    };
    updateEmployerOffer: {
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
                id: components["parameters"]["OfferId"];
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["OfferRequest"];
            };
        };
        responses: {
            /** @description Ogłoszenie po zmianie. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["EmployerOfferDetails"];
                };
            };
            400: components["responses"]["ValidationProblem"];
            401: components["responses"]["MissingDemoUser"];
            404: components["responses"]["NotFound"];
            409: components["responses"]["Conflict"];
        };
    };
    publishEmployerOffer: {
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
            401: components["responses"]["MissingDemoUser"];
            404: components["responses"]["NotFound"];
            409: components["responses"]["Conflict"];
        };
    };
    archiveEmployerOffer: {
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
            401: components["responses"]["MissingDemoUser"];
            404: components["responses"]["NotFound"];
            409: components["responses"]["Conflict"];
        };
    };
    getEmployerOfferDailyViews: {
        parameters: {
            query?: {
                /** @description Pierwszy dzień zakresu (`yyyy-MM-dd`). */
                from?: string;
                /** @description Ostatni dzień zakresu (`yyyy-MM-dd`), włącznie. */
                to?: string;
            };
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
                    /**
                     * @example {
                     *       "offerId": 101,
                     *       "from": "2026-11-16",
                     *       "to": "2026-11-18",
                     *       "days": [
                     *         {
                     *           "date": "2026-11-16",
                     *           "views": 12
                     *         },
                     *         {
                     *           "date": "2026-11-17",
                     *           "views": 0
                     *         },
                     *         {
                     *           "date": "2026-11-18",
                     *           "views": 7
                     *         }
                     *       ]
                     *     }
                     */
                    "application/json": components["schemas"]["DailyViewsResponse"];
                };
            };
            400: components["responses"]["ValidationProblem"];
            401: components["responses"]["MissingDemoUser"];
            404: components["responses"]["NotFound"];
        };
    };
    getInternalOffer: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Identyfikator ogłoszenia. */
                id: components["parameters"]["OfferId"];
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Ogłoszenie z danymi pracodawcy. */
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
    listInternalEmployers: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Pracodawcy z osobami. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["InternalEmployersResponse"];
                };
            };
        };
    };
}
