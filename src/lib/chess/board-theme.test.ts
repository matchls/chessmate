import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { COACH_COLOR } from "@/lib/coach/overlay";
import { BOARD_THEME, MARK_COLORS } from "./board-theme";

const css = readFileSync("src/app/globals.css", "utf8");
const theme = JSON.stringify(BOARD_THEME);

type Rgb = number[];

const hex = (value: string): Rgb =>
  [1, 3, 5].map((i) => parseInt(value.slice(i, i + 2), 16));

const token = (name: string) =>
  hex(css.match(new RegExp(`--color-${name}: (#[0-9a-f]{6});`))![1]);

/** A translucent `rgba(…)` mark painted over a square. */
function over(mark: string, square: Rgb): Rgb {
  const [r, g, b, alpha] = mark.match(/[\d.]+/g)!.map(Number);
  return [r, g, b].map((c, i) => c * alpha + square[i] * (1 - alpha));
}

function luminance(rgb: Rgb) {
  const [r, g, b] = rgb.map((value) => {
    const c = value / 255;
    return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

/** WCAG contrast ratio between two colors. */
function contrast(a: Rgb, b: Rgb) {
  const [low, high] = [luminance(a), luminance(b)].sort((x, y) => x - y);
  return (high + 0.05) / (low + 0.05);
}

const MARKS = { ...MARK_COLORS, coach: COACH_COLOR };

const PREVIOUS_ALPHA: Record<string, number> = {
  selected: 0.5,
  lastMove: 0.3,
};

describe("BOARD_THEME", () => {
  it("uses existing design tokens only", () => {
    expect(theme).not.toMatch(/#[0-9a-f]{3}|(rgb|hsl)a?\(/i);
    for (const [, name] of theme.matchAll(/var\(--color-([a-z0-9-]+)\)/g)) {
      expect(css).toContain(`--color-${name}:`);
    }
  });

  it("keeps coordinates at least as readable as the previous board (2.26:1)", () => {
    expect(contrast(token("encre"), token("or-100"))).toBeGreaterThan(4.5);
    expect(contrast(token("encre"), token("or"))).toBeGreaterThan(4.5);
  });

  it.each(Object.entries(MARKS))(
    "keeps the %s mark at least as visible as on the previous board",
    (name, mark) => {
      // The yellow highlights were fainter on the previous board: compare with their old alpha.
      const previousMark = PREVIOUS_ALPHA[name]
        ? mark.replace(/[\d.]+\)$/, `${PREVIOUS_ALPHA[name]})`)
        : mark;
      for (const [square, previous] of [
        ["or-100", "#f0d9b5"],
        ["or", "#b58863"],
      ]) {
        const now = token(square);
        const before = hex(previous);
        expect(contrast(over(mark, now), now)).toBeGreaterThanOrEqual(
          contrast(over(previousMark, before), before),
        );
      }
    },
  );
});
