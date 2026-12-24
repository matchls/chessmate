import type { CSSProperties } from "react";

const token = (name: string) => `var(--color-${name})`;

/** Wood veins: thin translucent lines. Alternating their direction gives the marquetry look. */
const grain = (angle: number) =>
  `repeating-linear-gradient(${angle}deg, color-mix(in srgb, ${token("or-900")} 14%, transparent) 0 1px, transparent 1px 7px)`;

const coordinate = (color: string): CSSProperties => ({
  color: token(color),
  fontWeight: 600,
});

// Marks painted over a square during play.
export const SELECTED = { backgroundColor: "rgba(255, 213, 0, 0.6)" };
export const LAST_MOVE = { backgroundColor: "rgba(255, 213, 0, 0.4)" };
const CHECK_COLOR = "rgba(220, 38, 38, 0.85)";
const TARGET_COLOR = "rgba(0, 0, 0, 0.2)";
export const CHECK = {
  background: `radial-gradient(circle, ${CHECK_COLOR} 0%, rgba(220, 38, 38, 0) 75%)`,
};
export const TARGET_EMPTY = {
  background: `radial-gradient(circle, ${TARGET_COLOR} 22%, transparent 24%)`,
};
export const TARGET_CAPTURE = {
  background: `radial-gradient(circle, transparent 60%, ${TARGET_COLOR} 62%)`,
};
/** The solid color of each mark, for the contrast test. */
export const MARK_COLORS = {
  selected: SELECTED.backgroundColor,
  lastMove: LAST_MOVE.backgroundColor,
  check: CHECK_COLOR,
  target: TARGET_COLOR,
};

/** react-chessboard style options; colors come from the design tokens only. */
export const BOARD_THEME = {
  lightSquareStyle: {
    backgroundColor: token("or-100"),
    backgroundImage: grain(0),
  },
  darkSquareStyle: {
    backgroundColor: token("or"),
    backgroundImage: grain(90),
  },
  lightSquareNotationStyle: coordinate("encre"),
  darkSquareNotationStyle: coordinate("encre"),
} satisfies Record<string, CSSProperties>;
