import { cx } from "./cx";
import { labelFor, offerStatusLabels, type OfferStatus } from "./labels";

export interface StatusBadgeProps {
  status: OfferStatus;
  className?: string;
}

/** Status ogłoszenia z polską etykietą: Szkic, Opublikowane, Wygasłe, Archiwalne. */
export function StatusBadge({ status, className }: StatusBadgeProps) {
  return (
    <span className={cx("ui-badge", `ui-badge--${status}`, className)}>
      <span className="ui-visually-hidden">Status: </span>
      {labelFor(offerStatusLabels, status)}
    </span>
  );
}
