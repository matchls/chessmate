import type { Metadata } from "next";
import { ForgotPasswordForm } from "@/components/auth/forgot-password-form";

export const metadata: Metadata = { title: "Mot de passe oublié — ChessMate" };

export default function ForgotPasswordPage() {
  return (
    <main className="flex flex-1 items-center justify-center p-4 py-12">
      <ForgotPasswordForm />
    </main>
  );
}
