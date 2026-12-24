import type { Metadata } from "next";
import { Suspense } from "react";
import { ResetPasswordForm } from "@/components/auth/reset-password-form";

export const metadata: Metadata = {
  title: "Nouveau mot de passe — ChessMate",
};

export default function ResetPasswordPage() {
  return (
    <main className="flex flex-1 items-center justify-center p-4 py-12">
      <Suspense>
        <ResetPasswordForm />
      </Suspense>
    </main>
  );
}
