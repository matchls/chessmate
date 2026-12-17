import { headers } from "next/headers";
import { z } from "zod";
import { AMBIANCE_SETTINGS } from "@/lib/ambiance";
import { getAuth } from "@/lib/auth/auth";
import { getDb } from "@/lib/db";

/** PUT /api/ambiance : garde le réglage d'ambiance sur le compte du joueur connecté. */

const bodySchema = z.object({ ambiance: z.enum(AMBIANCE_SETTINGS) });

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
