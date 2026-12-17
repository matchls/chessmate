import { headers } from "next/headers";
import { z } from "zod";
import { AMBIANCE_SETTINGS } from "@/lib/ambiance";
import { getAuth } from "@/lib/auth/auth";
import { createRateLimiter } from "@/lib/coach/rate-limit";
import { getDb } from "@/lib/db";

/** PUT /api/ambiance : garde le réglage d'ambiance sur le compte du joueur connecté. */

const bodySchema = z.object({ ambiance: z.enum(AMBIANCE_SETTINGS) });
// Higher than /api/games: trying several thumbnails in a row is normal use.
const limiter = createRateLimiter({ limit: 60, windowMs: 10 * 60 * 1000 });

const error = (status: number, message: string) =>
  Response.json({ error: message }, { status });

export async function PUT(request: Request) {
  if (!process.env.DATABASE_URL) {
    return error(503, "Base de données indisponible.");
  }
  const session = await getAuth()
    .api.getSession({ headers: await headers() })
    .catch(() => null);
  if (!session) return error(401, "Connecte-toi pour garder ton ambiance.");

  const limit = limiter(session.user.id);
  if (!limit.allowed) {
    return Response.json(
      { error: "Trop de changements, réessaie plus tard." },
      {
        status: 429,
        headers: {
          "Retry-After": String(Math.ceil(limit.retryAfterMs / 1000)),
        },
      },
    );
  }

  const parsed = bodySchema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) return error(400, "Demande invalide.");

  try {
    // shortcut: `theme` holds only the ambiance; give it a structure when piece sets arrive (#42).
    await getDb().user.update({
      where: { id: session.user.id },
      data: { theme: parsed.data.ambiance },
    });
  } catch (caught) {
    console.error("[ambiance] enregistrement impossible", caught);
    return error(500, "Enregistrement impossible pour le moment.");
  }
  return new Response(null, { status: 204 });
}
