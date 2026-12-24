import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import {
  EMAIL_COLORS,
  resetPasswordEmail,
  verificationEmail,
} from "@/lib/email/templates";

const url = 'https://chessmate.test/api/auth/verify-email?token=t&x="<';

describe("e-mail templates", () => {
  it.each([verificationEmail, resetPasswordEmail])(
    "puts the link in the text and, escaped, in the HTML (%o)",
    (template) => {
      const email = template("a@b.fr", url);
      expect(email.to).toBe("a@b.fr");
      expect(email.text).toContain(url);
      expect(email.html).toContain(
        'href="https://chessmate.test/api/auth/verify-email?token=t&amp;x=&quot;&lt;"',
      );
    },
  );

  it("uses the design system colors", () => {
    const css = readFileSync("src/app/globals.css", "utf8");
    for (const [name, value] of Object.entries(EMAIL_COLORS)) {
      expect(css).toContain(`--color-${name}: ${value};`);
    }
  });
});
