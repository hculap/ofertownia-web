"use client";

import { callRoute } from "@/lib/client-api";
import type { EmployerOffer } from "@ofertownia/api-client";
import { Button, buttonClassName } from "@ofertownia/ui";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";

type Action = "publish" | "archive";

export function OfferActions({ offer }: { offer: Pick<EmployerOffer, "id" | "title" | "status"> }) {
  const router = useRouter();
  const [pending, setPending] = useState<Action | null>(null);
  const [error, setError] = useState<string | null>(null);

  const canEdit = offer.status === "draft" || offer.status === "published";
  const canPublish = offer.status === "draft";
  const canArchive = offer.status === "published" || offer.status === "expired";

  async function run(action: Action) {
    if (action === "archive" && !window.confirm(`Zarchiwizować ogłoszenie „${offer.title}”?`)) return;
    setPending(action);
    setError(null);
    const result = await callRoute(`/api/offers/${offer.id}/${action}`, "POST");
    setPending(null);
    if (result.ok) {
      router.refresh();
    } else {
      setError(result.message);
    }
  }

  return (
    <>
      {canEdit && (
        <Link
          href={`/offers/${offer.id}/edit`}
          className={buttonClassName({ size: "sm" })}
          aria-label={`Edytuj ogłoszenie ${offer.title}`}
        >
          Edytuj
        </Link>
      )}
      {canPublish && (
        <Button
          size="sm"
          variant="primary"
          pending={pending === "publish"}
          aria-label={`Publikuj ogłoszenie ${offer.title}`}
          onClick={() => run("publish")}
        >
          Publikuj
        </Button>
      )}
      {canArchive && (
        <Button
          size="sm"
          variant="danger"
          pending={pending === "archive"}
          aria-label={`Archiwizuj ogłoszenie ${offer.title}`}
          onClick={() => run("archive")}
        >
          Archiwizuj
        </Button>
      )}
      {error && (
        <p className="action-error" role="alert">
          {error}
        </p>
      )}
    </>
  );
}
