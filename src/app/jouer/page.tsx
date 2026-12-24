import type { Metadata } from "next";
import { GameBoard } from "@/components/chess/game-board";
import { TableBackdrop } from "@/components/chess/table-backdrop";

export const metadata: Metadata = {
  title: "Jouer — ChessMate",
};

export default function PlayPage() {
  return (
    <div className="relative isolate flex flex-1 flex-col">
      <TableBackdrop />
      {/* Wide screens: the board starts at the table's free zone (from 28 % of the picture). */}
      <main className="mx-auto flex w-full max-w-5xl flex-1 flex-col gap-4 p-4 py-8 xl:max-w-none xl:pr-4 xl:pl-[28vw]">
        {/* Text never sits directly on the wood: AA contrast must not depend on the picture. */}
        <h1 className="bg-noyer self-start rounded-md px-3 py-1 text-2xl font-semibold tracking-tight">
          Partie
        </h1>
        <GameBoard />
      </main>
    </div>
  );
}
