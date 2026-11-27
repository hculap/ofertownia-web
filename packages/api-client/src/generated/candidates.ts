// Źródło: contracts/consumed/candidates/openapi.yaml. Zmiany przez `pnpm --filter @ofertownia/api-client generate`.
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
    "/candidate/profile": {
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
        /**
         * Profil kandydata
         * @description Profil kandydata z nagłówka. Profil zanonimizowany albo nieistniejący daje 404.
         */
        get: operations["getCandidateProfile"];
        /**
         * Zmiana profilu
         * @description Zapisuje cały profil (wszystkie pola z treści żądania) i zwraca go po zmianie.
         *
         *     Walidacja (400, komunikaty po polsku przy polach):
         *     - wymagane: `firstName`, `lastName`, `email`, `city`;
         *     - długość: imię i nazwisko do 60 znaków, e-mail do 120, miasto do 60, nagłówek do 120,
         *       doświadczenie do 4000, najwyżej 20 umiejętności po 40 znaków;
         *     - `phone` jest opcjonalny (`null` albo pusty tekst oznacza brak numeru); podany numer musi
         *       pasować do wzorca `^\+?[0-9]{9,15}$`, inaczej błąd przy polu `phone` z komunikatem
         *       `Nieprawidłowy numer telefonu`;
         *     - `consents` (opcjonalne): tylko znane rodzaje zgód, każdy rodzaj najwyżej raz, z wartością `granted`.
         *
         *     Zgody z `consents` są zmieniane tak samo jak przez `PUT /candidate/consents`.
         *     Zapis profilu liczy się jako aktywność kandydata. Profil zanonimizowany albo nieistniejący: 404.
         */
        put: operations["updateCandidateProfile"];
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/candidate/consents": {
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
        /**
         * Obecny stan zgód
         * @description Zawsze oba rodzaje zgód, w kolejności `current_recruitment`, `future_recruitment`.
         *     Rodzaj zgody, którego kandydat nigdy nie ustawiał, ma `granted: false` i `changedAt: null`.
         *     Dla profilu zanonimizowanego zwraca zapisany stan zgód. Kandydat, który nie istnieje: 404.
         */
        get: operations["getCandidateConsents"];
        /**
         * Zmiana jednej zgody
         * @description Gdy wartość różni się od obecnej, zapisuje nowy stan zgody z czasem zmiany, dopisuje zmianę
         *     do historii i liczy ją jako aktywność kandydata. Ta sama wartość co obecna niczego nie zmienia.
         *     Zwraca obecny stan obu zgód. Profil zanonimizowany albo nieistniejący: 404.
         */
        put: operations["updateCandidateConsent"];
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/internal/candidates/{id}/summary": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Krótki opis kandydata
         * @description `displayName` to imię i nazwisko. Dla profilu zanonimizowanego `displayName` ma wartość
         *     `Kandydat zanonimizowany`, a `city` jest `null`. Kandydat, który nie istnieje: 404.
         */
        get: operations["getCandidateSummary"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/internal/candidates/summaries": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Krótkie opisy wielu kandydatów
         * @description Jedno zapytanie dla całej listy identyfikatorów (najwyżej 500, inaczej 400).
         *     Zwraca opisy tylko istniejących kandydatów, każdego raz, posortowane po `id`.
         *     Identyfikatory, których nie ma, są pomijane. Pusta lista daje pustą odpowiedź.
         */
        post: operations["getCandidateSummaries"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/internal/candidates/{id}/contact": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Adres kontaktowy kandydata
         * @description `email` jest zwracany tylko wtedy, gdy kandydat ma udzieloną zgodę `current_recruitment`
         *     i jego profil nie jest zanonimizowany; w pozostałych przypadkach `email` ma wartość `null`.
         *     `consentActive` mówi, czy zgoda `current_recruitment` jest udzielona (stan zgody, niezależnie
         *     od anonimizacji profilu). Kandydat, który nie istnieje: 404.
         */
        get: operations["getCandidateContact"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/admin/retention/run": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Anonimizacja nieaktywnych profili
         * @description Anonimizuje profile, które nie są jeszcze zanonimizowane i których ostatnia aktywność była
         *     wcześniej niż `Retention:InactiveMonths` miesięcy temu (domyślnie 24). Profil dostaje imię
         *     `Anonim` i puste nazwisko, e-mail, telefon, miasto, nagłówek i doświadczenie są usuwane (`null`),
         *     lista umiejętności jest pusta, a czas anonimizacji to chwila wywołania.
         *     Zwraca liczbę profili zanonimizowanych w tym wywołaniu.
         */
        post: operations["runRetention"];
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
         * @description Rodzaj zgody.
         * @enum {string}
         */
        ConsentType: "current_recruitment" | "future_recruitment";
        Health: {
            /** @enum {string} */
            status: "ok" | "unavailable";
        };
        /**
         * @example {
         *       "id": 2001,
         *       "firstName": "Karolina",
         *       "lastName": "Wieczorek",
         *       "email": "karolina.wieczorek.2001@example.test",
         *       "phone": "+48601234567",
         *       "city": "Warszawa",
         *       "headline": "Programistka .NET",
         *       "experience": "6 lat doświadczenia jako programistka .NET, w tym 2 lata w zespole płatności.",
         *       "skills": [
         *         "C#",
         *         ".NET",
         *         "SQL",
         *         "Docker"
         *       ]
         *     }
         */
        Profile: {
            /** Format: int32 */
            id: number;
            firstName: string;
            lastName: string;
            email: string | null;
            phone: string | null;
            city: string | null;
            headline: string | null;
            experience: string | null;
            skills: string[];
        };
        /**
         * @description Cały profil przy zapisie. Brak `skills` oznacza pustą listę umiejętności.
         * @example {
         *       "firstName": "Karolina",
         *       "lastName": "Wieczorek",
         *       "email": "karolina.wieczorek.2001@example.test",
         *       "phone": "+48600100200",
         *       "city": "Warszawa",
         *       "headline": "Programistka .NET",
         *       "experience": "6 lat doświadczenia jako programistka .NET.",
         *       "skills": [
         *         "C#",
         *         ".NET",
         *         "SQL"
         *       ],
         *       "consents": [
         *         {
         *           "type": "current_recruitment",
         *           "granted": true
         *         },
         *         {
         *           "type": "future_recruitment",
         *           "granted": false
         *         }
         *       ]
         *     }
         */
        ProfileInput: {
            firstName: string;
            lastName: string;
            email: string;
            phone?: string | null;
            city: string;
            headline?: string | null;
            experience?: string | null;
            skills?: string[];
            /** @description Opcjonalne zmiany zgód, każdy rodzaj najwyżej raz. */
            consents?: components["schemas"]["ConsentInput"][] | null;
        };
        ConsentInput: {
            type: components["schemas"]["ConsentType"];
            granted: boolean;
        };
        ConsentState: {
            type: components["schemas"]["ConsentType"];
            granted: boolean;
            /**
             * Format: date-time
             * @description Czas ostatniej zmiany; `null`, gdy kandydat nigdy nie ustawiał tej zgody.
             */
            changedAt: string | null;
        };
        ConsentList: {
            items: components["schemas"]["ConsentState"][];
        };
        CandidateSummary: {
            /** Format: int32 */
            id: number;
            /** @description Imię i nazwisko; dla profilu zanonimizowanego `Kandydat zanonimizowany`. */
            displayName: string;
            /** @description Dla profilu zanonimizowanego `null`. */
            city: string | null;
            anonymized: boolean;
        };
        CandidateSummariesRequest: {
            ids: number[];
        };
        CandidateSummariesResponse: {
            items: components["schemas"]["CandidateSummary"][];
        };
        CandidateContact: {
            /** Format: int32 */
            candidateId: number;
            /**
             * Format: email
             * @description `null` bez udzielonej zgody `current_recruitment` albo dla profilu zanonimizowanego.
             */
            email: string | null;
            /** @description Czy zgoda `current_recruitment` jest udzielona. */
            consentActive: boolean;
        };
        RetentionRunResponse: {
            /** Format: int32 */
            anonymized: number;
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
                 *         "phone": [
                 *           "Nieprawidłowy numer telefonu"
                 *         ]
                 *       }
                 *     }
                 */
                "application/problem+json": components["schemas"]["ValidationProblemDetails"];
            };
        };
        /** @description Brak nagłówka użytkownika demo albo nie jest liczbą. */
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
        /** @description Nie znaleziono. */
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
                 *       "detail": "Nie znaleziono profilu kandydata."
                 *     }
                 */
                "application/problem+json": components["schemas"]["ProblemDetails"];
            };
        };
    };
    parameters: {
        /** @description Identyfikator kandydata. */
        CandidateId: number;
        /**
         * @description Identyfikator kandydata (użytkownik demo, bez logowania).
         * @example 2001
         */
        DemoCandidateId: number;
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
    getCandidateProfile: {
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
            /** @description Profil. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Profile"];
                };
            };
            401: components["responses"]["MissingDemoUser"];
            404: components["responses"]["NotFound"];
        };
    };
    updateCandidateProfile: {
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
                "application/json": components["schemas"]["ProfileInput"];
            };
        };
        responses: {
            /** @description Profil po zmianie. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Profile"];
                };
            };
            400: components["responses"]["ValidationProblem"];
            401: components["responses"]["MissingDemoUser"];
            404: components["responses"]["NotFound"];
        };
    };
    getCandidateConsents: {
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
            /** @description Zgody kandydata. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "items": [
                     *         {
                     *           "type": "current_recruitment",
                     *           "granted": true,
                     *           "changedAt": "2026-11-18T09:30:00+00:00"
                     *         },
                     *         {
                     *           "type": "future_recruitment",
                     *           "granted": false,
                     *           "changedAt": null
                     *         }
                     *       ]
                     *     }
                     */
                    "application/json": components["schemas"]["ConsentList"];
                };
            };
            401: components["responses"]["MissingDemoUser"];
            404: components["responses"]["NotFound"];
        };
    };
    updateCandidateConsent: {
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
                /**
                 * @example {
                 *       "type": "future_recruitment",
                 *       "granted": true
                 *     }
                 */
                "application/json": components["schemas"]["ConsentInput"];
            };
        };
        responses: {
            /** @description Zgody kandydata po zmianie. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ConsentList"];
                };
            };
            400: components["responses"]["ValidationProblem"];
            401: components["responses"]["MissingDemoUser"];
            404: components["responses"]["NotFound"];
        };
    };
    getCandidateSummary: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Identyfikator kandydata. */
                id: components["parameters"]["CandidateId"];
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Krótki opis kandydata. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["CandidateSummary"];
                };
            };
            404: components["responses"]["NotFound"];
        };
    };
    getCandidateSummaries: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                /**
                 * @example {
                 *       "ids": [
                 *         2001,
                 *         2004,
                 *         9999
                 *       ]
                 *     }
                 */
                "application/json": components["schemas"]["CandidateSummariesRequest"];
            };
        };
        responses: {
            /** @description Krótkie opisy kandydatów. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "items": [
                     *         {
                     *           "id": 2001,
                     *           "displayName": "Karolina Wieczorek",
                     *           "city": "Warszawa",
                     *           "anonymized": false
                     *         },
                     *         {
                     *           "id": 2004,
                     *           "displayName": "Kandydat zanonimizowany",
                     *           "city": null,
                     *           "anonymized": true
                     *         }
                     *       ]
                     *     }
                     */
                    "application/json": components["schemas"]["CandidateSummariesResponse"];
                };
            };
            400: components["responses"]["ValidationProblem"];
        };
    };
    getCandidateContact: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Identyfikator kandydata. */
                id: components["parameters"]["CandidateId"];
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Adres kontaktowy albo `null`. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "candidateId": 2001,
                     *       "email": "karolina.wieczorek.2001@example.test",
                     *       "consentActive": true
                     *     }
                     */
                    "application/json": components["schemas"]["CandidateContact"];
                };
            };
            404: components["responses"]["NotFound"];
        };
    };
    runRetention: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Liczba zanonimizowanych profili. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "anonymized": 1
                     *     }
                     */
                    "application/json": components["schemas"]["RetentionRunResponse"];
                };
            };
        };
    };
}
