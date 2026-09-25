"use client";

import { useEffect, useRef } from "react";

/**
 * Po otwarciu strony zapisuje wyświetlenie przez route handler aplikacji.
 * Wysyła jedno żądanie na adres, także gdy React uruchamia efekt dwa razy w trybie deweloperskim.
 */
export function RecordView({ endpoint, source }: { endpoint: string; source: string }) {
  const recorded = useRef<string | null>(null);

  useEffect(() => {
    if (recorded.current === endpoint) return;
    recorded.current = endpoint;
    fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ source }),
      keepalive: true,
    }).catch(() => {
      // Wyświetlenie to tylko statystyka: błąd zapisu nie może przeszkadzać w czytaniu strony.
    });
  }, [endpoint, source]);

  return null;
}
