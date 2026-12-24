import type { Email } from "@/lib/email/send";

/**
 * E-mails en français. Les messageries ne lisent pas les variables CSS : les couleurs du design
 * system sont recopiées ici (un test vérifie qu'elles suivent `globals.css`).
 *
 * Aucune donnée saisie par le joueur (nom, pseudo) n'est reprise : n'importe qui peut inscrire
 * l'adresse d'un autre, et pourrait sinon lui faire envoyer son propre texte.
 */
export const EMAIL_COLORS = {
  noyer: "#3b2a1e",
  parchemin: "#f3e9d2",
  encre: "#2b1d14",
  bordeaux: "#7a1f2b",
} as const;

type Content = {
  subject: string;
  title: string;
  intro: string;
  action: string;
  outro: string;
};

function escapeHtml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function render(
  to: string,
  url: string,
  { subject, title, intro, action, outro }: Content,
): Email {
  const { noyer, parchemin, encre, bordeaux } = EMAIL_COLORS;
  const href = escapeHtml(url);
  return {
    to,
    subject,
    text: `${title}\n\n${intro}\n\n${action} : ${url}\n\n${outro}`,
    html: `<!doctype html>
<html lang="fr">
<body style="margin:0;padding:24px;background:${noyer};font-family:Helvetica,Arial,sans-serif">
<div style="max-width:480px;margin:0 auto;padding:32px;border-radius:12px;background:${parchemin};color:${encre}">
<h1 style="margin:0 0 16px;font-family:Georgia,serif;font-size:24px">${title}</h1>
<p>${intro}</p>
<p style="margin:24px 0"><a href="${href}" style="display:inline-block;padding:12px 20px;border-radius:8px;background:${bordeaux};color:${parchemin};text-decoration:none">${action}</a></p>
<p style="font-size:14px">${outro}</p>
<p style="font-size:12px;word-break:break-all">Si le bouton ne marche pas, copie ce lien : ${href}</p>
</div>
</body>
</html>`,
  };
}

export function verificationEmail(to: string, url: string): Email {
  return render(to, url, {
    subject: "Confirme ton adresse e-mail — ChessMate",
    title: "Bienvenue sur ChessMate",
    intro: "Confirme que cette adresse e-mail est bien la tienne.",
    action: "Confirmer mon adresse",
    outro:
      "Ce lien est valable une heure. Si tu n'as pas créé de compte, ignore ce message.",
  });
}

export function resetPasswordEmail(to: string, url: string): Email {
  return render(to, url, {
    subject: "Nouveau mot de passe — ChessMate",
    title: "Mot de passe oublié",
    intro: "Tu as demandé à choisir un nouveau mot de passe.",
    action: "Choisir un nouveau mot de passe",
    outro:
      "Ce lien est valable une heure et ne sert qu'une fois. Si tu n'as rien demandé, ignore ce message : ton mot de passe ne change pas.",
  });
}
