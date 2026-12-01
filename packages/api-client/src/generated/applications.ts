// Źródło: contracts/consumed/applications/openapi.yaml. Zmiany przez `pnpm --filter @ofertownia/api-client generate`.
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
    "/offers/{offerId}/form-views": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Zapis wyświetlenia formularza aplikacji
         * @description Zapisuje jedno otwarcie formularza aplikacji z czasem serwera i źródłem, z którego kandydat trafił
         *     do ogłoszenia. Nagłówek kandydata nie jest wymagany; jeśli jest i zawiera liczbę, zapisujemy
         *     identyfikator kandydata.
         */
        post: operations["recordFormView"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/applications": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Złożenie aplikacji
         * @description - `consentCurrentRecruitment` musi być `true`, inaczej 400 z komunikatem
         *       „Zgoda na udział w rekrutacji jest wymagana.”
         *     - List motywacyjny może być pusty, najwyżej 4000 znaków.
         *     - Usługa sprawdza ogłoszenie w usłudze ogłoszeń (`GET /internal/offers/{id}`): nieistniejące daje 404,
         *       ogłoszenie, które nie przyjmuje aplikacji (status inny niż `published`), daje 409.
         *     - Aplikacja dostaje etap `new` i identyfikator pracodawcy z ogłoszenia. Po zapisie usługa publikuje
         *       zdarzenie `ApplicationSubmitted` (patrz `events.yaml`).
         *     - Kandydat może aplikować na to samo ogłoszenie więcej niż raz; każde zgłoszenie to osobna aplikacja.
         */
        post: operations["submitApplication"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/candidate/applications": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Aplikacje kandydata
         * @description Aplikacje kandydata z nagłówka, od najnowszej (`submittedAt` malejąco).
         */
        get: operations["listCandidateApplications"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/employer/offers/{offerId}/applications": {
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
         * Aplikacje na ogłoszenie pracodawcy
         * @description - Właściciela ogłoszenia usługa sprawdza w usłudze ogłoszeń (`GET /internal/offers/{id}`).
         *       Ogłoszenie innego pracodawcy albo nieistniejące: 404 „Nie znaleziono ogłoszenia.”
         *     - Podsumowania kandydatów pobiera zbiorczo (`POST /internal/candidates/summaries` w usłudze
         *       kandydatów): jedno wywołanie na każde 500 różnych kandydatów, bo tyle usługa kandydatów
         *       przyjmuje naraz. Zwykle wystarcza jedno wywołanie dla całej listy.
         *     - Aplikacje od najnowszej (`submittedAt` malejąco). Bez stronicowania.
         */
        get: operations["listOfferApplications"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/employer/applications/{id}": {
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
                /** @description Identyfikator aplikacji. */
                id: components["parameters"]["ApplicationId"];
            };
            cookie?: never;
        };
        /**
         * Szczegóły aplikacji
         * @description Aplikacja z listem motywacyjnym, podsumowaniem kandydata (jedno wywołanie
         *     `GET /internal/candidates/{id}/summary`) i historią etapów od najstarszej zmiany.
         *     Aplikacja innego pracodawcy: 404.
         */
        get: operations["getApplication"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/employer/applications/{id}/viewed": {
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
                /** @description Identyfikator aplikacji. */
                id: components["parameters"]["ApplicationId"];
            };
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Oznaczenie aplikacji jako otwartej
         * @description Ustawia `viewedAt` na teraz, jeśli aplikacja nie była jeszcze otwarta. Kolejne wywołania nie zmieniają
         *     pierwszej daty otwarcia. Aplikacja innego pracodawcy: 404.
         */
        post: operations["markApplicationViewed"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/employer/applications/{id}/stage": {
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
                /** @description Identyfikator aplikacji. */
                id: components["parameters"]["ApplicationId"];
            };
            cookie?: never;
        };
        get?: never;
        /**
         * Zmiana etapu aplikacji
         * @description - Etap taki sam jak obecny: 200 z `changed: false`, bez wpisu w historii i bez zdarzenia.
         *     - Inny etap: zmiana etapu, wpis w historii z identyfikatorem osoby z nagłówka `X-Demo-User-Id`
         *       i zdarzenie `ApplicationStageChanged` z etapem przed zmianą i po niej (patrz `events.yaml`);
         *       200 z `changed: true`.
         *     - Odrzucenie aplikacji to zmiana etapu na `rejected`.
         *     - Nieznany etap: 400. Aplikacja innego pracodawcy: 404.
         */
        put: operations["changeApplicationStage"];
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/employer/applications/{id}/rating": {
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
                /** @description Identyfikator aplikacji. */
                id: components["parameters"]["ApplicationId"];
            };
            cookie?: never;
        };
        get?: never;
        /**
         * Ocena aplikacji
         * @description Ocena od 1 do 5; inna wartość albo jej brak daje 400. Aplikacja innego pracodawcy: 404.
         */
        put: operations["rateApplication"];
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
         * @description Etap rekrutacji.
         * @enum {string}
         */
        Stage: "new" | "in_review" | "interview" | "offer" | "hired" | "rejected";
        /**
         * @description Skąd kandydat trafił do ogłoszenia (z listy, z wyszukiwania po słowie albo z bezpośredniego linku).
         * @enum {string}
         */
        Source: "list" | "search" | "direct";
        Health: {
            /** @enum {string} */
            status: "ok" | "unavailable";
        };
        FormViewInput: {
            source: components["schemas"]["Source"];
        };
        /**
         * @example {
         *       "offerId": 101,
         *       "source": "list",
         *       "coverLetter": "Dzień dobry, przesyłam zgłoszenie na stanowisko Programista .NET.",
         *       "consentCurrentRecruitment": true
         *     }
         */
        ApplicationInput: {
            /** Format: int32 */
            offerId: number;
            source: components["schemas"]["Source"];
            /** @description List motywacyjny, może być pusty. */
            coverLetter: string;
            /** @description Zgoda na udział w tej rekrutacji. Musi być `true`. */
            consentCurrentRecruitment: boolean;
        };
        SubmittedApplication: {
            /** Format: int32 */
            id: number;
            /** Format: int32 */
            offerId: number;
            stage: components["schemas"]["Stage"];
            /** Format: date-time */
            submittedAt: string;
        };
        CandidateApplicationList: {
            items: components["schemas"]["CandidateApplication"][];
        };
        CandidateApplication: {
            /** Format: int32 */
            id: number;
            /** Format: int32 */
            offerId: number;
            stage: components["schemas"]["Stage"];
            /** Format: date-time */
            submittedAt: string;
            /**
             * Format: date-time
             * @description Ostatnia zmiana aplikacji (złożenie, otwarcie przez pracodawcę, etap albo ocena).
             */
            updatedAt: string;
        };
        /**
         * @description Podsumowanie kandydata z usługi kandydatów. Profil zanonimizowany ma `displayName`
         *     „Kandydat zanonimizowany” i `city: null`. Gdy usługa kandydatów nie zna kandydata,
         *     `displayName` to „Kandydat <id>”, `city` jest `null`, a `anonymized` `false`.
         */
        CandidateSummary: {
            /** Format: int32 */
            id: number;
            displayName: string;
            city: string | null;
            anonymized: boolean;
        };
        OfferApplications: {
            /** Format: int32 */
            offerId: number;
            items: components["schemas"]["OfferApplicationItem"][];
        };
        OfferApplicationItem: {
            /** Format: int32 */
            id: number;
            candidate: components["schemas"]["CandidateSummary"];
            /** Format: date-time */
            submittedAt: string;
            source: components["schemas"]["Source"];
            stage: components["schemas"]["Stage"];
            /** Format: int32 */
            rating: number | null;
            /** @description Czy ktoś z firmy otworzył już aplikację (`viewedAt` jest ustawione). */
            viewed: boolean;
        };
        ApplicationDetails: {
            /** Format: int32 */
            id: number;
            /** Format: int32 */
            offerId: number;
            candidate: components["schemas"]["CandidateSummary"];
            coverLetter: string;
            source: components["schemas"]["Source"];
            stage: components["schemas"]["Stage"];
            /** Format: int32 */
            rating: number | null;
            /** Format: date-time */
            submittedAt: string;
            /**
             * Format: date-time
             * @description Pierwsze otwarcie aplikacji przez kogoś z firmy.
             */
            viewedAt: string | null;
            /** @description Zmiany etapu od najstarszej. */
            stageHistory: components["schemas"]["StageHistoryEntry"][];
        };
        StageHistoryEntry: {
            fromStage: components["schemas"]["Stage"];
            toStage: components["schemas"]["Stage"];
            /**
             * Format: int32
             * @description Osoba pracodawcy, która zmieniła etap.
             */
            changedByUserId: number | null;
            /** Format: date-time */
            changedAt: string;
        };
        StageInput: {
            stage: components["schemas"]["Stage"];
        };
        StageChangeResult: {
            /** Format: int32 */
            id: number;
            stage: components["schemas"]["Stage"];
            /** @description `false`, gdy etap był już taki sam. */
            changed: boolean;
        };
        RatingInput: {
            /** Format: int32 */
            rating: number;
        };
        RatingResult: {
            /** Format: int32 */
            id: number;
            /** Format: int32 */
            rating: number;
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
                 *         "consentCurrentRecruitment": [
                 *           "Zgoda na udział w rekrutacji jest wymagana."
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
                 *       "detail": "Wymagany jest nagłówek X-Demo-Candidate-Id z identyfikatorem liczbowym."
                 *     }
                 */
                "application/problem+json": components["schemas"]["ProblemDetails"];
            };
        };
        /** @description Nie znaleziono (także aplikacja albo ogłoszenie innego pracodawcy). */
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
                 *       "detail": "Nie znaleziono aplikacji."
                 *     }
                 */
                "application/problem+json": components["schemas"]["ProblemDetails"];
            };
        };
    };
    parameters: {
        /** @description Identyfikator ogłoszenia. */
        OfferId: number;
        /** @description Identyfikator aplikacji. */
        ApplicationId: number;
        /**
         * @description Identyfikator kandydata (użytkownik demo, bez logowania).
         * @example 2001
         */
        DemoCandidateId: number;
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
    recordFormView: {
        parameters: {
            query?: never;
            header?: {
                /** @description Identyfikator kandydata demo, jeśli kandydat jest znany. */
                "X-Demo-Candidate-Id"?: number;
            };
            path: {
                /** @description Identyfikator ogłoszenia. */
                offerId: components["parameters"]["OfferId"];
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
                "application/json": components["schemas"]["FormViewInput"];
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
        };
    };
    submitApplication: {
        parameters: {
            query?: never;
            header: {
                /**
                 * @description Identyfikator kandydata (użytkownik demo, bez logowania).
                 * @example 2001
                 */
                "X-Demo-Candidate-Id": components["parameters"]["DemoCandidateId"];
            };
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["ApplicationInput"];
            };
        };
        responses: {
            /**
             * @description Aplikacja przyjęta. Odpowiedź nie ma nagłówka `Location`: kandydat nie ma osobnego adresu
             *     pojedynczej aplikacji, swoje aplikacje widzi w `GET /candidate/applications`.
             */
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "id": 50001,
                     *       "offerId": 101,
                     *       "stage": "new",
                     *       "submittedAt": "2026-11-20T10:00:00+00:00"
                     *     }
                     */
                    "application/json": components["schemas"]["SubmittedApplication"];
                };
            };
            400: components["responses"]["ValidationProblem"];
            401: components["responses"]["MissingDemoUser"];
            404: components["responses"]["NotFound"];
            /** @description Ogłoszenie nie przyjmuje już aplikacji. */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "type": "https://tools.ietf.org/html/rfc9110#section-15.5.10",
                     *       "title": "Konflikt",
                     *       "status": 409,
                     *       "detail": "Ogłoszenie nie przyjmuje już aplikacji."
                     *     }
                     */
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
        };
    };
    listCandidateApplications: {
        parameters: {
            query?: never;
            header: {
                /**
                 * @description Identyfikator kandydata (użytkownik demo, bez logowania).
                 * @example 2001
                 */
                "X-Demo-Candidate-Id": components["parameters"]["DemoCandidateId"];
            };
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Lista aplikacji. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["CandidateApplicationList"];
                };
            };
            401: components["responses"]["MissingDemoUser"];
        };
    };
    listOfferApplications: {
        parameters: {
            query?: {
                /** @description Tylko aplikacje w tym etapie. Pusty parametr jest ignorowany. */
                stage?: components["schemas"]["Stage"];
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
                offerId: components["parameters"]["OfferId"];
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Aplikacje na ogłoszenie. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["OfferApplications"];
                };
            };
            400: components["responses"]["ValidationProblem"];
            401: components["responses"]["MissingDemoUser"];
            404: components["responses"]["NotFound"];
        };
    };
    getApplication: {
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
                /** @description Identyfikator aplikacji. */
                id: components["parameters"]["ApplicationId"];
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Aplikacja z historią etapów. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApplicationDetails"];
                };
            };
            401: components["responses"]["MissingDemoUser"];
            404: components["responses"]["NotFound"];
        };
    };
    markApplicationViewed: {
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
                /** @description Identyfikator aplikacji. */
                id: components["parameters"]["ApplicationId"];
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Zapisane. */
            204: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            401: components["responses"]["MissingDemoUser"];
            404: components["responses"]["NotFound"];
        };
    };
    changeApplicationStage: {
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
                /** @description Identyfikator aplikacji. */
                id: components["parameters"]["ApplicationId"];
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                /**
                 * @example {
                 *       "stage": "interview"
                 *     }
                 */
                "application/json": components["schemas"]["StageInput"];
            };
        };
        responses: {
            /** @description Etap po wywołaniu. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "id": 30001,
                     *       "stage": "interview",
                     *       "changed": true
                     *     }
                     */
                    "application/json": components["schemas"]["StageChangeResult"];
                };
            };
            400: components["responses"]["ValidationProblem"];
            401: components["responses"]["MissingDemoUser"];
            404: components["responses"]["NotFound"];
        };
    };
    rateApplication: {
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
                /** @description Identyfikator aplikacji. */
                id: components["parameters"]["ApplicationId"];
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                /**
                 * @example {
                 *       "rating": 4
                 *     }
                 */
                "application/json": components["schemas"]["RatingInput"];
            };
        };
        responses: {
            /** @description Zapisana ocena. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "id": 30001,
                     *       "rating": 4
                     *     }
                     */
                    "application/json": components["schemas"]["RatingResult"];
                };
            };
            400: components["responses"]["ValidationProblem"];
            401: components["responses"]["MissingDemoUser"];
            404: components["responses"]["NotFound"];
        };
    };
}
