"use client";

import { callRoute } from "@/lib/client-api";
import type { ApplicationStage, StageChangeResult } from "@ofertownia/api-client";
import { APPLICATION_STAGES, Button, stageLabels } from "@ofertownia/ui";
import { useRouter } from "next/navigation";
import { useId, useState } from "react";

const RATINGS = [1, 2, 3, 4, 5] as const;

interface ApplicationReviewProps {
  applicationId: number;
  stage: ApplicationStage;
  rating: number | null;
}

type Pending = "stage" | "reject" | "rating" | null;

/**
 * Etap i ocena aplikacji. Zapis idzie przez route handlery aplikacji, potem odświeżamy dane strony.
 * Po odświeżeniu komponent zostaje na miejscu (komunikat o zapisie nie znika), a wybrany etap
 * dostosowujemy do etapu, który przyszedł z serwera.
 */
export function ApplicationReview({ applicationId, stage, rating }: ApplicationReviewProps) {
  const router = useRouter();
  const stageId = useId();
  const [selectedStage, setSelectedStage] = useState<ApplicationStage>(stage);
  const [lastStage, setLastStage] = useState<ApplicationStage>(stage);
  const [pending, setPending] = useState<Pending>(null);
  const [message, setMessage] = useState<{ kind: "success" | "error"; text: string } | null>(null);

  if (stage !== lastStage) {
    setLastStage(stage);
    setSelectedStage(stage);
  }

  async function changeStage(next: ApplicationStage, kind: "stage" | "reject") {
    setPending(kind);
    setMessage(null);
    const result = await callRoute<StageChangeResult>(`/api/applications/${applicationId}/stage`, "PUT", { stage: next });
    setPending(null);
    if (!result.ok) {
      setMessage({ kind: "error", text: result.message });
      return;
    }
    const label = stageLabels[next];
    setMessage({ kind: "success", text: result.data?.changed === false ? `Etap bez zmian: ${label}.` : `Zapisano etap: ${label}.` });
    router.refresh();
  }

  async function rate(value: number) {
    setPending("rating");
    setMessage(null);
    const result = await callRoute(`/api/applications/${applicationId}/rating`, "PUT", { rating: value });
    setPending(null);
    if (!result.ok) {
      setMessage({ kind: "error", text: result.message });
      return;
    }
    setMessage({ kind: "success", text: `Zapisano ocenę ${value} z 5.` });
    router.refresh();
  }

  return (
    <div className="review">
      <div className="review__row">
        <label htmlFor={stageId}>Etap</label>
        <select
          id={stageId}
          value={selectedStage}
          onChange={(event) => setSelectedStage(event.target.value as ApplicationStage)}
        >
          {APPLICATION_STAGES.map((value) => (
            <option key={value} value={value}>
              {stageLabels[value]}
            </option>
          ))}
        </select>
        <Button size="sm" variant="primary" pending={pending === "stage"} onClick={() => changeStage(selectedStage, "stage")}>
          Zmień etap
        </Button>
        <Button
          size="sm"
          variant="danger"
          pending={pending === "reject"}
          disabled={stage === "rejected"}
          onClick={() => {
            setSelectedStage("rejected");
            void changeStage("rejected", "reject");
          }}
        >
          Odrzuć
        </Button>
      </div>

      <div className="review__row" role="group" aria-label="Ocena">
        <span aria-hidden="true">Ocena</span>
        {RATINGS.map((value) => (
          <Button
            key={value}
            size="sm"
            aria-pressed={rating === value}
            aria-label={`Ocena ${value} z 5`}
            disabled={pending === "rating"}
            onClick={() => rate(value)}
          >
            {value}
          </Button>
        ))}
      </div>

      <p className={message?.kind === "error" ? "review__message review__message--error" : "review__message"} role="status">
        {message?.text}
      </p>
    </div>
  );
}
