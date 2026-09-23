"use client";

import { Button } from "@ofertownia/ui";

export default function ErrorPage({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <div className="notice notice--error" role="alert">
      <h1>Coś poszło nie tak</h1>
      <p>Nie udało się pobrać danych. Spróbuj ponownie za chwilę.</p>
      <Button variant="primary" onClick={reset}>
        Spróbuj ponownie
      </Button>
    </div>
  );
}
