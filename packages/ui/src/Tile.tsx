import { type ReactNode, useId } from "react";
import { cx } from "./cx";

export interface TileProps {
  title: ReactNode;
  headingLevel?: 2 | 3 | 4;
  /** Element obok tytułu, np. `StatusBadge`. */
  badge?: ReactNode;
  children?: ReactNode;
  actions?: ReactNode;
  className?: string;
}

/** Kafel z tytułem, treścią i akcjami. Opisany nagłówkiem dla czytników ekranu. */
export function Tile({ title, headingLevel = 2, badge, children, actions, className }: TileProps) {
  const headingId = useId();
  const Heading = `h${headingLevel}` as "h2" | "h3" | "h4";

  return (
    <article className={cx("ui-tile", className)} aria-labelledby={headingId}>
      <header className="ui-tile__header">
        <Heading id={headingId} className="ui-tile__title">
          {title}
        </Heading>
        {badge}
      </header>
      {children != null && <div className="ui-tile__body">{children}</div>}
      {actions != null && <footer className="ui-tile__actions">{actions}</footer>}
    </article>
  );
}
