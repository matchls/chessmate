import { beforeEach, describe, expect, it, vi } from "vitest";

const getSession = vi.fn();
const update = vi.fn();
vi.mock("next/headers", () => ({ headers: async () => new Headers() }));
vi.mock("@/lib/auth/auth", () => ({
  getAuth: () => ({ api: { getSession } }),
}));
vi.mock("@/lib/db", () => ({ getDb: () => ({ user: { update } }) }));

const { PUT } = await import("./route");

const put = (body: string) =>
  PUT(new Request("http://test/api/ambiance", { method: "PUT", body }));

describe("PUT /api/ambiance", () => {
  beforeEach(() => {
    getSession.mockReset().mockResolvedValue({ user: { id: "u1" } });
    update.mockReset();
    process.env.DATABASE_URL = "postgresql://test";
  });

  it.each(["auto", "hiver-neige_nuit"])(
    "saves %s on the signed-in player only",
    async (ambiance) => {
      const response = await put(JSON.stringify({ ambiance, userId: "u2" }));
      expect(response.status).toBe(204);
      expect(update).toHaveBeenCalledWith({
        where: { id: "u1" },
        data: { theme: ambiance },
      });
    },
  );

  it.each(['{"ambiance":"mars"}', "{}", "not json"])(
    "refuses %s",
    async (body) => {
      expect((await put(body)).status).toBe(400);
      expect(update).not.toHaveBeenCalled();
    },
  );

  it("refuses a guest", async () => {
    getSession.mockResolvedValue(null);
    expect((await put('{"ambiance":"auto"}')).status).toBe(401);
    expect(update).not.toHaveBeenCalled();
  });

  it("limits repeated writes per player", async () => {
    getSession.mockResolvedValue({ user: { id: "u-limit" } });
    for (let i = 0; i < 60; i++) await put('{"ambiance":"auto"}');
    update.mockClear();
    const response = await put('{"ambiance":"auto"}');
    expect(response.status).toBe(429);
    expect(response.headers.get("Retry-After")).toBeTruthy();
    expect(update).not.toHaveBeenCalled();
  });

  it("answers 503 without a database", async () => {
    delete process.env.DATABASE_URL;
    expect((await put('{"ambiance":"auto"}')).status).toBe(503);
  });

  it("answers 500 when the write fails", async () => {
    const log = vi.spyOn(console, "error").mockImplementation(() => {});
    update.mockRejectedValue(new Error("db down"));
    expect((await put('{"ambiance":"auto"}')).status).toBe(500);
    log.mockRestore();
  });
});
