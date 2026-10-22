"use client";

import { callRoute } from "@/lib/client-api";
import type { ApplicationStage } from "@ofertownia/api-client";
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

/** Etap i ocena aplikacji. Zapis idzie przez route handlery aplikacji, potem odświeżamy dane strony. */
export function ApplicationReview({ applicationId, stage, rating }: ApplicationReviewProps) {
  const router = useRouter();
  const stageId = useId();
  const [selectedStage, setSelectedStage] = useState<ApplicationStage>(stage);
  const [pending, setPending] = useState<Pending>(null);
  const [message, setMessage] = useState<{ kind: "success" | "error"; text: string } | null>(null);

  async function save(kind: Exclude<Pending, null>, url: string, body: unknown, success: string) {
    setPending(kind);
    setMessage(null);
    const error = await callRoute(url, "PUT", body);
    setPending(null);
    setMessage(error ? { kind: "error", text: error } : { kind: "success", text: success });
    if (!error) router.refresh();
  }

  const changeStage = (next: ApplicationStage, kind: "stage" | "reject") =>
    save(kind, `/api/applications/${applicationId}/stage`, { stage: next }, `Zapisano etap: ${stageLabels[next]}.`);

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
            onClick={() => save("rating", `/api/applications/${applicationId}/rating`, { rating: value }, `Zapisano ocenę ${value} z 5.`)}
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
