import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { DEFAULT_AFTER_SIGN_IN } from "@/lib/auth/paths";

export const metadata: Metadata = {
  title: "Vérification de l'e-mail — ChessMate",
};

type Props = { searchParams: Promise<{ error?: string }> };

/** Arrivée du lien de vérification : Better Auth ajoute `?error=` si le lien est refusé. */
export default function EmailVerificationPage({ searchParams }: Props) {
  return (
    <main className="flex flex-1 items-center justify-center p-4 py-12">
      <Suspense>
        <Result searchParams={searchParams} />
      </Suspense>
    </main>
  );
}

async function Result({ searchParams }: Props) {
  const { error } = await searchParams;
  return (
    <Card className="w-full max-w-sm">
      <CardHeader>
        <CardTitle>{error ? "Lien refusé" : "Adresse vérifiée"}</CardTitle>
        <CardDescription>
          {error
            ? "Ce lien n'est plus valable. Ton compte fonctionne quand même."
            : "Merci, ton adresse e-mail est confirmée."}
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Link
          href={DEFAULT_AFTER_SIGN_IN}
          className="text-sm underline underline-offset-4"
        >
          Jouer une partie
        </Link>
      </CardContent>
    </Card>
  );
}
