import type { CSSProperties } from "react";

const token = (name: string) => `var(--color-${name})`;

/** Wood veins: thin translucent lines. Alternating their direction gives the marquetry look. */
const grain = (angle: number) =>
  `repeating-linear-gradient(${angle}deg, color-mix(in srgb, ${token("or-900")} 14%, transparent) 0 1px, transparent 1px 7px)`;

const coordinate = (color: string): CSSProperties => ({
  color: token(color),
  fontWeight: 600,
});

/** react-chessboard style options; colors come from the design tokens only. */
export const BOARD_THEME = {
  lightSquareStyle: {
    backgroundColor: token("or-300"),
    backgroundImage: grain(0),
  },
  darkSquareStyle: {
    backgroundColor: token("or-700"),
    backgroundImage: grain(90),
  },
  lightSquareNotationStyle: coordinate("encre"),
  darkSquareNotationStyle: coordinate("parchemin"),
} satisfies Record<string, CSSProperties>;
