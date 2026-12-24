"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useState, type FormEvent } from "react";
import { Field } from "@/components/auth/field";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { authClient } from "@/lib/auth/client";
import { FORGOT_PASSWORD_PATH, SIGN_IN_PATH } from "@/lib/auth/paths";
import {
  authErrorMessage,
  fieldErrors,
  resetPasswordSchema,
} from "@/lib/auth/validation";

/** Choix du nouveau mot de passe, avec le jeton reçu par e-mail (`?token=`). */
export function ResetPasswordForm() {
  const searchParams = useSearchParams();
  // Better Auth renvoie ici avec `?error=INVALID_TOKEN` (sans jeton) si le lien est refusé.
  const token = searchParams.get("token");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [pending, setPending] = useState(false);
  const [done, setDone] = useState(false);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const parsed = resetPasswordSchema.safeParse(
      Object.fromEntries(new FormData(event.currentTarget)),
    );
    if (!parsed.success || !token) {
      setErrors(parsed.success ? {} : fieldErrors(parsed.error));
      return;
    }
    setErrors({});
    setPending(true);
    const { error } = await authClient.resetPassword({
      newPassword: parsed.data.password,
      token,
    });
    setPending(false);
    if (error) {
      setErrors({ form: authErrorMessage(error) });
      return;
    }
    setDone(true);
  }

  return (
    <Card className="w-full max-w-sm">
      <CardHeader>
        <CardTitle>Nouveau mot de passe</CardTitle>
      </CardHeader>
      <CardContent className="flex flex-col gap-4">
        {done ? (
          <p role="status" className="text-sm">
            Mot de passe changé. Connecte-toi avec le nouveau.
          </p>
        ) : !token ? (
          <p role="alert" className="text-destructive text-sm">
            Ce lien n&apos;est plus valable.
          </p>
        ) : (
          <form onSubmit={submit} noValidate className="flex flex-col gap-4">
            <Field
              label="Nouveau mot de passe"
              name="password"
              error={errors.password}
            >
              <Input
                id="password"
                name="password"
                type="password"
                autoComplete="new-password"
                required
              />
            </Field>
            {errors.form && (
              <p role="alert" className="text-destructive text-sm">
                {errors.form}
              </p>
            )}
            <Button type="submit" disabled={pending}>
              {pending ? "Un instant…" : "Changer mon mot de passe"}
            </Button>
          </form>
        )}
        <Link
          href={done ? SIGN_IN_PATH : FORGOT_PASSWORD_PATH}
          className="text-sm underline underline-offset-4"
        >
          {done ? "Se connecter" : "Demander un nouveau lien"}
        </Link>
      </CardContent>
    </Card>
  );
}
