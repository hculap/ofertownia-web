"use client";

import { type ReactNode, useEffect, useId, useRef } from "react";
import { cx } from "./cx";

const FOCUSABLE = [
  "a[href]",
  "button:not([disabled])",
  "input:not([disabled]):not([type='hidden'])",
  "select:not([disabled])",
  "textarea:not([disabled])",
  "[tabindex]:not([tabindex='-1'])",
].join(",");

function focusableElements(container: HTMLElement): HTMLElement[] {
  return Array.from(container.querySelectorAll<HTMLElement>(FOCUSABLE));
}

export interface SidePanelProps {
  open: boolean;
  onClose: () => void;
  title: ReactNode;
  children: ReactNode;
  className?: string;
}

/**
 * Panel wysuwany z prawej strony. Po otwarciu fokus trafia na pierwszy element treści.
 * Zamyka się klawiszem Esc, trzyma fokus w środku, a po zamknięciu oddaje fokus
 * elementowi, który go otworzył.
 */
export function SidePanel({ open, onClose, title, children, className }: SidePanelProps) {
  const titleId = useId();
  const panelRef = useRef<HTMLDivElement>(null);
  const bodyRef = useRef<HTMLDivElement>(null);
  const onCloseRef = useRef(onClose);

  useEffect(() => {
    onCloseRef.current = onClose;
  }, [onClose]);

  useEffect(() => {
    const panel = panelRef.current;
    if (!open || !panel) return;

    const opener = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const firstInBody = bodyRef.current ? focusableElements(bodyRef.current)[0] : undefined;
    (firstInBody ?? panel).focus();

    function handleKeyDown(event: KeyboardEvent) {
      if (!panel) return;
      if (event.key === "Escape") {
        event.preventDefault();
        onCloseRef.current();
        return;
      }
      if (event.key !== "Tab") return;

      const elements = focusableElements(panel);
      const first = elements[0];
      const last = elements[elements.length - 1];
      if (!first || !last) {
        event.preventDefault();
        panel.focus();
        return;
      }
      const active = document.activeElement;
      if (event.shiftKey && (active === first || !panel.contains(active))) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && (active === last || !panel.contains(active))) {
        event.preventDefault();
        first.focus();
      }
    }

    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      if (opener?.isConnected) opener.focus();
    };
  }, [open]);

  if (!open) return null;

  return (
    <div className="ui-side-panel-layer">
      <div className="ui-side-panel__backdrop" aria-hidden="true" />
      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        tabIndex={-1}
        className={cx("ui-side-panel", className)}
      >
        <header className="ui-side-panel__header">
          <h2 id={titleId} className="ui-side-panel__title">
            {title}
          </h2>
          <button type="button" className="ui-side-panel__close" onClick={onClose} aria-label="Zamknij panel">
            ×
          </button>
        </header>
        <div ref={bodyRef} className="ui-side-panel__body">
          {children}
        </div>
      </div>
    </div>
  );
}
