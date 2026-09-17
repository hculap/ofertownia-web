export type ServiceName = "offers" | "applications" | "candidates";

const ENV_VARIABLES: Record<ServiceName, string> = {
  offers: "OFFERS_API_URL",
  applications: "APPLICATIONS_API_URL",
  candidates: "CANDIDATES_API_URL",
};

export const DEFAULT_SERVICE_URLS: Record<ServiceName, string> = {
  offers: "http://localhost:5101",
  applications: "http://localhost:5102",
  candidates: "http://localhost:5103",
};

/** Adres bazowy usługi ze zmiennej środowiskowej albo domyślny adres lokalny. */
export function serviceUrl(service: ServiceName): string {
  return process.env[ENV_VARIABLES[service]]?.trim() || DEFAULT_SERVICE_URLS[service];
}
