// Źródło: contracts/consumed/applications/openapi.yaml. Zmiany przez `pnpm --filter @ofertownia/api-client generate`.
export interface paths {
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
         * @description Nagłówek kandydata jest opcjonalny; jeśli jest, zapisujemy identyfikator kandydata.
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
         * Wysłanie aplikacji
         * @description Wymaga zgody na udział w tej rekrutacji. Ogłoszenie musi przyjmować aplikacje (status `published`).
         *     Kandydat może aplikować na to samo ogłoszenie więcej niż raz. Publikuje zdarzenie `ApplicationSubmitted`.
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
         * @description Od najnowszej.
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
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Aplikacje na ogłoszenie pracodawcy
         * @description Od najnowszej. Ogłoszenie innego pracodawcy lub nieistniejące daje 404.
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
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Szczegóły aplikacji */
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
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Oznaczenie aplikacji jako otwartej
         * @description Ustawia `viewedAt` na teraz, jeśli nie było ustawione.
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
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        /**
         * Zmiana etapu aplikacji
         * @description Ten sam etap co obecny: `changed: false`, bez wpisu w historii i bez zdarzenia. Inny etap: zapis w historii
         *     (z identyfikatorem osoby z nagłówka) i zdarzenie `ApplicationStageChanged`. Odrzucenie to etap `rejected`.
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
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        /** Ocena aplikacji */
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
        /** @enum {string} */
        Stage: "new" | "in_review" | "interview" | "offer" | "hired" | "rejected";
        /**
         * @description Skąd kandydat trafił do ogłoszenia lub formularza.
         * @enum {string}
         */
        Source: "list" | "search" | "direct";
        ApplicationInput: {
            offerId: number;
            source: components["schemas"]["Source"];
            coverLetter: string;
            /** @description Musi być `true`, inaczej 400: Zgoda na udział w rekrutacji jest wymagana. */
            consentCurrentRecruitment: boolean;
        };
        SubmittedApplication: {
            id: number;
            offerId: number;
            stage: components["schemas"]["Stage"];
            /** Format: date-time */
            submittedAt: string;
        };
        CandidateApplication: {
            id: number;
            offerId: number;
            stage: components["schemas"]["Stage"];
            /** Format: date-time */
            submittedAt: string;
            /** Format: date-time */
            updatedAt: string;
        };
        CandidateSummary: {
            id: number;
            displayName: string;
            city: string | null;
            anonymized: boolean;
        };
        OfferApplications: {
            offerId: number;
            items: {
                id: number;
                candidate: components["schemas"]["CandidateSummary"];
                /** Format: date-time */
                submittedAt: string;
                source: components["schemas"]["Source"];
                stage: components["schemas"]["Stage"];
                rating: number | null;
                /** @description Czy ktoś z firmy otworzył już aplikację. */
                viewed: boolean;
            }[];
        };
        ApplicationDetails: {
            id: number;
            offerId: number;
            candidate: components["schemas"]["CandidateSummary"];
            coverLetter: string;
            source: components["schemas"]["Source"];
            stage: components["schemas"]["Stage"];
            rating: number | null;
            /** Format: date-time */
            submittedAt: string;
            /** Format: date-time */
            viewedAt: string | null;
            stageHistory: {
                fromStage: components["schemas"]["Stage"];
                toStage: components["schemas"]["Stage"];
                changedByUserId: number | null;
                /** Format: date-time */
                changedAt: string;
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
        /** @description Ogłoszenie nie przyjmuje już aplikacji. */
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
        OfferIdPath: number;
        ApplicationId: number;
        /** @description Identyfikator kandydata demo. */
        DemoCandidateId: number;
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
    recordFormView: {
        parameters: {
            query?: never;
            header?: {
                "X-Demo-Candidate-Id"?: number;
            };
            path: {
                offerId: components["parameters"]["OfferIdPath"];
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": {
                    source: components["schemas"]["Source"];
                };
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
        };
    };
    submitApplication: {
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
                "application/json": components["schemas"]["ApplicationInput"];
            };
        };
        responses: {
            /** @description Aplikacja przyjęta. */
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SubmittedApplication"];
                };
            };
            400: components["responses"]["ValidationError"];
            401: components["responses"]["Unauthorized"];
            404: components["responses"]["NotFound"];
            409: components["responses"]["Conflict"];
        };
    };
    listCandidateApplications: {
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
            /** @description Lista aplikacji. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        items: components["schemas"]["CandidateApplication"][];
                    };
                };
            };
            401: components["responses"]["Unauthorized"];
        };
    };
    listOfferApplications: {
        parameters: {
            query?: {
                /** @description Filtr etapu. */
                stage?: components["schemas"]["Stage"];
            };
            header: {
                /** @description Identyfikator pracodawcy demo. */
                "X-Demo-Employer-Id": components["parameters"]["DemoEmployerId"];
                /** @description Identyfikator użytkownika pracodawcy demo. */
                "X-Demo-User-Id": components["parameters"]["DemoUserId"];
            };
            path: {
                offerId: components["parameters"]["OfferIdPath"];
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
            400: components["responses"]["ValidationError"];
            401: components["responses"]["Unauthorized"];
            404: components["responses"]["NotFound"];
        };
    };
    getApplication: {
        parameters: {
            query?: never;
            header: {
                /** @description Identyfikator pracodawcy demo. */
                "X-Demo-Employer-Id": components["parameters"]["DemoEmployerId"];
                /** @description Identyfikator użytkownika pracodawcy demo. */
                "X-Demo-User-Id": components["parameters"]["DemoUserId"];
            };
            path: {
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
            401: components["responses"]["Unauthorized"];
            404: components["responses"]["NotFound"];
        };
    };
    markApplicationViewed: {
        parameters: {
            query?: never;
            header: {
                /** @description Identyfikator pracodawcy demo. */
                "X-Demo-Employer-Id": components["parameters"]["DemoEmployerId"];
                /** @description Identyfikator użytkownika pracodawcy demo. */
                "X-Demo-User-Id": components["parameters"]["DemoUserId"];
            };
            path: {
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
            401: components["responses"]["Unauthorized"];
            404: components["responses"]["NotFound"];
        };
    };
    changeApplicationStage: {
        parameters: {
            query?: never;
            header: {
                /** @description Identyfikator pracodawcy demo. */
                "X-Demo-Employer-Id": components["parameters"]["DemoEmployerId"];
                /** @description Identyfikator użytkownika pracodawcy demo. */
                "X-Demo-User-Id": components["parameters"]["DemoUserId"];
            };
            path: {
                id: components["parameters"]["ApplicationId"];
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": {
                    stage: components["schemas"]["Stage"];
                };
            };
        };
        responses: {
            /** @description Etap po zmianie. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        id: number;
                        stage: components["schemas"]["Stage"];
                        changed: boolean;
                    };
                };
            };
            400: components["responses"]["ValidationError"];
            401: components["responses"]["Unauthorized"];
            404: components["responses"]["NotFound"];
        };
    };
    rateApplication: {
        parameters: {
            query?: never;
            header: {
                /** @description Identyfikator pracodawcy demo. */
                "X-Demo-Employer-Id": components["parameters"]["DemoEmployerId"];
                /** @description Identyfikator użytkownika pracodawcy demo. */
                "X-Demo-User-Id": components["parameters"]["DemoUserId"];
            };
            path: {
                id: components["parameters"]["ApplicationId"];
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": {
                    rating: number;
                };
            };
        };
        responses: {
            /** @description Zapisana ocena. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        id: number;
                        rating: number;
                    };
                };
            };
            400: components["responses"]["ValidationError"];
            401: components["responses"]["Unauthorized"];
            404: components["responses"]["NotFound"];
        };
    };
}
