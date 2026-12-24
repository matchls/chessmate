import { afterEach, describe, expect, it, vi } from "vitest";
import {
  readAmbianceSetting,
  saveAmbianceToAccount,
  STORAGE_KEY,
  storeAmbianceSetting,
  subscribeAmbianceSetting,
} from "./ambiance-setting";

function fakeStorage(initial: Record<string, string> = {}) {
  const data = new Map(Object.entries(initial));
  vi.stubGlobal("localStorage", {
    getItem: (key: string) => data.get(key) ?? null,
    setItem: (key: string, value: string) => data.set(key, value),
  });
  return data;
}

afterEach(() => vi.unstubAllGlobals());

describe("ambiance setting on the device", () => {
  it("is automatic by default", () => {
    fakeStorage();
    expect(readAmbianceSetting()).toBe("auto");
  });

  it("is kept in the browser storage and announced", () => {
    const data = fakeStorage();
    vi.stubGlobal("window", new EventTarget());
    const onChange = vi.fn();
    const unsubscribe = subscribeAmbianceSetting(onChange);
    storeAmbianceSetting("hiver-neige_nuit");
    unsubscribe();
    storeAmbianceSetting("auto");
    expect(onChange).toHaveBeenCalledTimes(1);
    expect(data.get(STORAGE_KEY)).toBe("auto");
  });

  it("ignores an unknown stored value", () => {
    storeAmbianceSetting("auto");
    fakeStorage({ [STORAGE_KEY]: "mars-lave_jour" });
    expect(readAmbianceSetting()).toBe("auto");
  });

  it("still applies when the browser refuses storage", () => {
    const refuse = () => {
      throw new Error("SecurityError");
    };
    vi.stubGlobal("localStorage", { getItem: refuse, setItem: refuse });
    storeAmbianceSetting("ete-orage_jour");
    expect(readAmbianceSetting()).toBe("ete-orage_jour");
  });
});

describe("saveAmbianceToAccount", () => {
  const answering = (status: number) =>
    vi.fn(async () => new Response(null, { status }));

  it.each([
    [204, true],
    [401, true],
    [503, true],
    [429, false],
    [500, false],
  ])("status %i gives %s", async (status, saved) => {
    await expect(
      saveAmbianceToAccount("auto", answering(status)),
    ).resolves.toBe(saved);
  });

  it("network failure gives false", async () => {
    const offline = vi.fn(async () => {
      throw new TypeError("offline");
    });
    await expect(saveAmbianceToAccount("auto", offline)).resolves.toBe(false);
  });
});
