/**
 * Envoi d'e-mails par Resend, appelé avec `fetch` (pas de dépendance). Serveur uniquement :
 * la clé ne doit jamais arriver dans le navigateur.
 */

const RESEND_ENDPOINT = "https://api.resend.com/emails";
/** Expéditeur d'essai de Resend : ne livre qu'à l'adresse du propriétaire du compte Resend. */
const DEFAULT_FROM = "ChessMate <onboarding@resend.dev>";

export type Email = {
  to: string;
  subject: string;
  html: string;
  text: string;
};

export async function sendEmail(
  email: Email,
  env: Record<string, string | undefined> = process.env,
): Promise<void> {
  if (!env.RESEND_API_KEY) {
    // En développement seulement, le texte (avec son lien) va dans le terminal. Ailleurs, le
    // lien est un secret : il n'a rien à faire dans les journaux.
    console.warn(
      "[email] RESEND_API_KEY absente, e-mail non envoyé.",
      env.NODE_ENV === "development" ? `\n${email.text}` : email.subject,
    );
    return;
  }
  const response = await fetch(RESEND_ENDPOINT, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${env.RESEND_API_KEY}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ from: env.EMAIL_FROM || DEFAULT_FROM, ...email }),
    signal: AbortSignal.timeout(10_000),
  });
  if (!response.ok) {
    throw new Error(
      `Resend a refusé l'envoi (${response.status}) : ${await response.text()}`,
    );
  }
}
