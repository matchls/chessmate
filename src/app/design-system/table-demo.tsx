"use client";

import { Chessboard } from "react-chessboard";
import { BoardFrame } from "@/components/chess/board-frame";
import { TableBackdrop } from "@/components/chess/table-backdrop";
import { BOARD_THEME } from "@/lib/chess/board-theme";

export function TableDemo() {
  return (
    <div className="relative isolate flex justify-center rounded-md p-8">
      <TableBackdrop />
      <div className="w-full max-w-sm">
        <BoardFrame>
          <Chessboard
            options={{
              id: "design-system-board",
              allowDragging: false,
              allowDrawingArrows: false,
              ...BOARD_THEME,
            }}
          />
        </BoardFrame>
      </div>
    </div>
  );
}
