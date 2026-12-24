import type { ReactNode } from "react";

/** Wooden frame around the board, with a gold inlay between wood and squares. */
export function BoardFrame({ children }: { children: ReactNode }) {
  return (
    <div className="bg-noyer border-noyer-clair shadow-plateau rounded-lg border-4 p-1.5 sm:p-2.5">
      <div className="ring-or-700 ring-2">{children}</div>
    </div>
  );
}
