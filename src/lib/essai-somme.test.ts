import { describe, expect, it } from "vitest";
import { somme } from "../../scripts/essai-somme.mjs";

describe("somme", () => {
  it("returns 0 for an empty array", () => {
    expect(somme([])).toBe(0);
  });

  it("returns the only value", () => {
    expect(somme([5])).toBe(5);
  });

  it("adds every value, including the first", () => {
    expect(somme([1, 2, 3])).toBe(6);
  });
});
