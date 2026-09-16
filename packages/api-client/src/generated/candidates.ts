// Źródło: contracts/consumed/candidates/openapi.yaml. Zmiany przez `pnpm --filter @ofertownia/api-client generate`.
export interface paths {
    "/candidate/profile": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Profil kandydata
         * @description Profil zanonimizowany daje 404.
         */
        get: operations["getProfile"];
        /**
         * Zmiana profilu
         * @description Wymagane: imię, nazwisko, e-mail, miasto. Telefon opcjonalny; jeśli podany, musi pasować do
         *     `^\+?[0-9]{9,15}$` (komunikat: Nieprawidłowy numer telefonu). Opcjonalne `consents` zmienia zgody
         *     tak jak `PUT /candidate/consents`.
         */
        put: operations["updateProfile"];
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
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Obecny stan zgód
         * @description Zawsze oba typy zgód; typ nigdy nieustawiony ma `granted: false` i `changedAt: null`.
         */
        get: operations["getConsents"];
        /**
         * Zmiana zgody
         * @description Zapis tylko wtedy, gdy wartość różni się od obecnej.
         */
        put: operations["updateConsent"];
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
        /** Podsumowanie kandydata */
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
         * Podsumowania wielu kandydatów
         * @description Najwyżej 500 identyfikatorów. Zwraca tylko istniejących kandydatów.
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
         * Kontakt do kandydata
         * @description E-mail tylko przy aktywnej zgodzie na bieżącą rekrutację i profilu niezanonimizowanym.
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
         * @description Uruchamiana ręcznie. Anonimizuje profile bez aktywności dłużej niż `Retention:InactiveMonths` miesięcy.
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
        /** @enum {string} */
        ConsentType: "current_recruitment" | "future_recruitment";
        Profile: {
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
        ProfileInput: {
            firstName: string;
            lastName: string;
            email: string;
            phone?: string | null;
            city: string;
            headline?: string | null;
            experience?: string | null;
            skills?: string[];
            consents?: components["schemas"]["ConsentInput"][];
        };
        ConsentInput: {
            type: components["schemas"]["ConsentType"];
            granted: boolean;
        };
        ConsentList: {
            items: {
                type: components["schemas"]["ConsentType"];
                granted: boolean;
                /** Format: date-time */
                changedAt: string | null;
            }[];
        };
        CandidateSummary: {
            id: number;
            /** @description Imię i nazwisko; dla profilu zanonimizowanego „Kandydat zanonimizowany”. */
            displayName: string;
            city: string | null;
            anonymized: boolean;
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
    };
    parameters: {
        /** @description Identyfikator kandydata demo. */
        DemoCandidateId: number;
        CandidateId: number;
    };
    requestBodies: never;
    headers: never;
    pathItems: never;
}
export type $defs = Record<string, never>;
export interface operations {
    getProfile: {
        parameters: {
            query?: never;
            header: {
                /** @description Identyfikator kandydata demo. */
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
            401: components["responses"]["Unauthorized"];
            404: components["responses"]["NotFound"];
        };
    };
    updateProfile: {
        parameters: {
            query?: never;
            header: {
                /** @description Identyfikator kandydata demo. */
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
            /** @description Zapisany profil. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Profile"];
                };
            };
            400: components["responses"]["ValidationError"];
            401: components["responses"]["Unauthorized"];
            404: components["responses"]["NotFound"];
        };
    };
    getConsents: {
        parameters: {
            query?: never;
            header: {
                /** @description Identyfikator kandydata demo. */
                "X-Demo-Candidate-Id": components["parameters"]["DemoCandidateId"];
            };
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Zgody. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ConsentList"];
                };
            };
            401: components["responses"]["Unauthorized"];
        };
    };
    updateConsent: {
        parameters: {
            query?: never;
            header: {
                /** @description Identyfikator kandydata demo. */
                "X-Demo-Candidate-Id": components["parameters"]["DemoCandidateId"];
            };
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["ConsentInput"];
            };
        };
        responses: {
            /** @description Obecny stan zgód. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ConsentList"];
                };
            };
            400: components["responses"]["ValidationError"];
            401: components["responses"]["Unauthorized"];
        };
    };
    getCandidateSummary: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                id: components["parameters"]["CandidateId"];
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Podsumowanie. */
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
                "application/json": {
                    ids: number[];
                };
            };
        };
        responses: {
            /** @description Podsumowania. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        items: components["schemas"]["CandidateSummary"][];
                    };
                };
            };
            400: components["responses"]["ValidationError"];
        };
    };
    getCandidateContact: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                id: components["parameters"]["CandidateId"];
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Kontakt. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        candidateId: number;
                        email: string | null;
                        consentActive: boolean;
                    };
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
                    "application/json": {
                        anonymized: number;
                    };
                };
            };
        };
    };
}
