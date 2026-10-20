import type { ApplicationStage } from "@ofertownia/api-client";
import { APPLICATION_STAGES, Button, stageLabels } from "@ofertownia/ui";

/** Filtr etapu jako formularz GET, więc wynik ma własny adres (`?stage=`). */
export function StageFilter({ current }: { current: ApplicationStage | undefined }) {
  return (
    <form method="get" className="inline-filter" role="search" aria-label="Filtr kandydatów">
      <label htmlFor="stage">Etap</label>
      <select id="stage" name="stage" defaultValue={current ?? ""}>
        <option value="">Wszystkie etapy</option>
        {APPLICATION_STAGES.map((stage) => (
          <option key={stage} value={stage}>
            {stageLabels[stage]}
          </option>
        ))}
      </select>
      <Button type="submit" size="sm">
        Pokaż
      </Button>
    </form>
  );
}
