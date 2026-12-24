import type { Metadata } from "next";
import { GameBoard } from "@/components/chess/game-board";
import { TableBackdrop } from "@/components/chess/table-backdrop";

export const metadata: Metadata = {
  title: "Jouer — ChessMate",
};

export default function PlayPage() {
  return (
    // --table-side: the height left under the header (h-14 and its border).
    <div className="relative isolate flex flex-1 flex-col [--table-side:calc(100dvh-3.5rem-1px)]">
      <TableBackdrop whole />
      {/* Wide screens: GameBoard places itself on the table, so <main> is exactly as tall as it. */}
      <main className="wide:relative wide:h-(--table-side) wide:max-w-none wide:flex-none wide:p-0 mx-auto flex w-full max-w-5xl flex-1 flex-col gap-4 p-4 py-8">
        {/* Text never sits directly on the wood: AA contrast must not depend on the picture. */}
        <h1 className="bg-noyer wide:absolute wide:top-4 wide:left-4 self-start rounded-md px-3 py-1 text-2xl font-semibold tracking-tight">
          Partie
        </h1>
        <GameBoard />
      </main>
    </div>
  );
}
