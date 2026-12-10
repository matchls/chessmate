import type { Metadata } from "next";
import { GameBoard } from "@/components/chess/game-board";
import { LiveAmbianceBackdrop } from "@/components/home/ambiance-backdrop";

export const metadata: Metadata = {
  title: "Jouer — ChessMate",
};

export default function PlayPage() {
  return (
    <div className="relative isolate flex flex-1 flex-col overflow-hidden">
      {/* Home scene as a soft background; the negative inset hides the blur's faded edges. */}
      <div
        aria-hidden
        className="absolute -inset-8 -z-10 blur-md brightness-50"
      >
        <LiveAmbianceBackdrop />
      </div>
      {/* Walnut veil: page text keeps AA contrast even over a white illustration. */}
      <div aria-hidden className="bg-noyer/70 absolute inset-0 -z-10" />
      <main className="mx-auto flex w-full max-w-5xl flex-1 flex-col gap-4 p-4 py-8">
        <h1 className="text-2xl font-semibold tracking-tight">Partie</h1>
        <GameBoard />
      </main>
    </div>
  );
}
