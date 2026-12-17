import { existsSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import {
  AMBIANCE_VARIANTS,
  ambianceImage,
  chooseAmbiance,
  parseAmbianceSetting,
  hemisphereFromTimeZone,
  type Season,
} from "./ambiance";

/* Local-time constructor, so the tests do not depend on the machine's time zone. */
const at = (month: number, hour = 12, minute = 0) =>
  new Date(2026, month - 1, 15, hour, minute);

describe("chooseAmbiance", () => {
  it.each<[number, Season, Season]>([
    [1, "hiver", "ete"],
    [2, "hiver", "ete"],
    [3, "printemps", "automne"],
    [5, "printemps", "automne"],
    [6, "ete", "hiver"],
    [8, "ete", "hiver"],
    [9, "automne", "printemps"],
    [11, "automne", "printemps"],
    [12, "hiver", "ete"],
  ])("month %i: %s in the north, %s in the south", (month, north, south) => {
    expect(chooseAmbiance(at(month), "north").season).toBe(north);
    expect(chooseAmbiance(at(month), "south").season).toBe(south);
  });

  it.each([
    [6, 59, "nuit"],
    [7, 0, "jour"],
    [19, 59, "jour"],
    [20, 0, "nuit"],
    [0, 0, "nuit"],
  ])("%i:%i is %s", (hour, minute, moment) => {
    expect(chooseAmbiance(at(6, hour, minute), "north").moment).toBe(moment);
  });
});

describe("hemisphereFromTimeZone", () => {
  it.each([
    "Australia/Sydney",
    "Pacific/Auckland",
    "America/Sao_Paulo",
    "America/Buenos_Aires",
    "America/Argentina/Salta",
    "Africa/Johannesburg",
  ])("%s is south", (zone) => {
    expect(hemisphereFromTimeZone(zone)).toBe("south");
  });

  it.each(["Europe/Paris", "America/New_York", "Asia/Tokyo", "UTC", ""])(
    "'%s' is north",
    (zone) => {
      expect(hemisphereFromTimeZone(zone)).toBe("north");
    },
  );
});

describe("ambianceImage", () => {
  it("uses the sunny variant of the season", () => {
    expect(ambianceImage({ season: "automne", moment: "nuit" })).toBe(
      "/illustrations/accueil/accueil_automne-soleil_nuit.webp",
    );
  });

  it("every ambiance has its WebP file, 400 KB at most", () => {
    for (const season of ["printemps", "ete", "automne", "hiver"] as const) {
      for (const moment of ["jour", "nuit"] as const) {
        const file = join(
          process.cwd(),
          "public",
          ambianceImage({ season, moment }),
        );
        expect(existsSync(file), file).toBe(true);
        expect(statSync(file).size).toBeLessThanOrEqual(400 * 1024);
      }
    }
  });
});

describe("fixed variants", () => {
  it("offers exactly the illustrations of the folder", () => {
    const files = readdirSync(
      join(process.cwd(), "public/illustrations/accueil"),
    ).filter((file) => file.endsWith(".webp"));
    expect(
      AMBIANCE_VARIANTS.map(({ image }) => image.split("/").pop()).sort(),
    ).toEqual(files.sort());
  });

  it("labels a variant in French", () => {
    expect(
      AMBIANCE_VARIANTS.find(({ id }) => id === "hiver-neige_nuit")?.label,
    ).toBe("Hiver, neige, nuit");
  });

  it("accepts auto and known variants only", () => {
    expect(parseAmbianceSetting("auto")).toBe("auto");
    expect(parseAmbianceSetting("ete-orage_jour")).toBe("ete-orage_jour");
    expect(parseAmbianceSetting("ete-neige_jour")).toBeNull();
    expect(parseAmbianceSetting(null)).toBeNull();
  });
});
