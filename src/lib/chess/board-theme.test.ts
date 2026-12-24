import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { BOARD_THEME } from "./board-theme";

const css = readFileSync("src/app/globals.css", "utf8");
const theme = JSON.stringify(BOARD_THEME);

/** WCAG contrast ratio between two tokens of globals.css. */
function contrast(a: string, b: string) {
  const luminance = (token: string) => {
    const hex = css.match(new RegExp(`--color-${token}: #([0-9a-f]{6});`))![1];
    const [r, g, bl] = [0, 2, 4].map((i) => {
      const c = parseInt(hex.slice(i, i + 2), 16) / 255;
      return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
    });
    return 0.2126 * r + 0.7152 * g + 0.0722 * bl;
  };
  const [low, high] = [luminance(a), luminance(b)].sort((x, y) => x - y);
  return (high + 0.05) / (low + 0.05);
}

describe("BOARD_THEME", () => {
  it("uses existing design tokens only", () => {
    expect(theme).not.toMatch(/#[0-9a-f]{3}|(rgb|hsl)a?\(/i);
    for (const [, name] of theme.matchAll(/var\(--color-([a-z0-9-]+)\)/g)) {
      expect(css).toContain(`--color-${name}:`);
    }
  });

  it("keeps coordinates at least as readable as the previous board (2.26:1)", () => {
    expect(contrast("encre", "or-300")).toBeGreaterThan(4.5);
    expect(contrast("parchemin", "or-700")).toBeGreaterThan(3);
  });
});
