"use client";

import { useEffect, useRef } from "react";

/**
 * Po otwarciu strony aplikacji oznacza ją jako otwartą (route handler → usługa aplikacji).
 * Wysyła jedno żądanie na aplikację, także gdy React uruchamia efekt dwa razy w trybie deweloperskim.
 */
export function MarkViewed({ applicationId }: { applicationId: number }) {
  const marked = useRef<number | null>(null);

  useEffect(() => {
    if (marked.current === applicationId) return;
    marked.current = applicationId;
    fetch(`/api/applications/${applicationId}/viewed`, { method: "POST", keepalive: true }).catch(() => {
      // Przy kolejnym wejściu na stronę spróbujemy ponownie; brak oznaczenia nie blokuje pracy z aplikacją.
    });
  }, [applicationId]);

  return null;
}
