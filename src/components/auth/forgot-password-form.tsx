"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import { Field } from "@/components/auth/field";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { authClient } from "@/lib/auth/client";
import { RESET_PASSWORD_PATH, SIGN_IN_PATH } from "@/lib/auth/paths";
import {
  authErrorMessage,
  fieldErrors,
  forgotPasswordSchema,
} from "@/lib/auth/validation";

/** Demande d'un lien de réinitialisation. La réponse ne dit jamais si le compte existe. */
export function ForgotPasswordForm() {
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [pending, setPending] = useState(false);
  const [sent, setSent] = useState(false);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const parsed = forgotPasswordSchema.safeParse(
      Object.fromEntries(new FormData(event.currentTarget)),
    );
    if (!parsed.success) {
      setErrors(fieldErrors(parsed.error));
      return;
    }
    setErrors({});
    setPending(true);
    const { error } = await authClient.requestPasswordReset({
      email: parsed.data.email,
      redirectTo: RESET_PASSWORD_PATH,
    });
    setPending(false);
    if (error) {
      setErrors({ form: authErrorMessage(error) });
      return;
    }
    setSent(true);
  }

  return (
    <Card className="w-full max-w-sm">
      <CardHeader>
        <CardTitle>Mot de passe oublié</CardTitle>
        <CardDescription>
          On t&apos;envoie un lien pour en choisir un nouveau.
        </CardDescription>
      </CardHeader>
      <CardContent className="flex flex-col gap-4">
        {sent ? (
          <p role="status" className="text-sm">
            Si un compte existe avec cette adresse, un e-mail vient de partir.
            Pense à regarder dans les indésirables.
          </p>
        ) : (
          <form onSubmit={submit} noValidate className="flex flex-col gap-4">
            <Field label="E-mail" name="email" error={errors.email}>
              <Input
                id="email"
                name="email"
                type="email"
                autoComplete="email"
                required
              />
            </Field>
            {errors.form && (
              <p role="alert" className="text-destructive text-sm">
                {errors.form}
              </p>
            )}
            <Button type="submit" disabled={pending}>
              {pending ? "Un instant…" : "Envoyer le lien"}
            </Button>
          </form>
        )}
        <Link
          href={SIGN_IN_PATH}
          className="text-sm underline underline-offset-4"
        >
          Retour à la connexion
        </Link>
      </CardContent>
    </Card>
  );
}
