import { afterEach, describe, expect, it, vi } from "vitest";
import { sendEmail } from "@/lib/email/send";

const email = {
  to: "a@b.fr",
  subject: "Sujet",
  html: "<p>x</p>",
  text: "lien secret",
};

afterEach(() => {
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

describe("sendEmail", () => {
  it("posts to Resend with the key and the configured sender", async () => {
    const fetchMock = vi.fn().mockResolvedValue(new Response("{}"));
    vi.stubGlobal("fetch", fetchMock);

    await sendEmail(email, {
      RESEND_API_KEY: "key",
      EMAIL_FROM: "ChessMate <coach@example.org>",
    });

    const [url, init] = fetchMock.mock.calls[0];
    expect(url).toBe("https://api.resend.com/emails");
    expect(init.headers.Authorization).toBe("Bearer key");
    expect(JSON.parse(init.body)).toEqual({
      from: "ChessMate <coach@example.org>",
      ...email,
    });
  });

  it("throws when Resend refuses", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue(new Response("nope", { status: 403 })),
    );
    await expect(sendEmail(email, { RESEND_API_KEY: "key" })).rejects.toThrow(
      "403",
    );
  });

  it("without a key, sends nothing and keeps the link out of production logs", async () => {
    const fetchMock = vi.fn();
    vi.stubGlobal("fetch", fetchMock);
    const warn = vi.spyOn(console, "warn").mockImplementation(() => {});

    await sendEmail(email, { NODE_ENV: "production" });

    expect(fetchMock).not.toHaveBeenCalled();
    expect(warn.mock.calls.flat().join(" ")).not.toContain("lien secret");
  });
});
